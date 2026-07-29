const chatMessages = document.getElementById('chatMessages');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const suggestionButtons = document.querySelectorAll('.suggestion-btn');

const agentRules = [
  {
    id: 'Sales AI Agent',
    keywords: ['quotation', 'quote', 'rfq', 'sales', 'lead', 'customer', 'order status', 'delivery', 'budget', 'enquiry'],
    response: (input) => {
      const msg = `The AI Manager has routed your request to the Sales AI Agent. I can help prepare a qualified lead, quotation request, and delivery plan for ${input || 'your requirement'}.`;
      return msg;
    }
  },
  {
    id: 'HR AI Agent',
    keywords: ['leave', 'attendance', 'payroll', 'employee', 'hr', 'holiday', 'recruitment', 'policy'],
    response: () => 'The AI Manager has routed your request to the HR AI Agent. I can help with leave balances, attendance queries, recruitment FAQ, and company policy guidance.'
  },
  {
    id: 'ERP AI Agent',
    keywords: ['production', 'inventory', 'purchase order', 'material', 'vendor', 'schedule', 'stock', 'machine', 'manufacturing'],
    response: () => 'The AI Manager has routed your request to the ERP AI Agent. I can provide production progress, inventory status, purchase order details, and vendor information.'
  },
  {
    id: 'Customer Support AI',
    keywords: ['complaint', 'ticket', 'warranty', 'installation', 'service', 'issue', 'support'],
    response: () => 'The AI Manager has routed your request to the Customer Support AI. I can register your concern, track the ticket, and coordinate next-step support.'
  },
  {
    id: 'Analytics AI',
    keywords: ['report', 'dashboard', 'kpi', 'revenue', 'analytics', 'insight', 'monthly', 'performance'],
    response: () => 'The AI Manager has routed your request to the Analytics AI. I can generate sales, production, or inventory reports with executive-level insights.'
  },
  {
    id: 'Document AI',
    keywords: ['invoice', 'pdf', 'contract', 'specification', 'document', 'manual', 'certificate', 'po'],
    response: () => 'The AI Manager has routed your request to the Document AI. I can search invoices, purchase orders, contracts, and specifications with structured summaries.'
  }
];

function addMessage(content, type) {
  const message = document.createElement('div');
  message.className = `message ${type}`;
  message.innerHTML = content;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function routeRequest(input) {
  const normalized = input.toLowerCase();
  const match = agentRules.find((rule) => rule.keywords.some((keyword) => normalized.includes(keyword)));

  if (match) {
    return `<strong>${match.id}</strong><p>${match.response(input)}</p>`;
  }

  return '<strong>AI Manager</strong><p>Your request has been routed to the Enterprise Operations desk for secure review and follow-up.</p>';
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = chatInput.value.trim();

  if (!input) {
    return;
  }

  addMessage(`<strong>You</strong><p>${input}</p>`, 'user');
  addMessage(routeRequest(input), 'bot');
  chatInput.value = '';
});

suggestionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    chatInput.value = button.dataset.text;
    chatInput.focus();
  });
});
