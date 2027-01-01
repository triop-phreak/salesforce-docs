---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 750d34d7f7ee95aba60e91f857aef94cae1c34a9c0be53b87cb27693bbb09479
title: Contract Management in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_pnm_contractmgmt_healthcloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_pnm_contractmgmt_healthcloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b276d906c1d6bbbc3cfdc8f5328b9d9fb942ef16e105c44faaaf860baa966a84
description: Health Cloud's comprehensive contract management solution provides payers, providers, and provider groups with a single, integrated system for recording contract information. The ability to find the information they need and manage fee schedules all in one place makes your contracting specialists' jobs easier and ensures faster access to patient care.
products:
  - Health
release: "264"
---
# Contract Management in Health Cloud

Health Cloud's comprehensive contract management solution provides payers, providers, and provider groups with a single, integrated system for recording contract information. The ability to find the information they need and manage fee schedules all in one place makes your contracting specialists' jobs easier and ensures faster access to patient care.

Provider Network Management includes limited access to Salesforce Contracts in the Health Cloud Provider Network Management Add-On license. With Salesforce Contracts, your users can use features such as Contract Approval Workflow, Contract Version Management, E-Signature Integration, and so on to efficiently manage the end-to-end lifecycle of contracts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Health Cloud customers can only access the Contract Management part of Salesforce Contracts by default. To use Clause Management, Obligation Management, Microsoft Word 365 Editor, and other Salesforce Contracts features, you have to purchase Salesforce Contracts.

Ensure that you create the contract for the provider network using the Contract page and have it ready before defining the payment terms. To simplify the process, you can associate the contract with the right network participation record directly on the Contract record page. Then, your contract applies to all providers or provider groups who are part of the network participation.

Health Cloud contract management consists of the Contract Payment Agreement parent object, its child objects, and the Contract Payment Agreement Terms Lightning component, which help to support these seven industry-standard payment types:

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

Note These objects are accessible only within the context of the Contract Payment Agreement parent object and not from the App Launcher. Your users can’t create standalone records for them.

If your organization’s contract specifications require a different payment type, you can configure custom payment types. See [Configure Custom Payment Agreement Types](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_configure_customcpa.htm&release=264.0.0&type=5 "Give your contracting specialists additional flexibility by providing other payment types. You can configure custom payment types that meet your organization’s business needs and contract specifications.").

#### See Also

- [_Salesforce Help:_ Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_Salesforce_Contracts_Overview.htm&language=en_US)