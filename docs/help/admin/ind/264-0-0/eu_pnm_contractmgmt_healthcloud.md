---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71f6f62c7b8adae911a3389abb03ffa60b88bcc14690e6bd4060e4c129f9d17f
title: Contract Management in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_contractmgmt_healthcloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_contractmgmt_healthcloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c5e50f39eb801f424c4060e04c52bc187c5b42a03332527663894202f059176
description: Health Cloud's comprehensive contract management solution provides payers, providers, and provider groups with a single, integrated system for recording contract information. The ability to find the information you need and manage fee schedules all in one place makes your job easier and ensures faster access to patient care.
products:
  - Health
release: "264"
---
# Contract Management in Health Cloud

Health Cloud's comprehensive contract management solution provides payers, providers, and provider groups with a single, integrated system for recording contract information. The ability to find the information you need and manage fee schedules all in one place makes your job easier and ensures faster access to patient care.

Health Cloud contract management comprises the Contract Payment Agreement parent object, its child objects, and the Contract Payment Agreement Terms lightning component, which help to support these seven industry-standard payment types:

| Payment Types | Health Cloud Object for this Payment Type |
| --- | --- |
| Fee-for-Service | Standard Care Fee Agreement |
| Category-Based Payment | Categorized Care Fee Agreement |
| Percentile-Based Payment | Percentile Care Fee Agreement |
| Shared Savings | Shared Saving Payment Agreement |
| Capitated Payment | Capitation Care Fee Agreement |
| Bundled Payment | Bundled Care Fee Agreement |
| Preventive Care | Preventive Care Agreement |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note These objects are accessible only within the context of the Contract Payment Agreement parent object and not from the App launcher. You can’t create any standalone records using them.

If your contract specifications require a different payment type, your admin can configure one for you.