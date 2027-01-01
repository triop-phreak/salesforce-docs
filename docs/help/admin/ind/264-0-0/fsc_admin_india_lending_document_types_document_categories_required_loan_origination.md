---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7c0c1d6cc3e4c0b781bb7593bbc7521dbe0cb8d2ff090f67c1f25c0c26a4613
title: Document Types and Document Categories Required for Loan Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_document_types_document_categories_required_loan_origination.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_document_types_document_categories_required_loan_origination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dff62a551746b9128ea59f192101cb4fdd0676c934ba762687094602285b8f3
description: During the loan origination process, you must collect various documents from your loan applicants. It’s essential to categorize and organize these documents to ensure a smooth workflow.
products:
  - Financial Services
release: "264"
---
# Document Types and Document Categories Required for Loan Origination

During the loan origination process, you must collect various documents from your loan applicants. It’s essential to categorize and organize these documents to ensure a smooth workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To support the loan origination process, create these document typed and document categories.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note We suggest using the values recommended in this table to ensure a smooth experience with the Digital Lending—India sample application.

    
| Document Category | Document Type | Required | Stored As Document Checklist Item Against | Used In |
| --- | --- | --- | --- | --- |
| Proof of Identity | PAN Card, Driving License, Passport, Redacted Aadhaar | Yes | Party Profile | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Proof of Address | Redacted Aadhaar, Driving License, Utility Bills, Passport | Yes | Party Profile | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Photograph | Photograph | Yes | Party Profile | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Proof of Employment | Certificate of Employment, Salary Slips, Income Statements | Optional | Applicant | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Proof of Income | Bank Statements, Salary Slips, ITR V, Form 16 | Optional | Applicant | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Tax Proof | Form 16, ITR-V | Yes | Applicant | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Loan Product Related Documents | Property Tax Certificate, Registration Certificate | Yes | Applicant | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Application Form Product Related Document | PropertyCert | Yes | ApplicationForm | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Application Form Product Related Document | RC\_Certificate | Yes | ApplicationForm | Digital Lending–India:ApplicationFormOnboarding,Digital Lending–India:AdditionalApplicantOnboarding(Discovery Framework Omniscripts) |
| Application Form Product Related Document | Post-dated Cheques | Yes | Applicant | DigitalLendingIndia\_PreDisbursementOps OmniScript when the user selects Cheque as the EMI Payment Mode. |
| — | Signature | Yes | Applicant | DigitalLendingIndia: ApplicationFormOnboarding OS and DigitalLendingIndia: AdditionalApplicantsOnboarding OS |