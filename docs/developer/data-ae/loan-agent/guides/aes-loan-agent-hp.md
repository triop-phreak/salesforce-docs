---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c181b1329db1e0ef7c6339e128b7a5c3c2bb1a248ae2b0e4ad3cb2e1d00581b3
title: Build a Loan Prequalification Agent with Document AI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/loan-agent/guides/aes-loan-agent-hp.md
canonical_url: https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-loan-agent-hp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fbb91a60c46d1aec653492bb85dbc15395347169a02700256522517396054b1
products:
  - Agentforce
---
# Build a Loan Prequalification Agent with Document AI

Build a loan prequalification Employee Agent with Data 360 Document AI. This agentic setup automatically extracts complex bank statement data to provide an easily understandable output, boosting employee productivity.

Watch a demo on how to use Document AI to ingest a PDF into an employee agent.

## Simple Prompt-Driven AI Agent

For bank employees, processing a constant stream of heavy customer documentation is often a grueling, manual hurdle. Repetitively going through complex records for every individual customer consumes valuable time and increases the risk of error. By leveraging Document AI, you can transform these manual workflows into automated tasks. Using natural language processing to handle repetitive extraction and analysis, your team can move past the paperwork and focus on high-value banking, letting the technology handle the heavy lifting for every customer.

The loan prequalification agent is set up to:

- Use Data 360 Document AI for data extraction
- Analyze bank statements attached to contact records in Salesforce
- Use AI prompts for financial analysis without complex code
- Provide loan recommendations through a chat interface

## How Does It Work?

```
┌─────────────────────────────────────┐
│  STEP 1: Employee Provides Email    │
│  - Types customer email in chat     │
└─────────────────┬───────────────────┘
                  │
                  ↓
┌─────────────────────────────────────┐
│  STEP 2: Find Contact & File        │
│  - Flow finds Contact by email      │
│  - Gets ContentDocumentId           │
└─────────────────┬───────────────────┘
                  │
                  ↓
┌─────────────────────────────────────┐
│  STEP 3: Extract Data (Apex)        │
│  - Authenticate via OAuth           │
│  - Call Data 360 Document AI        │
│  - Generate schema                  │
│  - Extract structured data          │
│  - Return clean JSON                │
└─────────────────┬───────────────────┘
                  │
                  ↓
┌─────────────────────────────────────┐
│  STEP 4: Analyze (AI Prompt)        │
│  - Calculate income from JSON       │
│  - Detect EMIs and debts            │
│  - Calculate DTI ratio              │
│  - Assess risk factors              │
│  - Generate loan recommendation     │
└─────────────────┬───────────────────┘
                  │
                  ↓
┌─────────────────────────────────────┐
│  STEP 5: Display Results            │
│  - Show analysis in chat            │
│  - Allow employee to override       │
└─────────────────────────────────────┘
```

## What Permissions Are Needed?

| User Permissions Needed                  |                      |
| ---------------------------------------- | -------------------- |
| To create a loan prequalification agent: | System Administrator |

## Next Steps

- [Before You Start](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-before-you-start.md): Complete prerequisites to gather and save the information required for the next steps.
- [Step 1 - Create a Document AI Schema Config](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-create-document-ai-schema-config.md): Set up the Data 360 Document AI processor configuration for bank statement data extraction.
- [Step 2 - Create Flow to Retrieve File ID from Email Address](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-create-flow-to-retrieve-file-id.md): Create a screen flow to identify the bank statement file from the customer's email address.
- [Step 3 - Create Apex Class (Document AI API Wrapper)](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-create-apex-class.md): Create custom Apex class to enable Document AI's flow functionality.
- [Step 4 - Create Bank Statement Extraction Flow (Apex Wrapper)](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-create-flow-bank-statement-extraction.md): Create a screen flow to extract data from the customer's bank statement.
- [Step 5 - Create the Loan Prequalification Employee Agent](https://developer.salesforce.com/docs/ai/loan-agent/guide/aes-create-loan-prequalification-agent.md): Build your agent.
