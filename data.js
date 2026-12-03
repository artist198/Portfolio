/*
  PORTFOLIO CONTENT MANAGER
  Edit this file to update projects, skills, labs, credentials and learning platforms.
  Only include work and credentials you can accurately demonstrate.
*/
window.PORTFOLIO = {
  certificates: [
    {
        "title": "CERTIFIED LLM SECURITY EXPERT (CLLMSE)",
        "issuer": "Red Team Leaders",
        "date": "22 October 2026",
        "pdf": "cllmse.pdf",
        "image": "cllmse.png",
        "verify": "https://courses.redteamleaders.com/exam-completion/9d8ef65eace44c51"
    },
    {
        "title": "CERTIFIED CYBERSECURITY EDUCATOR PROFESSIONAL (CCEP)",
        "issuer": "Red Team Leaders",
        "date": "23 August 2026",
        "pdf": "ccep.pdf",
        "image": "ccep.png",
        "verify": "https://courses.redteamleaders.com/exam-completion/b36d5794bb5d8fff"
    },
    {
        "title": "CERTIFIED CYBERSECURITY FOUNDATIONS (CORE)",
        "issuer": "Hackviser",
        "date": "30 July 2026",
        "pdf": "hackviser-core.pdf",
        "image": "hackviser-core.png",
        "verify": "https://hackviser.com/verify?id=HV-CORE-OG32TK55"
    },
    {
        "title": "ETHICAL HACKING — NPTEL",
        "issuer": "NPTEL / IIT Kharagpur",
        "date": "July–October 2026 · 57% consolidated score",
        "pdf": "nptel-ethical-hacking.pdf",
        "image": "nptel-ethical-hacking.png",
        "verify": ""
    },
    {
        "title": "CERTIFICATE OF APPRECIATION — CYBER SECURITY WORKSHOP",
        "issuer": "Thetechnique Academy",
        "date": "14 August 2026 · 2-hour workshop",
        "pdf": "",
        "image": "thetechnique-workshop.webp",
        "verify": ""
    },
    {
        "title": "CERTIFICATE OF COMPLETION — WEB TECHNOLOGY",
        "issuer": "WebTech Software Solutions · Hindustan Business School",
        "date": "7 October 2026",
        "pdf": "",
        "image": "web-technology-completion.jpg",
        "verify": ""
    },
    {
        "title": "CERTIFICATE OF COMPLETION — ARTIFICIAL INTELLIGENCE",
        "issuer": "WebTech Software Solutions · Hindustan Business School",
        "date": "6–11 May 2026",
        "pdf": "",
        "image": "artificial-intelligence-completion.jpg",
        "verify": ""
    }
],
  projects: [
    {
      number:"01", title:"SOC ANALYST DASHBOARD", type:"BLUE TEAM / LOG ANALYSIS", status:"PROJECT",
      description:"A SOC-style dashboard for exploring security logs and investigating alerts, with log ingestion, incident management, Log Explorer and MITRE ATT&CK coverage views.",
      tags:["Python","Streamlit","Windows Event Logs","SIEM","MITRE ATT&CK"],
      link:"https://github.com/artist198/soc_analyst_dashboard", linkLabel:"VIEW REPOSITORY ↗"
    },
    {
      number:"02", title:"CYBERSHIELD — PHISHING LINK DETECTION", type:"BROWSER SECURITY / PHISHING", status:"PROJECT",
      description:"A phishing and suspicious-link detection project focused on helping users assess potentially unsafe URLs. Includes a Manifest V3 browser-extension concept and dashboard workflows.",
      tags:["Python","JavaScript","HTML","CSS","Manifest V3","URL Analysis"],
      link:"https://github.com/artist198", linkLabel:"VIEW GITHUB PROFILE ↗"
    },
    {
      number:"03", title:"AGROVISION", type:"SMART AGRICULTURE / MACHINE LEARNING", status:"PROJECT CONCEPT",
      description:"A smart agriculture concept combining crop recognition with intelligent irrigation recommendations through a web dashboard.",
      tags:["Python","Machine Learning","Web Dashboard","Crop Recognition"],
      link:"https://github.com/artist198", linkLabel:"VIEW GITHUB PROFILE ↗"
    },
    {
      number:"04", title:"BITEHUB — ONLINE CANTEEN SYSTEM", type:"WEB DEVELOPMENT / DATABASE", status:"PROJECT CONCEPT",
      description:"An online canteen system concept with student budget mode, group ordering, timetable-based ordering, student wallet and food-waste tracking.",
      tags:["HTML","CSS","JavaScript","Python","SQL"],
      link:"https://github.com/artist198", linkLabel:"VIEW GITHUB PROFILE ↗"
    },
    {
      number:"05", title:"E-PLASTIC WASTE ANALYSIS", type:"DATA ANALYSIS / WEB DEVELOPMENT", status:"PROJECT",
      description:"A project focused on analysing e-plastic waste data, state-wise trends, and volunteer registration and reporting workflows.",
      tags:["Python","Web Development","Data Analysis"],
      link:"https://github.com/artist198", linkLabel:"VIEW GITHUB PROFILE ↗"
    }
  ],
  skills: [
    {group:"PROGRAMMING & DEVELOPMENT", items:["Python","Java","C","SQL / MySQL","PL/SQL","Unix Shell Scripting","HTML","CSS","JavaScript","Flask","Django","Streamlit","Git","GitHub"]},
    {group:"OFFENSIVE SECURITY & VAPT", items:["Nmap","Burp Suite","OWASP ZAP","SQLmap","Gobuster","Metasploit","Nessus","OpenVAS","Reconnaissance","Enumeration","Web Application Testing"]},
    {group:"SOC & DEFENSIVE SECURITY", items:["Windows Event Logs","Log Analysis","Alert Investigation","Incident Management","SIEM Concepts","Splunk","Wazuh","MITRE ATT&CK"]},
    {group:"DATA, AI & SECURITY CONCEPTS", items:["NumPy","Pandas","Matplotlib","Scikit-learn","AI / ML Fundamentals","JWT","CSRF","Authentication","Access Control","Input Validation"]},
    {group:"PLATFORMS & MOBILE LABS", items:["Kali Linux","Linux","VirtualBox","Android ADB","Genymotion","Frida","Mobile App Analysis"]}
  ],
  domains: [
    {name:"RED TEAM", detail:"Reconnaissance, enumeration, vulnerability validation and exploitation in authorised labs.", tone:"red"},
    {name:"BLUE TEAM", detail:"Log monitoring, alert triage, incident investigation and threat detection.", tone:"blue"},
    {name:"VAPT", detail:"Web application testing, vulnerability analysis, reporting and remediation guidance.", tone:"green"},
    {name:"SOC / SIEM", detail:"Windows Event Logs, detection rules, alert handling and MITRE ATT&CK concepts.", tone:"blue"},
    {name:"DIGITAL FORENSICS", detail:"Digital investigation concepts and evidence-aware workflows.", tone:"green"},
    {name:"WEB SECURITY", detail:"Authentication, access control, input validation and common web vulnerabilities.", tone:"red"}
  ],
  labGroups: [
    {title:"SECURITY TOOLS & WORKFLOWS", items:[
      ["Metasploit Framework","Practising exploitation workflows, payload concepts and post-exploitation in controlled lab machines."],
      ["Splunk","Exploring log ingestion, searching, dashboards, alert investigation and basic security monitoring."],
      ["Wazuh","Learning endpoint monitoring, security event analysis, file integrity monitoring and SIEM/XDR workflows."],
      ["Crypto / Banking Security Lab","Exploring cryptography concepts and common security controls in simulated banking or payment workflows."]
    ]},
    {title:"WEB APPLICATION SECURITY LABS", items:[
      ["PortSwigger Web Security Academy","Working through web security labs including authentication, access control, injection and server-side vulnerabilities."],
      ["OWASP Top 10","Studying common web application risk categories and practising detection and remediation in safe lab environments."],
      ["PwnLab","Practising enumeration, vulnerability discovery and exploitation methodology in an intentionally vulnerable lab environment."]
    ]},
    {title:"ANDROID & MOBILE SECURITY LABS", items:[
      ["Android Pentesting Lab","Building a mobile testing environment with an Android virtual device, ADB, Genymotion and Frida to learn app inspection and dynamic analysis."]
    ]},
    {title:"VULNERABLE MACHINES & WINDOWS / ACTIVE DIRECTORY", items:[
      ["Vulnerable Machines","PwnLab, Node, SolidState and GreenOptic — practising machine enumeration, service analysis, vulnerability validation and privilege-escalation concepts in authorised training environments."],
      ["Windows Active Directory Lab","Learning domain fundamentals, users and groups, authentication, permissions, enumeration and defensive security monitoring in a private virtual lab."],
      ["Virtual Machines","Using VM-based lab environments to isolate targets and practise safely."]
    ]}
  ],
  platforms: [
    {name:"PORTSWIGGER WEB SECURITY ACADEMY", url:"https://portswigger.net/web-security", label:"OPEN PLATFORM ↗"},
    {name:"HACK THE BOX", url:"https://www.hackthebox.com/", label:"OPEN PLATFORM ↗"},
    {name:"TRYHACKME", url:"https://tryhackme.com/", label:"OPEN PLATFORM ↗"},
    {name:"CISCO SKILLS FOR ALL", url:"https://skillsforall.com/", label:"OPEN PLATFORM ↗"},
    {name:"OWASP", url:"https://owasp.org/", label:"OPEN PLATFORM ↗"}
  ],
  credentials: [
    {name:"Certified LLM Security Expert (CLLMSE)", issuer:"Red Team Leaders", detail:"Issued 22 October 2026", verify:"https://courses.redteamleaders.com/exam-completion/9d8ef65eace44c51"},
    {name:"Certified Cybersecurity Educator Professional (CCEP)", issuer:"Red Team Leaders", detail:"Issued 23 August 2026", verify:"https://courses.redteamleaders.com/exam-completion/b36d5794bb5d8fff"},
    {name:"Certified Cybersecurity Foundations — Core", issuer:"Hackviser", detail:"Credential: HV-CORE-OG32TK55"},
    {name:"Ethical Hacking", issuer:"NPTEL / IIT Kharagpur", detail:"Jul–Oct 2026 · 57% consolidated score · 4 credits recommended"},
    {name:"Artificial Intelligence Certification", issuer:"WebTech Software Solutions", detail:"Issued May 2026"},
    {name:"Cyber Security — 2 Hours Workshop", issuer:"Thetechnique Academy", detail:"14 August 2026"}
  ],
  socials: {
    github:"https://github.com/artist198",
    linkedin:"https://www.linkedin.com/in/abhijith-a-7786613b0/",
    email:"jithuabhijith669@gmail.com"
  }
};
