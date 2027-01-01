---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef5f807b27a9e343fa6aa2ea40f0511229983a43e43c9a001359e6f44646991b
title: Extend and Map Sales Transactions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_extend_your_transactions_with_custom_field_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_extend_your_transactions_with_custom_field_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef1030410d99bb32304a0f8628d29377dd609d03c231ec0c6ebc4326199c101a
description: Extend or customize default features to meet business-specific requirements by creating and mapping custom fields in Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Extend and Map Sales Transactions in Revenue Cloud

Extend or customize default features to meet business-specific requirements by creating and mapping custom fields in Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

For example, if your business requires delivery or installation dates that aren’t available by default on sObjects, you can add these custom fields to your sales process objects. Mapping these fields in context definitions makes sure that they appear during transactions and that entered values persist after a refresh.

- **[Context Definition Mapping Constraints and Limits](https://help.salesforce.com/s/articleView?id=ind.qocal_context_definition_mapping_constraints_and_limits.htm&release=264.0.0&type=5)**  
    Review these platform constraints and mapping rules before extending a context definition or mapping custom fields. Violating these rules can cause silent data loss or runtime errors during the quoting, ordering, and renewal processes.
- **[Before you Begin](https://help.salesforce.com/s/articleView?id=ind.qocal_before_you_begin_extending_your_transactions.htm&release=264.0.0&type=5)**  
    Complete these requirements before configuring your extended transactions:
- **[Extend the Sales Transaction Context Definition](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_and_use_sales_transaction_context_definition.htm&release=264.0.0&type=5)**  
    Extend the standard definition to preserve necessary nodes and attributes for your custom requirements.
- **[Create Custom Fields and Add Custom Attributes](https://help.salesforce.com/s/articleView?id=ind.qocal_create_custom_fields.htm&release=264.0.0&type=5)**  
    After extending the definition, add the actual fields to Salesforce objects and the corresponding attributes to the context.
- **[Troubleshoot Blank Custom Fields and Context Definition Errors](https://help.salesforce.com/s/articleView?id=ind.qocal_troubleshoot_blank_custom_fields_and_context_definition_errors.htm&release=264.0.0&type=5)**  
    If custom fields remain blank across Revenue Cloud features or you encounter context definition runtime errors, match your scenario to the symptoms in this table to identify the cause and resolution.
- **[Link Context Definitions to Pricing Procedures](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_context_definitions.htm&release=264.0.0&type=5)**  
    Link your pricing procedure to your extended context definition to enable efficient data access.
- **[Example: Map an Installation Date Field](https://help.salesforce.com/s/articleView?id=ind.qocal_create_and_map_an_installation_date_field_in_revenue_lifecycle_management.htm&release=264.0.0&type=5)**  
    Follow these steps to track a custom InstallationDate\_\_c field across the sales lifecycle.