## 🚀 Intelligent Banking Data Processing & Risk Assessment Using LLMs and AI Agents

Banks and financial institutions handle bank statements, invoices, and transaction reports in PDFs. Extracting insights from these documents requires automation to reduce manual effort. This project leverages LLMs and AI agents for:
- 📄 Extracting structured information from financial PDFs.
- 💰 Categorizing transactions (income, expenses, loans, investments).
- ⚠️ Detecting fraud and financial anomalies.
- 📊 Assessing credit scores and financial risks.
- 🔍 Generating insights on spending patterns.
- 🏦 Automating invoice processing and bank reconciliation.

### 🌟 Core Functionalities

#### 1️⃣ Financial Data Extraction & Categorization
- 📅 Extract transaction details (date, amount, sender, receiver).
- 🏷️ Classify transactions (income, expenses, loans, utilities).
- 🔄 Identify recurring payments and anomalies.
- 📂 Convert PDFs into structured formats (CSV, JSON, DB).

#### 2️⃣ Fraud Detection & Risk Assessment
- 🚨 Detect irregular financial behavior and anomalies.
- 🔄 Validate transactions against historical patterns.
- ⚖️ Generate risk scores for financial activities.

#### 3️⃣ Loan & Credit Scoring System
- 📈 Assess financial health based on transaction history.
- 🔢 Predict loan repayment probability.
- 🏦 Generate AI-based credit scores.

#### 4️⃣ Personalized Financial Assistant
- 💵 Track savings, expenses, and provide budgeting insights.
- 📊 Recommend investment opportunities.
- ⏰ Automate reminders for bill payments.

#### 5️⃣ Invoice & Expense Processing
- 🧾 Extract and validate invoice details (amount, tax, category).
- 🔄 Match invoices with transactions for verification.
- 📝 Automate tax report generation.

#### 6️⃣ Bank Statement Summarization
- 📝 Summarize financial statements into key trends.
- 📊 Highlight unusual spending behaviors.
- 📌 Generate user-friendly reports and insights.

#### 7️⃣ AI-Powered Bank Reconciliation
- 🔄 Match bank transactions with accounting records.
- ❌ Identify missing or incorrect transactions.
- 📜 Automate reconciliation reports.

### ⚙️ Setup Instructions
#### 🌐 Frontend (React)
```sh
cd frontend
npm install
npm start
```
#### 🖥️ Backend (FastAPI)
```sh
cd backend
python -m virtualenv --python=python3.11 bankenv
source bankenv/bin/activate  # (Linux/macOS)
# .\bankenv\Scripts\activate  # (Windows)
pip install -r requirements.txt
```
📌 Create a `.env` file:
```
GROQ_API_KEY="your_key"
GEMINI_API_KEY="your_key"
```
▶️ Run the backend:
```sh
uvicorn app:app --reload
```

