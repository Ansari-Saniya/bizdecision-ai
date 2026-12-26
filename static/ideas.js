// Sidebar Animation & Initialization Logic
document.addEventListener('DOMContentLoaded', () => {
    const indicator = document.getElementById('nav-indicator');
    const navLinks = document.querySelectorAll('.nav-link');
    const sidebarNav = document.getElementById('sidebar-nav');

    function moveIndicator(element) {
        if (!indicator || !element) return;
        indicator.style.opacity = '1';
        indicator.style.top = `${element.offsetTop}px`;
        indicator.style.height = `${element.offsetHeight}px`;
    }

    navLinks.forEach(link => {
        // Move slider on hover
        link.addEventListener('mouseenter', () => moveIndicator(link));
        
        // Handle actual navigation clicks
        link.addEventListener('click', () => {
            const url = link.getAttribute('href');
            if (url && url !== "javascript:void(0)") {
                window.location.href = url;
            }
        });
    });

    // Return slider to the "Active" link (Idea Analyzer) when mouse leaves sidebar
    if (sidebarNav) {
        sidebarNav.addEventListener('mouseleave', () => {
            const activeLink = document.querySelector('.nav-link.text-white');
            if (activeLink) moveIndicator(activeLink);
        });
    }

    // Set initial position on page load
    const activeLink = document.querySelector('.nav-link.text-white');
    if (activeLink) {
        setTimeout(() => moveIndicator(activeLink), 150);
    }
});

function analyzeBusiness() {
    // 1. Get the Select Elements
    const interestSelect = document.getElementById("interest");
    const skillSelect = document.getElementById("skill");
    const budgetSelect = document.getElementById("budget");
    const timeSelect = document.getElementById("time");

    // 2. Get the Display Text
    const sectorText = interestSelect.options[interestSelect.selectedIndex].text;
    const skillText = skillSelect.options[skillSelect.selectedIndex].text;
    const budgetText = budgetSelect.options[budgetSelect.selectedIndex].text;
    const timeText = timeSelect.options[timeSelect.selectedIndex].text;

    // 3. Get the Values
    const sectorValue = interestSelect.value;
    const skillValue = parseInt(skillSelect.value);
    const budgetValue = parseInt(budgetSelect.value);

    // 4. SAVE TO DATABASE
    fetch('/save_idea_report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            sector: sectorText, 
            skill: skillText,   
            budget: budgetText, 
            time: timeText      
        })
    })
    .then(response => response.json())
    .then(data => console.log("Database Sync:", data.message))
    .catch(error => console.error("Database Error:", error));

    // 5. Expert Logic Generator
    const getStrategy = (sector, budget, skill) => {
        const strategies = {
            tech: {
                low: {
                    title: "AI-Agent Implementation Service",
                    desc: "Consulting for SMEs to integrate autonomous workflows using current-gen LLMs.",
                    roi: "1-3 Months (Service-based)",
                    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
                },
                high: {
                    title: "Proprietary SaaS Agent Platform",
                    desc: "Building a vertical-specific AI platform with custom fine-tuned models.",
                    roi: "12-18 Months (Product-based)",
                    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800"
                }
            },
            food: {
                low: {
                    title: "AI-Powered Pop-up Experience",
                    desc: "Niche culinary stall utilizing AI for hyper-dynamic menu rotation and waste reduction.",
                    roi: "4-6 Months",
                    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800"
                },
                high: {
                    title: "Autonomous 'Micro-Kitchen' Franchise",
                    desc: "Robotics-led dark kitchen network designed for rapid urban delivery deployment.",
                    roi: "18-24 Months",
                    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=800"
                }
            },
            fashion: {
                low: {
                    title: "AI-Driven Personal Styling",
                    desc: "Scalable styling service using generative AI to create high-conversion digital lookbooks.",
                    roi: "2-4 Months",
                    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800"
                },
                high: {
                    title: "NFC-Linked Luxury Label",
                    desc: "Blockchain-integrated apparel brand focusing on authenticity and resale royalty tracking.",
                    roi: "12-18 Months",
                    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
                }
            },
            education: {
                low: {
                    title: "Micro-Credential Course Creator",
                    desc: "Rapid development of high-impact 'Skill Sprints' for the emerging AI workforce.",
                    roi: "1-2 Months",
                    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800"
                },
                high: {
                    title: "VR Immersive Training Hub",
                    desc: "Enterprise-grade VR simulations for high-stakes corporate training and skill-testing.",
                    roi: "14-20 Months",
                    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800"
                }
            },
            fitness: {
                low: {
                    title: "Bio-Hacking Coaching Studio",
                    desc: "Data-driven longevity coaching leveraging wearable biometrics and AI analysis.",
                    roi: "2-3 Months",
                    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800"
                },
                high: {
                    title: "Smart Gym Franchise",
                    desc: "Next-gen fitness facilities featuring AI-controlled resistance and DNA-based programming.",
                    roi: "24-36 Months",
                    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800"
                }
            },
            creative: {
                low: {
                    title: "Synthetics Content Studio",
                    desc: "Automated media production house specializing in AI-generated brand campaigns.",
                    roi: "1-2 Months",
                    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800"
                },
                high: {
                    title: "Holographic Brand Agency",
                    desc: "Creating immersive 3D advertising experiences for retail and smart-city hubs.",
                    roi: "10-14 Months",
                    image: "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=800"
                }
            }
        };

        if (!strategies[sector]) return null;
        const tier = budget >= 3 ? "high" : "low";
        const base = strategies[sector][tier];

        return {
            ...base,
            market: `The ${sector} market in 2026 is undergoing a paradigm shift toward ${tier === 'high' ? 'fully autonomous infrastructure' : 'personalized human-AI hybrids'}. 
                     Investors are currently prioritizing "moat-heavy" strategies that utilize proprietary data loops. 
                     Success now depends on your ability to reduce user friction while maintaining a premium brand perception.`,

            diff: skill < 3 
                ? `High Difficulty: Given your Level ${skill} skillset, this venture requires significant external support. You should allocate 70% of your initial focus to "Strategic Hiring" or finding a technical co-founder.` 
                : `Low to Medium: As a Level ${skill} expert, you have the foundational knowledge to oversee execution directly. Your primary challenge isn't "how to build," but "how to scale" without diluting quality.`,

            scale: tier === 'high' 
                ? `Global / Infinite: This business model utilizes a 'Software-First' architecture where marginal costs remain flat as user count increases. In 2026, this allows for rapid international expansion.` 
                : `Local to Regional: This is a 'High-Trust' model that relies on your unique methodology. While harder to scale to millions, it offers significantly higher profit margins per customer (LTV).`,

            steps: tier === 'high' 
                ? [
                    "Capital Injection: Secure 18-24 months of runway to cover R&D and high-end compute costs.", 
                    "Agentic MVP: Build a core engine that demonstrates 'Autonomous Problem Solving' for your niche.", 
                    "Growth Loop: Implement a self-improving data fly-wheel where each user interaction improves the AI."
                  ] 
                : [
                    "Stack Setup: Integrate low-code AI tools (LangChain/Zapier) to automate 80% of administrative overhead.", 
                    "Authority Building: Launch a 'Value-First' content campaign to attract high-intent leads without ad spend.", 
                    "Iterative Scaling: Gradually increase your client load while documenting workflows for future hires."
                  ]
        };
    };

    const result = getStrategy(sectorValue, budgetValue, skillValue);
    
    if (!result) {
        alert("Strategy for this sector is coming soon!");
        return;
    }

    document.getElementById("resTitle").innerText = result.title;
    document.getElementById("resDesc").innerText = result.desc;
    document.getElementById("resMarket").innerText = result.market;
    document.getElementById("statDiff").innerText = result.diff;
    document.getElementById("statROI").innerText = result.roi;
    document.getElementById("statScale").innerText = result.scale;

    const mainImg = document.getElementById("mainImg");
    if (mainImg) {
        mainImg.src = result.image;
        mainImg.style.display = "block";
    }

    const list = document.getElementById("resSteps");
    list.innerHTML = ""; 
    result.steps.forEach(step => {
        let li = document.createElement("li");
        li.style.marginBottom = "10px";
        li.innerText = step;
        list.appendChild(li);
    });

    const container = document.getElementById("resultContainer");
    container.style.display = "block";
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}