from flask import Flask, render_template, request, jsonify, session
import mysql.connector
from flask_cors import CORS
from google import genai 
from flask_sqlalchemy import SQLAlchemy 
from datetime import datetime

app = Flask(__name__)
CORS(app)
app.secret_key = 'YOUR_SECRET_KEY' 

# 1. MODERN AI SETUP
client = genai.Client(api_key="YOUR_API_KEY")

# 2. SQL CONFIGURATION
db_config = {
    'host': "localhost",
    'user': "root",
    'password': "YOUR_DB_PASSWORD",
    'database': "bizdecision_ai"
}

# 3. SQLALCHEMY CONFIGURATION
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+mysqlconnector://root:YOUR_DB_PASSWORD@localhost/bizdecision_ai'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

def get_db_connection():
    return mysql.connector.connect(**db_config)

# 4. DATABASE MODELS
class IdeaReport(db.Model):
    __tablename__ = 'idea_reports'
    id = db.Column(db.Integer, primary_key=True)
    interest_sector = db.Column(db.String(50), nullable=False)
    skill_level = db.Column(db.Integer, nullable=False)
    budget_range = db.Column(db.Integer, nullable=False)
    time_commitment = db.Column(db.Integer, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

class ProfitAnalysis(db.Model):
    __tablename__ = 'profit_analyses'
    id = db.Column(db.Integer, primary_key=True)
    revenue = db.Column(db.Float, nullable=False)
    cogs = db.Column(db.Float, nullable=False)
    expenses = db.Column(db.Float, nullable=False)
    investment = db.Column(db.Float, nullable=False)
    tax_rate = db.Column(db.Float, nullable=False)
    net_profit = db.Column(db.Float, nullable=False)
    margin = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# --- PAGE NAVIGATION ROUTES ---

@app.route('/')
@app.route('/login')  # This adds a second "address" for the same page
def home():
    return render_template('login.html')


@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/category')
def categories():
    return render_template('category.html')

@app.route('/ideas')
def ideas():
    return render_template('ideas.html')

@app.route('/p')
def calculator():
    # Ensure your file is named exactly 'p.html' inside the templates folder
    return render_template('p.html')

@app.route('/compare')
def compare():
    return render_template('compare.html')

@app.route('/risk')
def risk():
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT business_type, investment, risk_score, risk_level FROM risk_analyses ORDER BY id DESC LIMIT 5")
        recent_data = cursor.fetchall()
        conn.close()
    except Exception as e:
        print(f"Error fetching risk data: {e}")
        recent_data = []
    return render_template('risk.html', recent_data=recent_data)

# --- BUSINESS LOGIC & DATA ROUTES ---

@app.route('/calculate_profit', methods=['POST'])
def calculate_profit():
    data = request.get_json()
    try:
        rev = float(data.get('revenue', 0))
        cost = float(data.get('cost', 0))
        exp = float(data.get('expenses', 0))
        inv = float(data.get('investment', 0))
        tax = float(data.get('tax', 0))

        gross_profit = rev - cost
        net_before_tax = gross_profit - exp
        tax_amt = (net_before_tax * tax) / 100
        net_profit = net_before_tax - tax_amt
        margin = (net_profit / rev * 100) if rev > 0 else 0
        break_even = (inv / net_profit) if net_profit > 0 else 0

        new_analysis = ProfitAnalysis(
            revenue=rev, cogs=cost, expenses=exp, 
            investment=inv, tax_rate=tax, 
            net_profit=net_profit, margin=margin
        )
        db.session.add(new_analysis)
        db.session.commit()

        return jsonify({
            "status": "success",
            "net_profit": round(net_profit, 2),
            "margin": round(margin, 2),
            "break_even": round(break_even, 1),
            "revenue": rev,
            "cogs": cost
        })
    except Exception as e:
        db.session.rollback()
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/save_idea_report', methods=['POST'])
def save_idea_report():
    data = request.get_json()
    if not data:
        return jsonify({"status": "error", "message": "No data received"}), 400

    try:
        new_report = IdeaReport(
            interest_sector=data.get('sector'),
            skill_level=int(data.get('skill', 1)),
            budget_range=int(data.get('budget', 1)),
            time_commitment=int(data.get('time', 1))
        )
        db.session.add(new_report)
        db.session.commit()
        return jsonify({"status": "success", "message": "Report saved"}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"status": "error", "message": str(e)}), 500

@app.route('/reports')
def reports():
    try:
        ideas_logs = IdeaReport.query.order_by(IdeaReport.created_at.desc()).all()
        profit_logs = ProfitAnalysis.query.order_by(ProfitAnalysis.created_at.desc()).all()
        return render_template("reports.html", idea_logs_list=ideas_logs, profit_list=profit_logs)
    except Exception as e:
        return f"Database Error: {e}"

@app.route('/register', methods=['POST'])
def register():
    conn = None
    try:
        data = request.json
        conn = get_db_connection()
        cursor = conn.cursor()
        query = "INSERT INTO users (first_name, last_name, email, password) VALUES (%s, %s, %s, %s)"
        cursor.execute(query, (data.get('fname'), data.get('lname'), data.get('email'), data.get('password')))
        conn.commit()
        return jsonify({"message": "User registered successfully!"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        if conn: conn.close()

@app.route('/analyze_risk', methods=['POST'])
def analyze_risk():
    data = request.json
    inv = float(data.get('investment', 0))
    comp = data.get('competition', 'Medium')
    demand = data.get('demand', 'Medium')
    loc = data.get('location', 'Urban')
    exp = data.get('experience', 'Intermediate')
    biz_type = data.get('type', 'General')

    score = 0
    if inv > 100000: score += 25
    elif inv > 50000: score += 15
    else: score += 5
    score += 25 if comp == 'High' else (15 if comp == 'Medium' else 5)
    score += 25 if demand == 'Low' else (10 if demand == 'Medium' else 0)
    
    level = "High" if score >= 70 else ("Medium" if score >= 40 else "Low")

    conn = None
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""INSERT INTO risk_analyses 
            (business_type, investment, competition, market_demand, location_type, experience, risk_score, risk_level) 
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)""", 
            (biz_type, inv, comp, demand, loc, exp, score, level))
        conn.commit()
    except Exception as e:
        print(f"DB Error: {e}")
    finally:
        if conn: conn.close()
    return jsonify({'score': score, 'level': level})

@app.route('/chat', methods=['POST'])
def chat():
    try:
        data = request.json
        biz_title = data.get('business', 'General Business')
        user_question = data.get('question', 'Tell me about this')
        response = client.models.generate_content(
            model="gemini-1.5-flash", 
            contents=f"Business: {biz_title}. Question: {user_question}"
        )
        return jsonify({"reply": response.text})
    except Exception as e:
        return jsonify({"reply": f"AI Error: {str(e)}"}), 500

if __name__ == '__main__':
    with app.app_context():
        db.create_all() 
    app.run(debug=True, port=5000)