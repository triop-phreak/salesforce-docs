---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba616e0e926b57d3f7a56152453338d475fa375aebcf621dd74bfcf930768d5b
title: UEL FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_generic_uel_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_generic_uel_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de1d7dcb8265e9a25618af8b434728ac95cb5ba0b67d5d7980e55151dcdae523
description: Review common questions about the Unified Employee License (UEL), including its purpose, supported capabilities, prerequisites, troubleshooting, and how it works with HR Service.
products:
  - Service Cloud
release: "264"
---
# UEL FAQs

Review common questions about the Unified Employee License (UEL), including its purpose, supported capabilities, prerequisites, troubleshooting, and how it works with HR Service.

- **Why are the Employee user settings not visible in my org?**
    
    To view the Employee user settings in your org, [enable the Reports To Field on Person account.](https://help.salesforce.com/s/articleView?id=service.es_configure_the_reports_to_field_on_person_account.htm&language=en_US)
- **Why is the People tab missing or not visible in my App Launcher?**
    
    The People tab relies on Salesforce Chatter functionality. Ensure that Chatter is enabled in your organization's settings for the tab to appear.
- **Do UEL users need a KnowledgeUser add-on to read Knowledge articles?**
    
    No, UEL users can read Knowledge articles without a KnowledgeUser add-on license, provided they have the following two permissions enabled at their profile level: Allow View Knowledge, Knowledge: Read.
- **Are custom objects supported with the Unified Employee License (UEL)?**
    
    No. The Unified Employee License doesn't include access to custom objects. To give employees access to custom objects, assign them a Lightning Platform Starter or Lightning Platform Plus license.