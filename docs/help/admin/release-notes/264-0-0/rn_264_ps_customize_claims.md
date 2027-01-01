---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98a75685ab972cd20a876954ee608486fe89db0c694ba493123129c5a79fd27f
title: Customize Claims Submission Forms and AI-Based Invoice Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_264_ps_customize_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_264_ps_customize_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64217944f9c1f429b38aeab22cd73e72aef928127fb218c7b2ec8c43551043de
description: Government agencies can now adapt Claims submission forms in Experience Cloud to match their workflows—adding custom fields, simplifying provider intake, and automating invoice data extraction with Unstructured Document Processing.
products:
  - Cross Cloud
release: "264"
---
# Customize Claims Submission Forms and AI-Based Invoice Extraction

Government agencies can now adapt Claims submission forms in Experience Cloud to match their workflows—adding custom fields, simplifying provider intake, and automating invoice data extraction with Unstructured Document Processing.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions where Agentforce Public Sector is enabled.

**Why:** Agencies process provider claims with different data requirements, such as authorization numbers, cost centers, grant identifiers. Agencies need the flexibility to capture their specific data without custom development.

Agencies can now configure Claims submission forms to match their intake workflow and reduce manual data entry. When providers upload invoices, Unstructured Document Processing extracts structured claim data, such as line items, amounts, dates, and agency-specific identifiers. Providers see a simplified submission experience, and case workers receive structured, validated claim data ready for adjudication.

**How:** Invoice extraction uses Unstructured Document Processing to extract structured data from uploaded PDFs and images. When providers upload invoices, the system fills claim fields and extracts line items as structured data. You control which fields are extracted by configuring a JSON schema in Setup.

#### See Also

- [_Salesforce Help_: Claims Submission for Public Sector (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=ind.aps_claims_submission_overview.htm&language=en_US)