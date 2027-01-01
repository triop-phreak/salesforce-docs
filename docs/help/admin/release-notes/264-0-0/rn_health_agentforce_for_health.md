---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b46691dc4d4ea07a117284369911b2e4646e3100a21d9d51be68c990983c0ab0
title: Agentforce for Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_agentforce_for_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_agentforce_for_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23de854aae7d4e96fc2a2b1d5497586f80d9cf02f4a3ca5c018eaeed43248d53
description: Resolve provider claim inquiries faster with a subagent that answers natural-language questions. Deflect routine payer calls to a voice agent that verifies callers, handles common questions, and logs cases. Give reps a unified AI-generated summary of member, claim, and clinical details so they engage with context in seconds.
products:
  - Cross Cloud
release: "264"
---
# Agentforce for Health

Resolve provider claim inquiries faster with a subagent that answers natural-language questions. Deflect routine payer calls to a voice agent that verifies callers, handles common questions, and logs cases. Give reps a unified AI-generated summary of member, claim, and clinical details so they engage with context in seconds.

- **[Summarize Provider Claims on Demand in Payer Contact Center](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_pcc_provider_claim_summaries.htm&release=264.0.0&type=5)**  
    Resolve provider claim inquiries faster with the enhanced Claims Service Assistance subagent. Reps can now ask the payer contact center agent about provider claims by using natural language. The subagent retrieves and summarizes claims by the provider's National Provider Identifier (NPI), claim ID, or service date range. Reps can quickly access details such as payment status, amounts, and processing errors via a formatted summary card, helping them focus on callers instead of searching for records.
- **[Start Every Interaction with an AI-Generated Summary](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_pcc_gen_ai_summaries.htm&release=264.0.0&type=5)**  
    Help your reps quickly understand who they're speaking with and why they're calling. New AI-generated summaries pull data in parallel from Agentforce Health objects and Data 360 to create a unified view of member plan details, claims, clinical information, and provider data. Every conversation starts with full context, so reps spend their time helping, not hunting through tabs and systems.
- **[Automate Payer Contact Center Call Deflection, Wrap-Up, and Case Creation](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_agentforce_cc_voice_assistant_agent.htm&release=264.0.0&type=5)**  
    Deflect low-risk payer calls to a voice agent that works around the clock. It verifies callers, resolves common questions about claim status, denials, prior authorization, and eligibility so your reps can focus on more complex issues. Every call ends with a consistent case record, giving you complete, reliable data for reporting and follow-ups.
- **[Give Members Self-Service Answers to Drug Coverage Questions](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_agentforce_health_engagement_ss_drug_coverage.htm&release=264.0.0&type=5)**  
    Reduce contact center volume and expand self-service by configuring Agentforce for Formulary Data Queries. Provide members verified answers to common questions regarding drug coverage, cost tiers, authorization requirements, quantity limits, and lower-cost alternatives. Powered by PDex FHIR-aligned, CMS-compliant APIs, the Drug Coverage Inquiry subagent queries plan-scoped formulary data without requiring member authentication or session keys.
- **[Process Document Extractions Directly from Amazon S3 Folders](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_doc_ai_s3_support.htm&release=264.0.0&type=5)**  
    Accelerate document processing and expand storage flexibility by adding Amazon S3 as a supported file source in Document AI for Health. When creating a Document Extraction Request, select files directly from an S3 folder in addition to standard content files. Document AI for Health scans the designated folder, retrieves the eligible files, and completes the extraction seamlessly, without requiring manual file transfers to Salesforce.
- **[Identify the Correct Template for Document Extraction](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_doc_ai_auto_identify.htm&release=264.0.0&type=5)**  
    Reduce processing overhead and simplify document extraction with template auto-identification. Save time and improve template selection accuracy as the system selects the best match from multiple similar templates. For batch files, the system uses folder timestamps to associate each file with the correct template when multiple active templates share a source folder. It processes each file only once and creates a single Document Extraction Record (DER), which prevents duplicate requests and reduces extraction costs. If no template matches, the system creates a DER in an unidentified state so users can review the document, assign the correct template, and retry extraction without losing track of the file.
- **[Cut Token Use and Load Times with Leaner Prompt Templates for Generative AI Summaries](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_gen_ai_summaries_prompt_templates.htm&release=264.0.0&type=5)**  
    Generate AI account summaries in Health Cloud faster and more efficiently by using updated, token-optimized prompt templates. Previously, the LLM generation step accounted for most of the wait when summaries loaded or refreshed. By using the updated templates, your users spend less time waiting on a summary and more time helping patients, members, and providers.
- **[Identify Active Extraction Templates with the Status Column in Document AI for Health](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_doc_ai_extraction_template_status.htm&release=264.0.0&type=5)**  
    Save time and avoid extraction delays by checking which extraction templates are ready to use. The Extraction Templates table in Document AI for Health includes a Status column that shows whether each template is active or inactive. Activate a template to make it available during extraction.
- **[Review Extracted Data Directly from the Extraction Record Page](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_doc_ai_review_extraction_view_button.htm&release=264.0.0&type=5)**  
    Help your case intake specialists verify extracted data quickly from the document extraction request record page. Use the View button to check the extracted values, correct or complete them, and add data manually. Previously, users could open View only from the action menu in the list view when the extraction status was Review Not Started, and that option remains available.
- **[Review Extracted Data Faster in Document AI](https://help.salesforce.com/s/articleView?id=release-notes.rn_health_doc_ai_review_extracted_data.htm&release=264.0.0&type=5)**  
    Focus on what needs your attention when reviewing extracted data, and help prevent duplicate records by matching extracted data to existing records. Scroll vertically through the list of extracted objects, or search for specific standard and custom objects to quickly locate the information you need. Use the Needs Review tab to focus on objects that require review. When you map extracted data, select a suggested record or search for an existing record in the Map to Record window.