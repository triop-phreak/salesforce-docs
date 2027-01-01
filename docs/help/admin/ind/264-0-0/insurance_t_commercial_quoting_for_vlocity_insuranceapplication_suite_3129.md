---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 936fd66725c41a4c736c7be5e763de530a6064e3bc947c7400f456bdb872715d
title: Commercial Quoting for Insurance Application Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_commercial_quoting_for_vlocity_insuranceapplication_suite_3129.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_commercial_quoting_for_vlocity_insuranceapplication_suite_3129.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b62bc0b6eb5558faeed439f6b799a87a181627a7ec25ef556f27871c3a520d2c
description: All new commercial products and a business process in the Lex Console to create commercial quotes and rate them.
products:
  - Insurance
release: "264"
---
# Commercial Quoting for Insurance Application Suite

All new commercial products and a business process in the Lex Console to create commercial quotes and rate them.

**Where:** This feature is available in the Insurance Application Suite under Property and Casualty Application.

**Why:** Commercial products often have complex product structures incorporating multiple products and multi-level insured item hierarchies with pricing enabled at each level of the hierarchy. Use the Lex Console to run our guided flow that uses out-of-the-box LWCs to add products, rate, and reprice them to create your quotes.

**How:** This feature is auto-enabled in the reference org that [you can request](https://help.salesforce.com/s/articleView?id=ind.insurance_get_started_app_suite_orgs.htm&release=264.0.0&type=5 "Insurance business apps are pre-built solutions created with industry experts to help you modernize your business and focus more on your customers. These apps are delivered through reference orgs that include the Insurance managed package. To accelerate your digital transformation, these reference orgs also have sample configuration and seed data you can migrate into your production org. Industries Business App reference orgs are only available to current customers and partners.") for the Property & Casualty business app. We've added new commercial products for Essential Business, Commercial Auto, and General Liability.

Commercial quoting is based on an OmniStudio OmniScript that you can find under:

- Type/Subtype: InsCommercial/QuoteCreation
- OmniScript Name: Commercial Quote Creation