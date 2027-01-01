---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a067458768b7609becdf457ee99206ff836d920c9fc03ed02c2d00c2815d8c6c
title: Pre-populate Application Forms with Data Cloud Document AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pss_document_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pss_document_ai.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dfc0b63c4b800c3f9f27a9cbbec3fbaee3a7a705d320e4b4baf3d837dc5b7ec
description: Reduce manual data entry for job applicants by automatically extracting information from uploaded resumes and pre-populating application forms. Data Cloud Document AI uses large language models (LLMs) to capture structured data from unstructured documents such as resumes, pay stubs, tax returns, and lab reports, helping applicants complete forms faster and with fewer errors.
products:
  - Cross Cloud
release: "262"
---
# Pre-populate Application Forms with Data Cloud Document AI

Reduce manual data entry for job applicants by automatically extracting information from uploaded resumes and pre-populating application forms. Data Cloud Document AI uses large language models (LLMs) to capture structured data from unstructured documents such as resumes, pay stubs, tax returns, and lab reports, helping applicants complete forms faster and with fewer errors.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector, formerly Public Sector Solutions, is active. Requires the OmniStudio for Public Sector add-on and a Data 360 license with Data Cloud Document AI enabled.

**Why:** Previously, constituents had to manually type information from their documents into application forms, which was time-consuming and error-prone. With Data Cloud Document AI, applicants upload a document and the system automatically extracts key details and pre-populates the relevant application fields. For benefit applications, this includes income data from pay stubs, W-2 forms, and tax returns. For job applications, this includes candidate information from resumes such as name, contact details, education, employment history, and skills. This reduces applicant effort, speeds up form submission, and improves data accuracy.

**How:** In Setup, enable Einstein Generative AI in Data 360 and configure a Document AI schema for resumes using the document schema builder. Use Integration Procedures and Data Mappers to orchestrate the extraction and transformation of document data, and map the extracted fields to your OmniScript application form variables. Configure the document upload component in your recruitment application OmniScript to trigger document processing and pre-populate form fields after upload.