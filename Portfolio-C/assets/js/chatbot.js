/* ==========================================================================
   THARINDU AI - ENGINEERING ASSISTANT CHATBOT ENGINE
   ========================================================================== */

const ENGINEERING_KNOWLEDGE_BASE = [
  {
    keywords: ['cad', 'solidworks', 'autocad', 'fea', 'ansys', 'mechanical', 'design', 'gd&t', 'dfm', '3d modeling', 'drawing'],
    response: `⚙️ <strong>Mechanical & CAD Engineering Expertise:</strong><br>
Tharindu specializes in 3D SolidWorks parametric assembly modeling, 2D AutoCAD drafting (ISO/GD&T standards), and ANSYS Finite Element Analysis (FEA) for stress, strain, and thermal optimization.`,
    chips: ['Show CAD Project', 'FEA Stress Analysis', 'Download Resume']
  },
  {
    keywords: ['software', 'programming', 'python', 'javascript', 'js', 'node', 'c++', 'html', 'css', 'sql', 'mysql', 'fullstack', 'full stack', 'web', 'app', 'code'],
    response: `💻 <strong>Application & Software Stack:</strong><br>
Tharindu is proficient in JavaScript (ES6+), Python, C/C++, Node.js, Express, MySQL/SQL databases, and HTML5/CSS3. He builds scalable full-stack web applications and custom industrial telemetry tools.`,
    chips: ['View Autohub App', 'View SoapyRide App', 'Contact Tharindu']
  },
  {
    keywords: ['mechatronics', 'iot', 'arduino', 'esp32', 'plc', 'matlab', 'simulink', 'sensor', 'sensors', 'automation', 'telemetry'],
    response: `🤖 <strong>Mechatronics & Industrial Automation:</strong><br>
Tharindu works with microcontrollers (Arduino, ESP32), sensor telemetry loops, PLC ladder logic programming, and MATLAB/Simulink control system modeling.`,
    chips: ['View Telemetry App', 'PLC & Automation Cert']
  },
  {
    keywords: ['project', 'projects', 'autohub', 'soapyride', 'weather', 'portfolio', 'work'],
    response: `🚀 <strong>Key Engineering Projects:</strong><br>
1. <strong>Autohub:</strong> Industrial vehicle maintenance & repair schedule platform (PHP/MySQL).<br>
2. <strong>SoapyRide:</strong> Service dispatcher web application (Node.js/Express).<br>
3. <strong>Precision CAD Assembly:</strong> 3D SolidWorks & ANSYS FEA stress analysis.<br>
4. <strong>Smart Telemetry Station:</strong> Real-time IoT weather and sensor dashboard.`,
    chips: ['View Autohub App', 'CAD & FEA Specs', 'Contact Info']
  },
  {
    keywords: ['education', 'degree', 'ucsc', 'bit', 'university', 'colombo', 'study', 'qualification', 'qualifications', 'kurunegala', 'sri lanka'],
    response: `🎓 <strong>Education & Qualifications:</strong><br>
Tharindu is pursuing his Bachelor of Information Technology (BIT) at the <strong>University of Colombo School of Computing (UCSC)</strong> alongside extensive Mechanical Engineering coursework in Sri Lanka.`,
    chips: ['Download Resume', 'Certifications']
  },
  {
    keywords: ['contact', 'email', 'phone', 'whatsapp', 'hire', 'job', 'reach', 'linkedin', 'linktree', 'message'],
    response: `📞 <strong>Contact & Connect with Tharindu:</strong><br>
• <strong>Email:</strong> <a href="mailto:tharindutld@gmail.com" style="color:var(--primary-accent);">tharindutld@gmail.com</a><br>
• <strong>WhatsApp / Call:</strong> <a href="https://wa.me/94719108628" target="_blank" style="color:var(--primary-accent);">+94 71 910 8628</a><br>
• <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/tharindul-dissanayake" target="_blank" style="color:var(--primary-accent);">Tharindu Dissanayake</a>`,
    chips: ['Send Direct Email', 'Download Resume']
  },
  {
    keywords: ['resume', 'cv', 'download', 'pdf', 'bio'],
    response: `📄 You can download Tharindu's official Engineering Resume/CV directly by clicking below or using the button in the sidebar menu!`,
    chips: ['Download Resume', 'Contact Info']
  },
  {
    keywords: ['calculator', 'beam', 'bending', 'torque', 'power', 'stress', 'formula', 'widget'],
    response: `🧮 <strong>Mechanical Calculator Tool:</strong><br>
Scroll to the <strong>Engineering Calc</strong> section on the website to calculate Maximum Bending Moment (<em>M = F·L / 4</em>) and Shaft Power in real-time!`,
    chips: ['Go to Calculator', 'CAD Skills']
  },
  {
    keywords: ['hi', 'hello', 'hey', 'greetings', 'who are you', 'help'],
    response: `👋 Hello! I'm <strong>Tharindu AI</strong>. I can assist you with information about Tharindu's Mechanical CAD models, Software Engineering experience, Projects, Certifications, or Contact details. What would you like to know?`,
    chips: ['CAD & FEA Skills', 'Software Stack', 'Top Projects', 'Contact Info']
  }
];

function toggleChatbotWindow() {
  const windowElem = document.getElementById('chatbot-window');
  const triggerIcon = document.getElementById('chat-trigger-icon');

  if (!windowElem) return;

  const isActive = windowElem.classList.toggle('active');

  if (triggerIcon) {
    triggerIcon.className = isActive ? 'fas fa-xmark' : 'fas fa-robot';
  }

  if (isActive) {
    document.getElementById('chat-input')?.focus();
  }
}

function clearChatHistory() {
  const messagesArea = document.getElementById('chat-messages');
  if (!messagesArea) return;

  messagesArea.innerHTML = `
    <div class="chat-msg ai">
      <div class="chat-msg-bubble">
        Chat history cleared. How can I assist you with Tharindu's engineering portfolio today?
      </div>
      <span class="chat-time">Just now</span>
    </div>
    <div class="chat-prompt-chips" id="chat-prompt-chips">
      <button class="chat-chip-btn" onclick="sendPromptChip('Tell me about your Mechanical CAD skills')">⚙️ CAD & FEA Skills</button>
      <button class="chat-chip-btn" onclick="sendPromptChip('What software and programming languages do you know?')">💻 Software Stack</button>
      <button class="chat-chip-btn" onclick="sendPromptChip('Show me your top engineering projects')">🚀 Top Projects</button>
      <button class="chat-chip-btn" onclick="sendPromptChip('How can I contact Tharindu?')">📞 Contact Info</button>
    </div>
  `;
}

function sendPromptChip(promptText) {
  processUserMessage(promptText);
}

function handleChatKeyDown(event) {
  if (event.key === 'Enter') {
    sendMessageFromInput();
  }
}

function sendMessageFromInput() {
  const inputElem = document.getElementById('chat-input');
  if (!inputElem) return;

  const text = inputElem.value.trim();
  if (!text) return;

  inputElem.value = '';
  processUserMessage(text);
}

function processUserMessage(text) {
  appendUserMessage(text);
  showTypingIndicator();

  setTimeout(() => {
    removeTypingIndicator();
    const botResponse = matchKnowledgeBaseResponse(text);
    appendAiMessage(botResponse.response, botResponse.chips);
  }, 450);
}

function appendUserMessage(text) {
  const messagesArea = document.getElementById('chat-messages');
  if (!messagesArea) return;

  // Remove existing prompt chips container if present
  const chips = document.getElementById('chat-prompt-chips');
  if (chips) chips.remove();

  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-msg user';
  msgDiv.innerHTML = `
    <div class="chat-msg-bubble">${escapeHtml(text)}</div>
    <span class="chat-time">${getFormattedTime()}</span>
  `;

  messagesArea.appendChild(msgDiv);
  messagesArea.scrollTop = messagesArea.scrollHeight;
}

function showTypingIndicator() {
  const messagesArea = document.getElementById('chat-messages');
  if (!messagesArea) return;

  const typingDiv = document.createElement('div');
  typingDiv.id = 'chat-typing';
  typingDiv.className = 'chat-msg ai';
  typingDiv.innerHTML = `
    <div class="chat-typing-indicator">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;

  messagesArea.appendChild(typingDiv);
  messagesArea.scrollTop = messagesArea.scrollHeight;
}

function removeTypingIndicator() {
  const typingDiv = document.getElementById('chat-typing');
  if (typingDiv) typingDiv.remove();
}

function appendAiMessage(htmlContent, chips = []) {
  const messagesArea = document.getElementById('chat-messages');
  if (!messagesArea) return;

  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-msg ai';

  let chipsHtml = '';
  if (chips && chips.length > 0) {
    chipsHtml = `<div class="chat-prompt-chips" style="margin-top:0.6rem;">`;
    chips.forEach((chip) => {
      chipsHtml += `<button class="chat-chip-btn" onclick="handleChipClick('${escapeHtml(chip)}')">${chip}</button>`;
    });
    chipsHtml += `</div>`;
  }

  msgDiv.innerHTML = `
    <div class="chat-msg-bubble">${htmlContent}</div>
    ${chipsHtml}
    <span class="chat-time">${getFormattedTime()}</span>
  `;

  messagesArea.appendChild(msgDiv);
  messagesArea.scrollTop = messagesArea.scrollHeight;
}

function handleChipClick(chipText) {
  if (chipText.includes('Download Resume')) {
    downloadCV();
    appendAiMessage(`📄 Initiating resume download for you!`);
  } else if (chipText.includes('Go to Calculator')) {
    document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
    toggleChatbotWindow();
  } else if (chipText.includes('View Autohub App')) {
    openProjectModal('autohub');
  } else if (chipText.includes('View SoapyRide App')) {
    openProjectModal('soapyride');
  } else if (chipText.includes('CAD & FEA Specs')) {
    openProjectModal('cadfea');
  } else if (chipText.includes('Send Direct Email')) {
    window.location.href = 'mailto:tharindutld@gmail.com';
  } else {
    processUserMessage(chipText);
  }
}

function matchKnowledgeBaseResponse(userText) {
  const lower = userText.toLowerCase();

  for (const item of ENGINEERING_KNOWLEDGE_BASE) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item;
    }
  }

  return {
    response: `🤖 I'm specialized in Tharindu's engineering credentials! You can ask me about his <strong>CAD/SolidWorks skills</strong>, <strong>Software Development stack</strong>, <strong>Projects</strong>, or <strong>Contact info</strong>.`,
    chips: ['CAD & FEA Skills', 'Software Stack', 'Top Projects', 'Contact Info']
  };
}

function getFormattedTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
