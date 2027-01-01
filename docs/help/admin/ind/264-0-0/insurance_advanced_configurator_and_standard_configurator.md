---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3929eae67635f8eb5365de8316f673d1153387fead73892785d777c4ac8980ea
title: Standard Configurator and Advanced Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_advanced_configurator_and_standard_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_advanced_configurator_and_standard_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05b01cadac9d8fd86e4a4f650ac624646ce9c8c739e777843539d0c475d5f16b
description: Product Configurator provides the Business Rules Engine and the Constraint Rules Engine. To use simple product configuration rules, use Standard Configurator. To use large and complex product configuration rules, use Advanced Configurator.
products:
  - Insurance
release: "264"
---
# Standard Configurator and Advanced Configurator

Product Configurator provides the Business Rules Engine and the Constraint Rules Engine. To use simple product configuration rules, use Standard Configurator. To use large and complex product configuration rules, use Advanced Configurator.

If you enable both the rules engines, you can specify which rules engine to use by default, and you can also enable sales reps to choose which rules engine to use for each transaction.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note While Advanced Configurator and Standard Configurator can be enabled in the org at the same time, it's not recommended to change the Transaction Processing Type after quote creation. Switching between transaction types mapped to different rule engines may result in inconsistenties during rule execution.