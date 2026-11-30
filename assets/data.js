// ข้อมูลรายวิชา — แก้ไขไฟล์นี้ไฟล์เดียวเมื่อต้องการเพิ่ม/เปลี่ยนเนื้อหา
window.COURSE = {
  code: "040213450",
  term: "2/2569",
  nameTh: "หัวข้อคัดเฉพาะทางด้านคณิตศาสตร์และคอมพิวเตอร์",
  nameEn: "Selected Topic in Mathematics and Computer",
  topicTh: "ปัญญาประดิษฐ์เชิงสร้างสรรค์และวิศวกรรมคำสั่ง",
  topicEn: "Generative AI and Prompt Engineering",
  credits: "3(3-0-6)",
  creditsNote: "บรรยายและ Workshop 3 · ศึกษาด้วยตนเอง 6 ชม./สัปดาห์",
  prereq: "ไม่มี",
  dept: "ภาควิชาคณิตศาสตร์",
  faculty: "คณะวิทยาศาสตร์ประยุกต์",
  uni: "มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าพระนครเหนือ",

  objectives: [
    "เพื่อให้นักศึกษาเข้าใจหลักการและพื้นฐานของ Generative AI และ Large Language Models (LLMs)",
    "เพื่อให้นักศึกษามีทักษะในการออกแบบและปรับแต่ง Prompt อย่างมีประสิทธิภาพสำหรับงานประเภทต่าง ๆ",
    "เพื่อให้นักศึกษาสามารถประยุกต์ใช้เทคนิค Prompt Engineering ขั้นสูง เช่น Chain-of-Thought, RAG และ AI Agents",
    "เพื่อให้นักศึกษาเข้าใจข้อจำกัด ความเสี่ยง และแนวปฏิบัติที่ดีในการใช้งาน Generative AI อย่างมีจริยธรรม",
    "เพื่อให้นักศึกษาสามารถพัฒนาโครงงานที่ใช้ Generative AI แก้ปัญหาจริงในสาขาวิชาที่เกี่ยวข้องได้"
  ],

  clos: [
    "อธิบายหลักการและพัฒนาการของ Generative AI และ Large Language Models ได้",
    "อธิบายสถาปัตยกรรม Transformer กลไก Attention และกระบวนการทำงานภายในของ LLM ได้",
    "ออกแบบและเขียน Prompt อย่างมีประสิทธิภาพโดยใช้เทคนิคพื้นฐาน (Zero-shot, One-shot, Few-shot) ได้",
    "ประยุกต์ใช้เทคนิคขั้นสูง เช่น Chain-of-Thought, Tree of Thought, Self-Consistency และ ReAct ได้",
    "ออกแบบ Prompt สำหรับงานเฉพาะด้าน เช่น การสรุปข้อความ การแปลภาษา และการเขียนโค้ดได้",
    "อธิบายหลักการ RAG, Fine-tuning และ AI Agents พร้อมระบุข้อดีและข้อจำกัดได้",
    "วิเคราะห์ปัญหาด้านจริยธรรม ความเสี่ยง และความปลอดภัยของ Generative AI และเสนอแนวทางป้องกันได้",
    "พัฒนาโครงงานที่ประยุกต์ใช้ Generative AI แก้ปัญหาจริง ทำงานร่วมกับผู้อื่น และนำเสนอผลงานได้"
  ],

  descTh: "หัวข้อแปรเปลี่ยนในแต่ละปีการศึกษาตามความสนใจของนักศึกษาและผู้สอน โดยหัวข้อจะครอบคลุมการพัฒนาการร่วมสมัยในเรื่องที่เกี่ยวกับคณิตศาสตร์และวิทยาการคอมพิวเตอร์",
  descEn: "Contents vary from year to year according to interest of students and instructor in charge. Typical contents include contemporary developments in mathematics and computer science.",
  topicDescTh: "หลักการและพัฒนาการของปัญญาประดิษฐ์เชิงสร้างสรรค์; สถาปัตยกรรม Transformer และโมเดลภาษาขนาดใหญ่; หลักการวิศวกรรมคำสั่ง; เทคนิค Zero-shot, One-shot, Few-shot, Chain-of-Thought, Tree of Thought และ ReAct; การออกแบบคำสั่งสำหรับงานเฉพาะด้าน เช่น การสรุปข้อความ การแปลภาษา การเขียนโค้ด; Retrieval-Augmented Generation (RAG); การปรับแต่งโมเดล Fine-tuning; AI Agents และ Tool Use; จริยธรรมและความปลอดภัยของปัญญาประดิษฐ์เชิงสร้างสรรค์",
  topicDescEn: "Fundamentals and development of Generative AI; Transformer architecture and Large Language Models; principles of Prompt Engineering; Zero-shot, One-shot, Few-shot, Chain-of-Thought, Tree of Thought, and ReAct techniques; prompt design for specific tasks such as summarization, translation, and code generation; Retrieval-Augmented Generation (RAG); model fine-tuning; AI Agents and Tool Use; ethics and safety of Generative AI.",

  // ch = รหัสบทของสไลด์/เอกสาร/แบบฝึกหัดที่เกี่ยวข้อง (ตรงกับ SLIDES / DOCS / EXERCISES ด้านล่าง)
  weeks: [
    { w: 1,  title: "ความรู้เบื้องต้นเกี่ยวกับ Generative AI", en: "Introduction to Generative AI", detail: "พัฒนาการของ AI, ประเภทของ Generative AI (Text, Image, Audio, Video), การประยุกต์ใช้งาน", ws: "ทดลองใช้ ChatGPT / Claude / Gemini เปรียบเทียบผลลัพธ์", ch: ["01"] },
    { w: 2,  title: "Large Language Models (LLMs)", en: "Large Language Models", detail: "สถาปัตยกรรม Transformer, กลไก Attention, การฝึก LLM, ตัวอย่างโมเดลที่สำคัญ (GPT, Claude, Gemini, LLaMA)", ch: ["02"] },
    { w: 3,  title: "การทำงานภายใน LLMs", en: "How LLMs Work Internally", detail: "Tokenization, Embeddings, Context Window, Temperature, Top-p Sampling, ข้อจำกัดของ LLM", ws: "ทดสอบผลของ Temperature และ Context Window", ch: ["03"] },
    { w: 4,  title: "ความรู้เบื้องต้นเกี่ยวกับ Prompt Engineering", en: "Introduction to Prompt Engineering", detail: "ความสำคัญของ Prompt, องค์ประกอบของ Prompt ที่ดี, หลักการ CRISPE, การทดสอบและประเมิน Prompt", ws: "เปรียบเทียบ Prompt ที่ดีและไม่ดี", ch: ["04"] },
    { w: 5,  title: "เทคนิค Prompting ขั้นพื้นฐาน", en: "Basic Prompting Techniques", detail: "Zero-shot, One-shot, Few-shot Prompting, การเลือกตัวอย่างที่เหมาะสม", ws: "ฝึกเขียน Prompt แต่ละรูปแบบผ่าน API", ch: ["05"] },
    { w: 6,  title: "เทคนิค Prompting ขั้นสูง (I)", en: "Advanced Prompting Techniques I", detail: "Chain-of-Thought, Tree of Thought, Self-Consistency, Step-by-step Reasoning", ws: "แก้โจทย์คณิตศาสตร์ด้วย Chain-of-Thought", ch: ["06"] },
    { w: 7,  title: "เทคนิค Prompting ขั้นสูง (II)", en: "Advanced Prompting Techniques II", detail: "Role / Persona Prompting, ReAct Framework, Prompt Chaining, Iterative Refinement", ws: "สร้าง Prompt Chain สำหรับงานหลายขั้นตอน", ch: ["07"] },
    { exam: "สอบกลางภาค" },
    { w: 8,  title: "การออกแบบ Prompt สำหรับงานเฉพาะด้าน", en: "Prompt Design for Specific Tasks", detail: "Summarization, Translation, Q&A, Classification, Sentiment Analysis, Content Generation", ws: "ออกแบบ Prompt สำหรับงานที่นักศึกษาเลือก", ch: ["08"] },
    { w: 9,  title: "Prompt Engineering สำหรับการเขียนโค้ด", en: "Prompt Engineering for Code", detail: "Code Generation, Code Review, Debugging, Unit Testing, Documentation", ws: "ฝึกใช้ AI Coding Agent แก้โจทย์โปรแกรม", ch: ["09"] },
    { w: 10, title: "Retrieval-Augmented Generation (RAG)", en: "Retrieval-Augmented Generation", detail: "หลักการ RAG, Vector Database, Embedding, การออกแบบระบบ RAG, ข้อดี-ข้อเสียเทียบกับ Fine-tuning", ws: "สร้าง RAG อย่างง่ายด้วย LangChain", ch: ["10"] },
    { w: 11, title: "Fine-tuning และการปรับแต่ง LLM", en: "Fine-tuning and LLM Customization", detail: "RLHF, Instruction Tuning, LoRA / QLoRA, PEFT, การเลือกวิธีปรับแต่งที่เหมาะสมกับงาน", ch: ["11"] },
    { w: 12, title: "AI Agents และ Tool Use", en: "AI Agents and Tool Use", detail: "หลักการ AI Agent, Function Calling, เครื่องมือภายนอก (Search, Calculator, API), MCP, Multi-Agent Systems", ws: "สร้าง AI Agent อย่างง่ายด้วย Claude / OpenAI API", ch: ["12"] },
    { w: 13, title: "จริยธรรมและความปลอดภัยของ Generative AI", en: "Ethics and Safety of Generative AI", detail: "Bias และ Hallucination, Prompt Injection, Jailbreaking, ลิขสิทธิ์และ Deepfake, การใช้ AI อย่างมีความรับผิดชอบ", ws: "ทบทวนองค์ความรู้ตลอดภาคการศึกษา", ch: ["13"] },
    { w: 14, title: "นำเสนอโครงงาน (ช่วงแรก)", en: "Project Presentation I", detail: "นำเสนอโครงงาน Prompt Engineering", ch: [] },
    { w: 15, title: "นำเสนอโครงงานและแนวโน้มในอนาคต", en: "Project Presentation II & Future Trends", detail: "นำเสนอโครงงาน (ช่วงที่สอง), แนวโน้ม Multimodal AI, Agentic AI, AGI และทิศทางการพัฒนาในอนาคต", ch: [] },
    { exam: "สอบปลายภาค" }
  ],

  grading: [
    { label: "สอบกลางภาค", pct: 30 },
    { label: "สอบปลายภาค", pct: 30 },
    { label: "โครงงาน (Prompt Engineering Project)", pct: 20 },
    { label: "สอบย่อย / แบบฝึกหัด", pct: 10 },
    { label: "การเข้าชั้นเรียนและการมีส่วนร่วม", pct: 10 }
  ],
  gradingNote: "อิงกลุ่มและอิงเกณฑ์ โดยพิจารณาจากค่าเฉลี่ย (x̄) และส่วนเบี่ยงเบนมาตรฐาน (S.D.)",

  instructors: [
    { name: "รศ. ดร.อนุชิต จิตพัฒนกุล", sec: "1", time: "วันศุกร์ 13.00 – 16.00 น.", room: "78-311", office: ["วันพุธ 13.00 – 16.00 น.", "วันศุกร์ 09.00 – 12.00 น."] }
  ],

  textbooks: [
    "เอกสารประกอบการสอนรายวิชา Generative AI and Prompt Engineering (จัดทำโดยผู้สอน)",
    "Brown, T. et al. (2020). Language Models are Few-Shot Learners. NeurIPS 2020.",
    "Wei, J. et al. (2022). Chain-of-Thought Prompting Elicits Reasoning in Large Language Models. NeurIPS 2022.",
    "Liu, P. et al. (2023). Pre-train, Prompt, and Predict: A Systematic Survey of Prompting Methods in NLP. ACM Computing Surveys.",
    "Anthropic Claude Documentation: <a href=\"https://docs.claude.com\" target=\"_blank\" rel=\"noopener\">docs.claude.com</a>",
    "OpenAI Platform Documentation: <a href=\"https://platform.openai.com/docs\" target=\"_blank\" rel=\"noopener\">platform.openai.com/docs</a>"
  ],
  notes: [
    "เอกสารประกอบการสอนทุกบทมีกล่อง “ตัวอย่างคณิตศาสตร์ประยุกต์” ที่เชื่อมเนื้อหากับวิชาคณิตศาสตร์ที่นักศึกษาเรียนมาแล้ว",
    "นักศึกษาสามารถใช้ตำราหรือหนังสืออื่น ๆ ทั้งภาษาไทยและภาษาอังกฤษซึ่งมีเนื้อหาตรงตามที่กำหนด"
  ]
};

// สไลด์ เอกสาร และแบบฝึกหัด — จะเพิ่มในขั้นถัดไป (ปล่อยว่างไว้ หน้าเว็บจะแสดง "เร็ว ๆ นี้")
// สไลด์: เพิ่มบทใหม่โดยวาง PDF ไว้ที่ slides/chXX.pdf และภาพแต่ละหน้าไว้ที่ slides/chXX/p-01.jpg ... (+ thumb.jpg)
window.SLIDES = [
  { id: "01", title: "ความรู้เบื้องต้นเกี่ยวกับ Generative AI", en: "Introduction to Generative AI", pages: 30, weeks: "สัปดาห์ 1" },
  { id: "02", title: "Large Language Models (LLMs)", en: "Large Language Models", pages: 31, weeks: "สัปดาห์ 2" },
  { id: "03", title: "การทำงานภายใน LLMs", en: "How LLMs Work Internally", pages: 30, weeks: "สัปดาห์ 3" },
  { id: "04", title: "ความรู้เบื้องต้นเกี่ยวกับ Prompt Engineering", en: "Introduction to Prompt Engineering", pages: 28, weeks: "สัปดาห์ 4" },
  { id: "05", title: "เทคนิค Prompting ขั้นพื้นฐาน", en: "Basic Prompting Techniques", pages: 29, weeks: "สัปดาห์ 5" },
  { id: "06", title: "เทคนิค Prompting ขั้นสูง (I)", en: "Advanced Prompting Techniques I", pages: 28, weeks: "สัปดาห์ 6" },
  { id: "07", title: "เทคนิค Prompting ขั้นสูง (II)", en: "Advanced Prompting Techniques II", pages: 29, weeks: "สัปดาห์ 7" },
  { id: "08", title: "การออกแบบ Prompt สำหรับงานเฉพาะด้าน", en: "Prompt Design for Specific Tasks", pages: 28, weeks: "สัปดาห์ 8" },
  { id: "09", title: "Prompt Engineering สำหรับการเขียนโค้ด", en: "Prompt Engineering for Code", pages: 28, weeks: "สัปดาห์ 9" },
  { id: "10", title: "Retrieval-Augmented Generation (RAG)", en: "Retrieval-Augmented Generation", pages: 28, weeks: "สัปดาห์ 10" },
  { id: "11", title: "Fine-tuning และการปรับแต่ง LLM", en: "Fine-tuning and LLM Customization", pages: 27, weeks: "สัปดาห์ 11" },
  { id: "12", title: "AI Agents และ Tool Use", en: "AI Agents and Tool Use", pages: 27, weeks: "สัปดาห์ 12" },
  { id: "13", title: "จริยธรรมและความปลอดภัยของ Generative AI", en: "Ethics and Safety of Generative AI", pages: 29, weeks: "สัปดาห์ 13" }
];
window.DOCS = [
  { id: "01", title: "ความรู้เบื้องต้นเกี่ยวกับ Generative AI", en: "Introduction to Generative AI", pages: 26, size: "2.4 MB", weeks: "สัปดาห์ 1" },
  { id: "02", title: "Large Language Models (LLMs)", en: "Large Language Models", pages: 31, size: "3.2 MB", weeks: "สัปดาห์ 2" },
  { id: "03", title: "การทำงานภายใน LLMs", en: "How LLMs Work Internally", pages: 24, size: "2.7 MB", weeks: "สัปดาห์ 3" },
  { id: "04", title: "ความรู้เบื้องต้นเกี่ยวกับ Prompt Engineering", en: "Introduction to Prompt Engineering", pages: 23, size: "2.7 MB", weeks: "สัปดาห์ 4" },
  { id: "05", title: "เทคนิค Prompting ขั้นพื้นฐาน", en: "Basic Prompting Techniques", pages: 24, size: "2.9 MB", weeks: "สัปดาห์ 5" },
  { id: "06", title: "เทคนิค Prompting ขั้นสูง (I)", en: "Advanced Prompting Techniques I", pages: 24, size: "3.2 MB", weeks: "สัปดาห์ 6" },
  { id: "07", title: "เทคนิค Prompting ขั้นสูง (II)", en: "Advanced Prompting Techniques II", pages: 23, size: "3.2 MB", weeks: "สัปดาห์ 7" },
  { id: "08", title: "การออกแบบ Prompt สำหรับงานเฉพาะด้าน", en: "Prompt Design for Specific Tasks", pages: 23, size: "3.3 MB", weeks: "สัปดาห์ 8" },
  { id: "09", title: "Prompt Engineering สำหรับการเขียนโค้ด", en: "Prompt Engineering for Code", pages: 24, size: "3.0 MB", weeks: "สัปดาห์ 9" },
  { id: "10", title: "Retrieval-Augmented Generation (RAG)", en: "Retrieval-Augmented Generation", pages: 24, size: "3.3 MB", weeks: "สัปดาห์ 10" },
  { id: "11", title: "Fine-tuning และการปรับแต่ง LLM", en: "Fine-tuning and LLM Customization", pages: 24, size: "3.2 MB", weeks: "สัปดาห์ 11" },
  { id: "12", title: "AI Agents และ Tool Use", en: "AI Agents and Tool Use", pages: 23, size: "3.1 MB", weeks: "สัปดาห์ 12" },
  { id: "13", title: "จริยธรรมและความปลอดภัยของ Generative AI", en: "Ethics and Safety of Generative AI", pages: 22, size: "3.1 MB", weeks: "สัปดาห์ 13" }
];
window.EXERCISES = [];
window.MATH_EXAMPLES = 32;
