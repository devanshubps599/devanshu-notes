// Devanshu Notes — content data
// Naya note/video jodne ke liye bas yahan ek naya object add karein.
// pdf: notes/ folder me rakhi PDF ka path. Jab tak PDF upload na ho, "" rakhein —
// website "PDF jald aa raha hai" dikhayegi, galat link nahi degi.

window.DN_CLASSES = [
  { id: "9",  title: "Class 9",  subject: "IT (402)",            desc: "Unit-wise handwritten notes, PA aur annual exam revision." },
  { id: "10", title: "Class 10", subject: "IT (402)",            desc: "Board exam notes, practical file aur sample paper practice." },
  { id: "11", title: "Class 11", subject: "Computer Science",    desc: "Python basics, computer systems aur programming foundation." },
  { id: "12", title: "Class 12", subject: "Computer Science",    desc: "Python, SQL, file handling, stacks, practical aur viva." }
];

window.DN_NOTES = [
  {
    id: "class9-it-vs-ites",
    classId: "9",
    title: "IT vs ITeS Kya Hota Hai?",
    chapter: "Unit 1: Introduction to IT-ITeS Industry",
    desc: "IT aur ITeS ka difference, examples ke saath — pehli Short ke handwritten notes.",
    video: "https://youtube.com/shorts/79vuQaGvLH8",
    pdf: "notes/Class-9-IT-402-Unit-1-IT-vs-ITeS-Notes.pdf",
    tags: ["IT", "ITeS", "Unit 1", "402"]
  },
  {
    id: "class9-digital-documentation-1",
    classId: "9",
    title: "Digital Documentation — Part 1",
    chapter: "Introduction to Word Processing",
    desc: "LibreOffice Writer basics, document banana aur save karna.",
    video: "",
    pdf: "notes/Class-9-IT-Digital-Documentation-Part-1.pdf",
    tags: ["Writer", "Digital Documentation", "402"]
  },
  {
    id: "class9-digital-documentation-2",
    classId: "9",
    title: "Digital Documentation — Part 2",
    chapter: "Editing a Document",
    desc: "Text select, cut-copy-paste, find & replace, spelling check.",
    video: "",
    pdf: "notes/Class-9-IT-Digital-Documentation-Part-2.pdf",
    tags: ["Writer", "Editing", "402"]
  },
  {
    id: "class9-digital-documentation-3",
    classId: "9",
    title: "Digital Documentation — Part 3",
    chapter: "Formatting a Document",
    desc: "Font, paragraph, page formatting aur styles.",
    video: "",
    pdf: "notes/Class-9-IT-Digital-Documentation-Part-3.pdf",
    tags: ["Writer", "Formatting", "402"]
  },
  {
    id: "class9-digital-documentation-4",
    classId: "9",
    title: "Digital Documentation — Part 4",
    chapter: "Tables and Graphics",
    desc: "Table banana, images lagana aur document ko sundar banana.",
    video: "",
    pdf: "notes/Class-9-IT-Digital-Documentation-Part-4.pdf",
    tags: ["Writer", "Tables", "Graphics"]
  },
  {
    id: "class9-digital-documentation-5",
    classId: "9",
    title: "Digital Documentation — Part 5",
    chapter: "Print and Mail Merge",
    desc: "Print setup aur mail merge step-by-step.",
    video: "",
    pdf: "notes/Class-9-IT-Digital-Documentation-Part-5.pdf",
    tags: ["Writer", "Mail Merge", "Print"]
  },
  {
    id: "class12-python-part-1",
    classId: "12",
    title: "Python Revision Tour — Part 1",
    chapter: "Basics, Operators, Strings, Lists, Tuples, Dictionary",
    desc: "Class 12 Computer Science Python handwriting-style notes with practice questions.",
    video: "",
    pdf: "notes/Class-12-Python-Notes-Part-1.pdf",
    tags: ["Python", "Board", "Revision"]
  },
  {
    id: "class9-it402-pamphlet",
    classId: "9",
    title: "Class 9 IT 402 Series Pamphlet",
    chapter: "Poora syllabus map — marks ke saath",
    desc: "Session 2026–27 ka syllabus ek page me, saare units ke saath.",
    video: "https://www.youtube.com/@DevanshuNotes",
    pdf: "notes/Class-9-IT-402-Series-Pamphlet.pdf",
    tags: ["Syllabus", "402", "2026-27"]
  }
];

window.DN_VIDEOS = [
  {
    title: "IT vs ITeS Kya Hota Hai? | Class 9 IT 402 Unit 1",
    desc: "Devanshu Notes ki pehli Short — handwritten notes ke saath.",
    url: "https://youtube.com/shorts/79vuQaGvLH8",
    thumb: "https://i.ytimg.com/vi/79vuQaGvLH8/hqdefault.jpg",
    badge: "Latest Short"
  },
  {
    title: "Class 9 IT 402 | Unit 1 Playlist",
    desc: "Introduction to IT-ITeS Industry ki saari Shorts ek jagah.",
    url: "https://www.youtube.com/playlist?list=PLU4l61xTkUPw",
    thumb: "https://i.ytimg.com/vi/79vuQaGvLH8/hqdefault.jpg",
    badge: "Playlist"
  },
  {
    title: "Study with Devanshu Sir",
    desc: "Long videos, board revision aur practical preparation.",
    url: "https://www.youtube.com/@DevanshuSirCS",
    thumb: "https://i.ytimg.com/vi/79vuQaGvLH8/hqdefault.jpg",
    badge: "Main Channel"
  }
];

// Affiliate/resource cards. url khali ho to card "Link jald aayega" dikhayega.
// Asli affiliate link milne par yahan daalein — disclosure page par pehle se hai.
window.DN_RESOURCES = [
  {
    title: "CBSE IT (402) Reference Book",
    desc: "Class 9–10 IT ke liye recommended book — notes ke saath practice ke liye.",
    url: "",
    cta: "Book dekho"
  },
  {
    title: "Class 12 Computer Science Book",
    desc: "Python aur SQL practice ke liye board-focused reference.",
    url: "",
    cta: "Book dekho"
  },
  {
    title: "Student Laptop / Tablet Guide",
    desc: "Coding aur online class ke liye budget-friendly options — jald aa raha hai.",
    url: "",
    cta: "Guide dekho"
  },
  {
    title: "Notebook & Stationery Kit",
    desc: "Handwritten notes banane ke liye achhi quality ke registers aur pens.",
    url: "",
    cta: "Kit dekho"
  },
  {
    title: "Free: LibreOffice Download",
    desc: "Writer, Calc, Impress aur Base — school practical ke liye bilkul free.",
    url: "https://www.libreoffice.org/download/download-libreoffice/",
    cta: "Free download"
  },
  {
    title: "Free: Python Download",
    desc: "Class 11–12 Computer Science practical ke liye official Python.",
    url: "https://www.python.org/downloads/",
    cta: "Free download"
  }
];

window.DN_CAST = [
  { name: "Devanshu Sir", role: "Class Teacher", desc: "Concept ko easy Hindi me samjhate hain.", initial: "DS" },
  { name: "Rohan", role: "Class Monitor", desc: "Revision aur discipline ka dhyaan rakhta hai.", initial: "R" },
  { name: "Kabir", role: "Backbencher", desc: "Wahi sawal poochhta hai jo sabke mann me hota hai.", initial: "K" },
  { name: "Aarav", role: "Topper & Tech Lover", desc: "Smart examples aur shortcuts deta hai.", initial: "A" },
  { name: "Meera", role: "Sincere & Helpful", desc: "Notes ko saaf aur organized rakhti hai.", initial: "M" },
  { name: "Anaya", role: "Curious", desc: "Har topic me naya sawal dhoondh leti hai.", initial: "An" },
  { name: "Pihu", role: "New & Eager", desc: "Roz thoda-thoda improve karna seekhti hai.", initial: "P" }
];

window.DN_QUIZ = [
  {
    q: "ATM kis category me aata hai — IT ya ITeS?",
    options: ["IT", "ITeS", "Dono nahi", "Hardware"],
    answer: 1,
    why: "ATM ek IT-enabled service hai, isliye ITeS me aata hai."
  },
  {
    q: "Spreadsheet me COUNTIF kya karta hai?",
    options: ["Sum karta hai", "Condition par count karta hai", "Sort karta hai", "Chart banata hai"],
    answer: 1,
    why: "COUNTIF condition ke basis par cells count karta hai. SUMIF sum karta hai."
  },
  {
    q: "Cell me ### dikhai de to matlab kya hai?",
    options: ["Formula galat hai", "Data delete ho gaya", "Column ki width kam hai", "File kharab hai"],
    answer: 2,
    why: "### ka matlab hai column narrow hai. Column chauda karte hi data dikhega."
  },
  {
    q: "Python me file ko read mode me kholne ke liye kaunsa mode use hota hai?",
    options: ["w", "a", "r", "x"],
    answer: 2,
    why: "'r' read mode hai. 'w' write, 'a' append ke liye hota hai."
  },
  {
    q: "SQL me records filter karne ke liye kaunsa clause use hota hai?",
    options: ["ORDER BY", "WHERE", "GROUP BY", "INSERT"],
    answer: 1,
    why: "WHERE clause condition ke basis par records filter karta hai."
  }
];

// ---- V2: Har class ka thoda material + Coming Soon roadmap ----
// status: "live" = PDF/video ready, "coming-soon" = page ready, material dhire-dhire aayega.
window.DN_NOTES.push(
  { id:"class9-data-entry", classId:"9", title:"Data Entry & Keyboarding Skills", chapter:"Unit 2", desc:"Keyboard types, typing speed, accuracy aur data entry practice.", video:"", pdf:"", status:"coming-soon", tags:["Keyboarding","Unit 2"] },
  { id:"class9-spreadsheet", classId:"9", title:"Electronic Spreadsheet — Full Notes", chapter:"Unit 4", desc:"Formulas, functions, sorting, filtering, charts aur PA revision.", video:"", pdf:"", status:"coming-soon", tags:["Spreadsheet","Calc","PA"] },
  { id:"class9-presentation", classId:"9", title:"Digital Presentation — Impress Notes", chapter:"Unit 5", desc:"Slides, themes, transitions, animation aur presentation skills.", video:"", pdf:"", status:"coming-soon", tags:["Impress","Presentation"] },
  { id:"class9-employability", classId:"9", title:"Employability Skills — Part A", chapter:"Communication, Self-Management, ICT, Entrepreneurial, Green Skills", desc:"10 marks ke liye easy revision notes aur MCQ practice.", video:"", pdf:"", status:"coming-soon", tags:["Employability","MCQ"] },
  { id:"class10-digital-documentation", classId:"10", title:"Digital Documentation — Advanced", chapter:"Unit 1: Styles, Templates, TOC, Mail Merge", desc:"Board exam ke liye Writer ke advanced topics step-by-step.", video:"", pdf:"", status:"coming-soon", tags:["Writer","Board","402"] },
  { id:"class10-spreadsheet", classId:"10", title:"Electronic Spreadsheet — Advanced", chapter:"Unit 2: Scenarios, Goal Seek, Macros", desc:"What-if analysis, solver, linking sheets aur board questions.", video:"", pdf:"", status:"coming-soon", tags:["Calc","Board","402"] },
  { id:"class10-database", classId:"10", title:"Database Management — LibreOffice Base", chapter:"Unit 3: Tables, Queries, Forms, Reports", desc:"Practical file ke saath database ke saare important topics.", video:"", pdf:"", status:"coming-soon", tags:["Base","Database","Practical"] },
  { id:"class10-web", classId:"10", title:"Web Applications & Security", chapter:"Unit 4: Internet, Security, Accessibility", desc:"Online safety, e-commerce aur web accessibility revision.", video:"", pdf:"", status:"coming-soon", tags:["Web","Security","Board"] },
  { id:"class11-computer-systems", classId:"11", title:"Computer Systems & Organisation", chapter:"Hardware, Software, Memory, OS", desc:"Computer ke parts aur kaam karne ka tareeka easy Hindi me.", video:"", pdf:"", status:"coming-soon", tags:["Hardware","OS"] },
  { id:"class11-python-basics", classId:"11", title:"Python Basics — Start to Strings", chapter:"Variables, Operators, Flow Control, Strings", desc:"Programming ki strong neev examples aur practice ke saath.", video:"", pdf:"", status:"coming-soon", tags:["Python","Programming"] },
  { id:"class11-data-representation", classId:"11", title:"Data Representation & Boolean Logic", chapter:"Number System, Encoding, Logic Gates", desc:"Binary, octal, hexadecimal conversions ki aasan trick.", video:"", pdf:"", status:"coming-soon", tags:["Number System","Logic"] },
  { id:"class12-functions", classId:"12", title:"Python Functions, Scope & Recursion", chapter:"Part 2 Notes", desc:"Functions, arguments, scope, modules aur recursion board style me.", video:"", pdf:"", status:"coming-soon", tags:["Python","Functions","Board"] },
  { id:"class12-file-handling", classId:"12", title:"File Handling in Python", chapter:"Text, Binary & CSV Files", desc:"Board aur practical dono ke liye complete revision.", video:"", pdf:"", status:"coming-soon", tags:["Python","File Handling"] },
  { id:"class12-stacks", classId:"12", title:"Data Structures — Stacks", chapter:"Push, Pop, Applications", desc:"Stack operations aur board output questions practice.", video:"", pdf:"", status:"coming-soon", tags:["Stacks","Data Structures"] },
  { id:"class12-sql", classId:"12", title:"SQL + Python-MySQL Connectivity", chapter:"Queries, Joins, Connectivity", desc:"SQL important queries aur project/practical preparation.", video:"", pdf:"", status:"coming-soon", tags:["SQL","MySQL","Practical"] },
  { id:"class12-networks", classId:"12", title:"Computer Networks", chapter:"Types, Devices, Protocols, Web Services", desc:"Networking ke important questions ek jagah revision.", video:"", pdf:"", status:"coming-soon", tags:["Networks","Board"] }
);

// Har note page ke liye andar ka material (summary, key points, practice).
// Naya material aane par yahan update karein — page apne aap badal jayega.
window.DN_CONTENT = {
  "class9-it-vs-ites": {
    summary: "IT matlab Information Technology — computer aur internet se information banana, store karna aur bhejna. ITeS matlab IT-enabled Services — IT ka use karke di jaane wali services, jaise ATM, call centre aur online banking.",
    points: ["IT = technology khud (software, hardware, internet)", "ITeS = technology se milne wali service (ATM, BPO, e-governance)", "ATM, online ticket booking, call centre — sab ITeS ke examples hain", "IT industry me jobs: programmer, data analyst, network engineer"],
    practice: "Apne aas-paas ki 5 ITeS services ki list banao aur batao har ek me IT ka use kaise hota hai."
  },
  "class9-spreadsheet": {
    summary: "Electronic Spreadsheet (LibreOffice Calc) me data rows aur columns me rakha jata hai. Formula hamesha = se start hota hai. IF decision deta hai, COUNTIF condition par count karta hai, SUMIF condition par sum karta hai.",
    points: ["Sorting = order badalna, Filtering = sirf chahiye wala data dikhana", "Conditional formatting condition par automatic colour lagati hai", "### ka matlab column ki width kam hai", "Chart: comparison ke liye column, percentage ke liye pie"],
    practice: "6 students ki result sheet banao — Total, Percentage, IF se Pass/Fail aur ek COUNTIF lagao."
  },
  "class12-sql": {
    summary: "SQL database se baat karne ki language hai. SELECT data nikaalta hai, WHERE filter karta hai, ORDER BY sort karta hai aur JOIN do tables ko jodta hai. Python ko MySQL se jodkar project banta hai.",
    points: ["WHERE rows filter karta hai, HAVING groups filter karta hai", "Aggregate functions: COUNT, SUM, AVG, MAX, MIN", "Primary key har record ko unique pehchan deti hai", "Connectivity steps: import, connect, cursor, execute, fetch, close"],
    practice: "Ek student table par 5 queries likho — SELECT, WHERE, ORDER BY, GROUP BY aur JOIN wali."
  }
};
window.DN_DEFAULT_CONTENT = {
  summary: "Is topic ke detailed handwritten notes taiyaar ho rahe hain. Tab tak neeche diye key points se revision shuru karo — PDF aur video aate hi yahi page update ho jayega.",
  points: ["Chapter ka syllabus aur marks weightage pehle dekho", "Important terms ki definition apne words me likho", "Har topic ke 5 practice questions solve karo", "Doubt ho to video ke comment me poochho"],
  practice: "Is chapter ke 5 important questions apni copy me likhkar jawab dene ki koshish karo."
};

// ---- V3: Har page ka bhara hua content ----
Object.assign(window.DN_CONTENT, {
  "class9-digital-documentation-1": {
    summary: "Digital Documentation matlab computer par document banana, edit karna aur save karna. LibreOffice Writer ek free word processor hai jisme letter, notice, assignment aur project report bante hain.",
    points: ["Word processor ke fayde: editing aasan, spelling check, formatting, print", "Naya document: Ctrl+N, Save: Ctrl+S, Open: Ctrl+O", "File formats: .odt (Writer), .docx (Word), .pdf (share/print)", "Cursor jahan blink karta hai, typing wahi se hoti hai", "Undo Ctrl+Z galti wapas leta hai, Redo Ctrl+Y phir se karta hai"],
    practice: "Writer me apne school ke baare me 10 line ka document banao, heading bold karo aur PDF me export karo.",
    sections: [{h:"Exam me kya aata hai", b:"Word processor ki definition, Writer window ke parts, file formats aur shortcuts par MCQ aur short questions aate hain."},{h:"Common galti", b:"Document save kiye bina band karna. Har 5 minute me Ctrl+S dabane ki aadat daalo."}]
  },
  "class9-digital-documentation-2": {
    summary: "Editing matlab likhe hue text ko sudharna — select, cut, copy, paste, find & replace aur spelling check. Achha document pehle draft se nahi, achhi editing se banta hai.",
    points: ["Cut Ctrl+X, Copy Ctrl+C, Paste Ctrl+V", "Find Ctrl+F, Find & Replace Ctrl+H", "Spelling check ke liye F7", "Double-click = word select, triple-click = paragraph select", "Clipboard me cut/copy kiya hua data rehta hai"],
    practice: "Ek paragraph likho, usme apna naam 3 jagah badlo Find & Replace se, phir spelling check chalao.",
    sections: [{h:"Practical tip", b:"Paste karte time formatting bigde to Paste Special (Ctrl+Shift+V) se unformatted text choose karo."}]
  },
  "class9-digital-documentation-3": {
    summary: "Formatting document ko sundar aur padhne layak banati hai — font, size, bold/italic, alignment, line spacing, margins aur page setup. Content achha ho lekin formatting kharab ho to marks katte hain.",
    points: ["Bold Ctrl+B, Italic Ctrl+I, Underline Ctrl+U", "Alignment: Left Ctrl+L, Center Ctrl+E, Right Ctrl+R, Justify Ctrl+J", "Heading ke liye bada font, body ke liye 12pt aam hai", "Line spacing aur paragraph spacing se page saaf dikhta hai", "Header/footer me page number aur title lagta hai"],
    practice: "Ek notice ko proper format me banao — heading center, date right, body justified.",
    sections: [{h:"Board tip", b:"Formatting ke shortcut keys ki table yaad kar lo, MCQ pakke hain."}]
  },
  "class9-digital-documentation-4": {
    summary: "Tables data ko rows aur columns me saaf dikhati hain. Graphics yani images, shapes aur charts document ko samajhne me aasan banate hain.",
    points: ["Table insert: Insert > Table, rows-columns choose karo", "Cells ko merge/split kiya ja sakta hai", "Image lagakar uska size aur wrap style badal sakte hain", "Table me sorting aur simple formula bhi lag sakta hai", "Caption image/table ke neeche uska naam hota hai"],
    practice: "Apni class ki time-table Writer me banao aur ek image lagakar caption do.",
    sections: [{h:"Practical me", b:"Time-table aur marksheet type table banana sabse common practical task hai."}]
  },
  "class9-digital-documentation-5": {
    summary: "Print setup se page sahi size aur margin me print hota hai. Mail Merge ek hi letter ko bahut saare logo ke naam-pate ke saath bhejne ki technique hai.",
    points: ["Print Preview Ctrl+Shift+O — print se pehle hamesha dekho", "Mail Merge ke 3 hisse: main document, data source, merged document", "Data source me naam-pata table me hota hai", "Page setup: paper size, orientation, margins", "PDF export share karne ke liye best hai"],
    practice: "5 doston ke naam ki list banakar Mail Merge se invitation letter taiyaar karo.",
    sections: [{h:"Exam point", b:"Mail Merge ke steps order me yaad karo — sequence wala question aata hai."}]
  },
  "class12-python-part-1": {
    summary: "Python revision tour: variables, data types, operators, flow control, strings, lists, tuples aur dictionary. Board ke output-based questions yahi se bante hain, isliye har concept example ke saath pakka karo.",
    points: ["List mutable hai, tuple immutable — ye difference pakka aata hai", "String slicing: s[start:stop:step], negative index peeche se", "Dictionary key-value pairs me data rakhti hai", "for loop sequence par, while loop condition par chalta hai", "Operator precedence: ** pehle, phir * /, phir + -"],
    practice: "Ek list ke numbers ka sum, maximum aur reverse bina built-in function ke nikalo.",
    sections: [{h:"Output question trick", b:"Code ko line-by-line copy par chalao, variable ki value har step par likho. Guess mat karo."}]
  },
  "class9-it402-pamphlet": {
    summary: "Class 9 IT (402) session 2026-27 ka poora syllabus ek page me: Part A Employability Skills 10 marks, Part B Subject Skills 40 marks, Practical 50 marks. Kul 100 marks.",
    points: ["Part B units: IT-ITeS, Data Entry, Digital Documentation, Spreadsheet, Presentation", "Theory 50 + Practical 50 = 100 marks", "Har unit ke notes aur Shorts is website par judte jayenge", "PA aur annual exam dono ki taiyaari isi roadmap se hogi"],
    practice: "Pamphlet dekhkar apna weak unit chuno aur usi se revision shuru karo.",
    sections: [{h:"Kaise use karein", b:"Jo unit complete ho jaye, uske aage tick lagao. Syllabus dikhta rahega to revision track par rahega."}]
  },
  "class9-data-entry": {
    summary: "Data entry me sahi aur tez typing chahiye. Keyboard par home row (ASDF JKL;) se ungliyan chalti hain. Speed se pehle accuracy, phir speed apne aap badhti hai.",
    points: ["Home row keys: A S D F aur J K L ;", "Typing speed WPM (words per minute) me naapi jati hai", "Numeric keypad numbers ke liye tez hota hai", "Sahi posture: peeth seedhi, screen aankh ke level par", "Roz 15 minute practice se speed dugni ho sakti hai"],
    practice: "Roz 10 minute bina keyboard dekhe typing practice karo aur apni WPM note karo.",
    sections: [{h:"Practical me", b:"Diye gaye paragraph ko time me type karna hota hai — accuracy par marks milte hain."}]
  },
  "class9-presentation": {
    summary: "Digital Presentation (LibreOffice Impress) me slides banakar apni baat tasveeron aur points me samjhai jati hai. Achhi slide me kam shabd, bade akshar aur saaf design hota hai.",
    points: ["Slide layout, theme aur master slide design decide karte hain", "Transition ek slide se dusri slide ka effect hai", "Animation ek hi slide ke andar object ka effect hai", "Ek slide par 5-6 line se zyada mat likho", "Slideshow chalane ke liye F5"],
    practice: "Apne favourite subject par 5 slides ki presentation banao, ek chart aur ek image ke saath.",
    sections: [{h:"Common galti", b:"Poora paragraph slide par chipkana. Slide points ke liye hai, bolna tumhe hai."}]
  },
  "class9-employability": {
    summary: "Employability Skills woh skills hain jo naukri aur zindagi dono me kaam aati hain — communication, self-management, ICT, entrepreneurial aur green skills. Part A ke 10 marks yahi se aate hain.",
    points: ["Communication: sunna, bolna, likhna — teeno saaf ho", "Self-management: time, stress aur goal sambhalna", "ICT skills: computer aur internet ka sahi use", "Entrepreneurial: business idea aur risk samajhna", "Green skills: environment ki raksha wale kaam"],
    practice: "Har skill ka ek real-life example apni copy me likho.",
    sections: [{h:"MCQ tip", b:"Part A ke sawal aasan hote hain — 10 ke 10 marks ka target rakho."}]
  },
  "class10-digital-documentation": {
    summary: "Class 10 me Writer advanced level par jata hai — styles, templates, table of contents, track changes aur mail merge. Board practical me yahi topics file banane me kaam aate hain.",
    points: ["Style ek click me poori formatting laga deta hai", "Template ready-made design hai, baar-baar use hota hai", "Table of Contents heading styles se automatic banti hai", "Track Changes editing ka record rakhta hai", "Document ko PDF aur dusre formats me export kar sakte hain"],
    practice: "Heading styles lagakar ek document ki automatic Table of Contents banao.",
    sections: [{h:"Board focus", b:"Styles aur TOC par theory aur practical dono me sawal aate hain."}]
  },
  "class10-spreadsheet": {
    summary: "Advanced Spreadsheet me what-if analysis hota hai — Scenario, Goal Seek aur Solver se 'agar aisa ho to kya hoga' wale sawal solve hote hain. Macros repeat hone wale kaam ko automatic karte hain.",
    points: ["Goal Seek: result pata hai, input nikaalna hai", "Scenario: alag-alag halat ke alag results compare karo", "Solver: best solution dhoondhta hai conditions ke saath", "Multiple sheets ko link karke data joda jata hai", "Macro recorded steps ko ek click me dohrata hai"],
    practice: "Goal Seek se pata karo: 90% lane ke liye last subject me kitne marks chahiye.",
    sections: [{h:"Exam point", b:"Goal Seek, Scenario aur Solver ka difference table bana kar yaad karo."}]
  },
  "class10-database": {
    summary: "Database data ko table me organized rakhta hai taaki dhoondhna, badalna aur report banana aasan ho. LibreOffice Base me table, query, form aur report bante hain.",
    points: ["Table = rows (records) + columns (fields)", "Primary key har record ki unique pehchan hai", "Query sawal poochhti hai, form data bharne ke liye hai", "Report print ke liye sajaya gaya data hai", "Data types: text, number, date, boolean"],
    practice: "Student table banao — Roll No. primary key rakho aur 80 se zyada marks wali query chalao.",
    sections: [{h:"Practical file", b:"Table, query, form aur report — chaaro ke print practical file me lagte hain."}]
  },
  "class10-web": {
    summary: "Web Applications me internet par kaam karna aur surakshit rehna seekhte hain — browsing, e-mail, e-commerce, online safety aur accessibility.",
    points: ["Strong password: lamba, alag, kisi ke saath share nahi", "Phishing fake message se dhokha deta hai — link check karo", "HTTPS wali site zyada surakshit hoti hai", "Accessibility: sabke liye website use karna aasan banana", "Digital footprint: internet par tumhari chhapi hui jaankari"],
    practice: "Apne accounts ki privacy settings check karo aur two-step verification on karo.",
    sections: [{h:"Board tip", b:"Online safety par case-based sawal aate hain — real example se jawab do."}]
  },
  "class11-computer-systems": {
    summary: "Computer system hardware aur software se milkar banta hai. CPU dimaag hai, memory yaad rakhti hai, input-output devices baat-cheet karte hain aur operating system sabko sambhalta hai.",
    points: ["CPU = ALU (calculation) + CU (control)", "RAM temporary, ROM permanent memory hai", "Cache CPU ke sabse paas wali tez memory hai", "OS ke kaam: process, memory, file aur device management", "System software vs application software ka difference yaad karo"],
    practice: "Apne phone/computer ke RAM, storage aur processor ki jaankari dhoondhkar likho.",
    sections: [{h:"Exam focus", b:"Memory hierarchy ka diagram aur OS ke functions pakke sawal hain."}]
  },
  "class11-python-basics": {
    summary: "Python duniya ki sabse aasan aur powerful programming languages me se ek hai. Variables, data types, operators, condition aur loops seekhkar tum apne pehle programs likh sakte ho.",
    points: ["print() output deta hai, input() user se data leta hai", "Data types: int, float, str, bool, list", "if-elif-else decision leta hai, for/while loop dohrata hai", "Indentation (space) Python me block banata hai", "String par slicing aur methods board ke favourite hain"],
    practice: "User se naam aur umar lekar ek greeting program banao, phir 1 se 10 tak table print karo.",
    sections: [{h:"Shuruaat ka rule", b:"Roz ek chhota program khud likho. Copy-paste se programming nahi aati."}]
  },
  "class11-data-representation": {
    summary: "Computer sirf 0 aur 1 samajhta hai. Number system, encoding aur boolean logic se samajh aata hai ki text, photo aur gaana binary me kaise badalta hai.",
    points: ["Binary base 2, octal base 8, decimal base 10, hexadecimal base 16", "1 byte = 8 bits, 1 KB = 1024 bytes", "ASCII aur Unicode characters ke code hain", "Logic gates: AND, OR, NOT — truth table yaad karo", "Conversion ke steps likhkar practice karo, shortcut baad me"],
    practice: "25 ko binary me, 101101 ko decimal me badlo aur steps dikhao.",
    sections: [{h:"Marks trick", b:"Conversion me steps ke bhi marks milte hain — sirf jawab mat likho."}]
  },
  "class12-functions": {
    summary: "Function code ka woh hissa hai jo naam dekar baar-baar use hota hai. Arguments, return value, scope aur recursion board ke sabse scoring topics me hain.",
    points: ["def se function banta hai, return se value wapas aati hai", "Local variable function ke andar, global bahar jeeta hai", "Default, positional aur keyword arguments samjho", "Recursion: function khud ko bulata hai, base case zaroori hai", "Module ready-made functions ka collection hai"],
    practice: "Factorial ka function loop se aur recursion se — dono tareeke se likho.",
    sections: [{h:"Output sawal", b:"Scope wale output questions me pehle dekho variable local hai ya global."}]
  },
  "class12-file-handling": {
    summary: "File handling se program ka data file me save hota hai aur baad me padha jata hai. Text, binary aur CSV — teeno file types board aur practical dono me aate hain.",
    points: ["Modes: r padhna, w likhna, a jodna, r+ dono", "read(), readline(), readlines() ka difference pakka karo", "Binary file ke liye pickle module use hota hai", "CSV file comma se alag data rakhti hai", "File band karna mat bhoolo — with statement best hai"],
    practice: "Ek text file me 5 lines likho, phir padhkar har line ke shabd gino.",
    sections: [{h:"Practical tip", b:"File handling ke 4-5 ready programs practical file ke liye taiyaar rakho."}]
  },
  "class12-stacks": {
    summary: "Stack ek data structure hai jo LIFO par chalta hai — Last In, First Out. Jaise plates ka dher: jo plate sabse upar rakhi, wahi pehle uthegi. Push jodta hai, Pop nikaalta hai.",
    points: ["Push = top par jodna, Pop = top se nikaalna", "Peek top element dikhata hai bina nikaale", "Khali stack se pop = underflow, bhare se push = overflow", "Applications: undo, back button, expression evaluation", "Python list se stack banana board ka favourite program hai"],
    practice: "List se stack banao — push, pop, peek aur display functions ke saath.",
    sections: [{h:"Output sawal", b:"Push-pop ke sequence ke baad stack ki halat poochhi jati hai — diagram bana kar solve karo."}]
  },
  "class12-networks": {
    summary: "Computer network do ya zyada computers ko jodta hai taaki data aur resources share ho sakein. Types, devices, protocols aur web services is chapter ke main topics hain.",
    points: ["LAN chhota area, MAN sheher, WAN desh-duniya", "Hub, switch, router, modem — har device ka kaam alag", "Protocol baat-cheet ke niyam hain: HTTP, FTP, TCP/IP", "Topology: bus, star, ring, mesh — diagram ke saath yaad karo", "Cloud computing: internet par storage aur software"],
    practice: "Apne ghar/school ke network ka diagram banao aur har device ka naam likho.",
    sections: [{h:"Board focus", b:"Device pehchanna aur topology ke fayde-nuksan par sawal aate hain."}]
  }
});

// Resource detail pages ka content
window.DN_RESOURCE_CONTENT = [
  { why:"Notes ke saath textbook se practice karne se concepts aur pakke hote hain. Pehle notes padho, phir book ke questions solve karo.", who:"Class 9-10 IT (402) students", caution:"Latest session ki book hi lein, syllabus badal sakta hai." },
  { why:"Board pattern ke questions aur Python/SQL practice ke liye ek achhi reference book kaam aati hai.", who:"Class 12 Computer Science students", caution:"Book ke saath sample paper practice zaroor karein." },
  { why:"Coding practice ke liye apna device hone se roz practice ho pati hai.", who:"Class 11-12 aur coding seekhne wale students", caution:"Budget aur warranty dekhkar hi kharidein, jaldbazi na karein." },
  { why:"Handwritten notes achhe register aur saaf pen se bante hain — revision me wahi notes kaam aate hain.", who:"Sab classes ke students", caution:"Mehenga hona zaroori nahi, saaf aur mazboot hona chahiye." },
  { why:"School practical LibreOffice par hota hai — Writer, Calc, Impress, Base sab free milta hai.", who:"Class 9-10 IT students", caution:"Sirf official website se download karein." },
  { why:"Python practical aur project ke liye official Python chahiye hota hai.", who:"Class 11-12 Computer Science students", caution:"Install karte time 'Add to PATH' tick karna mat bhoolein." }
];

// Dusri Short live (13 Dec 2026) — website par bhi jud gayi
window.DN_NOTES.unshift({
  id: "class9-it-applications", classId: "9",
  title: "IT Kahan-Kahan Use Hota Hai? — IT Ke Applications",
  chapter: "Unit 1: Introduction to IT-ITeS Industry",
  desc: "Education, Banking, Healthcare, Governance — trick: Padhai, Paisa, Sehat, Sarkar. Dusri Short ke notes.",
  video: "https://youtube.com/shorts/ZmssWFakbBw", pdf: "",
  tags: ["IT Applications", "Unit 1", "402"]
});
window.DN_CONTENT["class9-it-applications"] = {
  summary: "IT ke chaar bade applications hain — Education, Banking, Healthcare aur Governance. Trick yaad karo: Padhai, Paisa, Sehat, Sarkar. Har application ke saath ek example likhna exam me full marks ki aadat hai.",
  points: ["Education: online classes, smart board, result software", "Banking: ATM (ITeS service), UPI, net banking", "Healthcare: patient records, online lab reports, telemedicine", "Governance: Aadhaar, DigiLocker, online sarkari forms", "Exam point: chaaro ke 1-1 example = Unit 1 ke 4 marks"],
  practice: "Online railway ticket booking kis application me aayegi? Jawab video ke comment me likho, aur comment me JOB bhi likho — agli video IT jobs par hai!",
  sections: [{h:"Agli video ka raaz", b:"IT industry me kaun-kaun si jobs milti hain aur kaise? Agli Short me flashback ke saath yahi khulega."}]
};
window.DN_VIDEOS.unshift({
  title: "IT Kahan-Kahan Use Hota Hai?! Class 9 IT 402 Unit 1",
  desc: "Padhai, Paisa, Sehat, Sarkar — IT ke 4 applications ek trick me.",
  url: "https://youtube.com/shorts/ZmssWFakbBw",
  thumb: "https://i.ytimg.com/vi/ZmssWFakbBw/hqdefault.jpg",
  badge: "Class 9 IT 402 • Unit 1"
});
