---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc521bdb6af1d0328707929787ed075ca3b0e5d3f968740f16ce0007a3914429
title: Configure Context Service for Deep Clone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_deep_clone_configure_context_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_configure_context_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07f8ec0263276311dbd10745aa0a6ac750de42ecabe5f6ee5bc8489f35f27c25
description: Deep Clone uses Context Service to retrieve and map data between Sales Agreements and its child entities during the cloning process. It includes an Out-Of-The-Box (OOTB) context definition and mapping.
products:
  - Manufacturing
release: "264"
---
# Configure Context Service for Deep Clone

Deep Clone uses Context Service to retrieve and map data between Sales Agreements and its child entities during the cloning process. It includes an Out-Of-The-Box (OOTB) context definition and mapping.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To support custom fields and additional related entities, Salesforce admins must extend the context definition and configure the necessary mappings.

- Extend Context Definition: In Context Service, extend the existing Out-Of-The-Box (OOTB) context definition by adding new nodes or fields to support custom fields or related entities. Then, map the newly added fields and nodes between the source and target Sales Agreements to ensure the deep clone accurately copies the required data. See [Extend Context Definition](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_extend_context_service.htm&release=264.0.0&type=5 "Extend the Out-Of-The-Box (OOTB) context to create a custom context definition with additional attributes, without modifying existing ones. Similarly, you can extend the mapping to include additional mappings, without changing the existing ones.").
- Add Custom Fields: Use Object Manager in Salesforce to [add any custom fields to the Sales Agreement object](https://help.salesforce.com/s/articleView?id=ind.sa_admin_custommetriccreate_task.htm&type=5&language=en_US) or its related child objects (e.g., Product, Schedule, Attribute), depending on your requirements. Before adding custom objects ensure to extend context definition and create mapping for those nodes.

- **[Extend Context Definition](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_extend_context_service.htm&release=264.0.0&type=5)**  
    Extend the Out-Of-The-Box (OOTB) context to create a custom context definition with additional attributes, without modifying existing ones. Similarly, you can extend the mapping to include additional mappings, without changing the existing ones.
- **[Create Procedure Plan](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_deep_clone_create_procedure_plan.htm&release=264.0.0&type=5)**  
    Use the procedure plan definition to determine the correct context definition and mapping required for the deep clone.