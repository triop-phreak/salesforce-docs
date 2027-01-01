---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd07005d38193355702f8ffc5f12f50bea27f5b65f0927e4c402f566f2863581
title: Dynamic Revenue Orchestrator for Business Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_orchestrate_a_business_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_orchestrate_a_business_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dc598455e586f45133a4877efe786e816c2ae9e597d20397a25ef41c1223e82
description: Use Dynamic Revenue Orchestrator (DRO) to design and orchestrate any object regardless of whether is is based on a sales transaction. Review the differences between sales transaction-based and non-sales transaction-based business process orchestration setup.
products:
  - Revenue Cloud
release: "264"
---
# Dynamic Revenue Orchestrator for Business Processes

Use Dynamic Revenue Orchestrator (DRO) to design and orchestrate any object regardless of whether is is based on a sales transaction. Review the differences between sales transaction-based and non-sales transaction-based business process orchestration setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

  
| Feature | Sales Transaction Business Process | Non-Sales Transaction Business Process |
| --- | --- | --- |
| Sample use cases | Quote to Order, Order to Cash, Incidents, Cases, Service Requests | Dunning Process, Obligations Management, Compliance Verification |
| Primary goal | Streamline the standard sales-to-service lifecycle | Streamline the pre and post-sale workflows |
| Object origin | Derived from the Product2 object | Independent of Product2 object. For example, Collection Plan or Obligations. |
| Context definition | Extends Sales Transaction context definition | Defines a custom context definition or extends a standard context definition, such as Billing, with the required mapping. |
| Orchestration type | Predefined Sales Transaction usage type | Predefined Generic Orchestration Type |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Dynamic Revenue Orchestrator supports multiple rule libraries based on the plan usage type. The system identifies the correct library using specific API naming conventions: DRORuleLibrary for the default fulfillment plan usage type, and DRORuleLibrary\[UsageTypeName\] for others. If your existing default rule library uses an API name other than DRORuleLibrary, create a new library with the API name DRORuleLibrary and migrate your rules to it. Failure to do so prevents you from creating, editing, or executing rules.

- **[Orchestrate Sales Transaction Business Processes](https://help.salesforce.com/s/articleView?id=ind.dro_orchestrate_sales_transaction_business_processes.htm&release=264.0.0&type=5)**  
    Set up a workflow to orchestrate business processes such as Quote to Order, Order to Cash, Incidents, Cases, Service Requests, and custom objects. First, extend the Sales Transaction context definition. Then, clone and save the required mapping, update the mapping to link the Sales Transaction node attributes to your business object's fields, create a procedure plan definition and associate it with the new context definition, and then configure the new context definition for the Sales Transaction Context Definition. Finally, submit the business process for orchestration.
- **[Orchestrate Non-Sales Transaction Business Processes](https://help.salesforce.com/s/articleView?id=ind.dro_orchestrate_non_sales_transaction_business_processes.htm&release=264.0.0&type=5)**  
    Dynamic Revenue Orchestrator (DRO) orchestrates objects even if they aren't based on sales transactions. For example, you can orchestrate the dunning processes by using DRO to trigger personalized workflows based on customer segments. DRO can orchestrate obligations to track and fulfill post-sale milestones like delivery or service level agreements.