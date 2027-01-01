---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e83e20c782bca865b234549e1cea28004ba545ac4dce855f5bfd365c4661b7f
title: Prepare Your Org for Agentforce for Industries Sales Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_prerequisites_industries_sales_conceirge.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_prerequisites_industries_sales_conceirge.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a04ce6ed7660dddaaf01403f8599cb4148d5f0249685ccfc7558421fdc7b2b69
description: Before you get started with Agentforce Industries Sales Assistance, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org for Agentforce for Industries Sales Assistance

Before you get started with Agentforce Industries Sales Assistance, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.</td></tr></tbody></table>

- [Configure the Dealer Product Searchable Field](https://help.salesforce.com/s/articleView?id=ind.mfg_manage_dealers_for_manufacturing_products.htm&language=en_US&type=5) as the searchable object, to enable agents to find and recommend the right distributors.
- Create a [Criteria-Based Search and Filter (CBSF)](https://help.salesforce.com/s/articleView?id=ind.mfg_manage_dealers_for_manufacturing_products.htm&type=5&language=en_US) configuration using the Dealer Product Searchable Field as the base object.
- Populate Source Records: Ensure Seller Product records are created and the Service Territory records have valid address values (Street, City, Postal Code). The address is required for location based searches.
- Maintain Data Integrity: Mark Seller Products as Active to make them searchable.

Make sure your org is provisioned with these add-on licenses.

- InventorySearchAndTransferAddOn
- ManufacturingFoundationAddOn
- CriteriaBasedSearchFilterAddOn
- Universal Credit Metering
- EinsteinForManufacturingAddOn
- ManufacturingFoundationForExpCloudAddOn
- PartnerLeadManagement AddOn
- ProductCatalogManagementAddOn

Make sure these features are enabled.

- Appraisal Management
- Quotes
- Criteria-Based Search and Filter
- Partner Lead Management
- Manufacturing Generative AI
- Manufacturing Agents
- Inventory Search and Transfer

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US).