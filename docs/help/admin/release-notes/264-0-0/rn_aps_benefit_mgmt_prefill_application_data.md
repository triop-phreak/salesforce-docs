---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7ff7ef06353374f64c457d562d1caa89661eb66df7e10d6adc29236eaa7b79d
title: Accelerate Benefit Application Intake with Automatic AI-based Data Prefilling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aps_benefit_mgmt_prefill_application_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aps_benefit_mgmt_prefill_application_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c286daeed4e38f7da448424e609e740d1fb34a7e9984f41bcd24581e2ea4a346
description: Automatically load known information and preliminary application details into benefit forms to reduce repetitive data entry. Constituents can upload official documents directly into forms to speed up completion. Agentforce Public Sector extracts and verifies essential demographic details from multiple files to prefill fields, cut manual typing, reduce entry errors, and save time.
products:
  - Cross Cloud
release: "264"
---
# Accelerate Benefit Application Intake with Automatic AI-based Data Prefilling

Automatically load known information and preliminary application details into benefit forms to reduce repetitive data entry. Constituents can upload official documents directly into forms to speed up completion. Agentforce Public Sector extracts and verifies essential demographic details from multiple files to prefill fields, cut manual typing, reduce entry errors, and save time.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector is enabled.

**Why:** Benefit applications can be overwhelming because they ask for extensive personal, household, and financial information. Agentforce Public Sector simplifies the process by pulling saved data from existing profiles, accounts, and contacts. This prefilled data removes the need to re-enter the same information. New applicants can quickly use their saved details on initial forms, and returning applicants can continue where they left off.

**How:** Configure the default Integration Procedures in your benefit application Omniscript flow to map the saved applicant record fields to form elements.