---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 361399834ebe52f3ef6022891c89f9c834911d9d5d679d43eb44ad4e4547e29e
title: Prepare Your Org for Agentforce for Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_prepare_org_inventory_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_prepare_org_inventory_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75dbcac6de2a6f2e7a2ca08447e8195d2bb6aac218edd878bd1214141a2baeab
description: Before you get started with Agentforce for Inventory Management, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org for Agentforce for Inventory Management

Before you get started with Agentforce for Inventory Management, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.</td></tr></tbody></table>

Make sure your org is provisioned with these add-on licenses.

- Manufacturing Cloud for Service AddOn
- InventorySearchAndTransferAddOn: Required to enable ProductInventorySearchableField (for manufacturing use cases)
- CriteriaBasedSearchFilterAddOn
- Universal Credit Metering
- EinsteinForManufacturingAddOn
- Data Pipelines Add On
- AutomotiveFoundationAddOn: Required to enable VehicleSearchableField (for automotive use cases)

Make sure these features are enabled.

- Criteria-Based Search and Filter
- Manufacturing Generative AI
- Manufacturing Agents
- Inventory Search and Transfer

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US).

- Enable **Criteria-Based Search and Filter (CBSF)** in your Salesforce org.
    - From Setup, find and select **Criteria-Based Search and Filter** .
    - Turn on **Criteria-Based Search and Filter**.
- Assign the Criteria-Based Search and Filter (CBSF) user permission to relevant profiles or permission sets.
- Create and activate [search configurations for the searchable objects](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_criteria.htm&type=5&language=en_US). Set up searchable fields for ProductInventorySearchableField (Manufacturing) or VehicleSearchableField (Auto). For more information, see [Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter.htm&type=5&language=en_US).
- Ensure that the Product Inventory Searchable Field (PSF) flat entity is populated. The Inventory Agent reads all search and summary results exclusively from this flat entity, not directly from Product Inventory.
- Load data into all entities referenced by the Product Inventory Searchable Field (PSF). This includes Product, Inventory Location, Product Inventory, and any related entities used in data flattening.
- [Create replenishment policies](https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_create_policy.htm&type=5&language=en_US) for the required products and locations. These minimum and maximum values are needed for the Inventory Management Agent to calculate stock status and generate accurate inventory summaries. Inventory summaries rely on stock status (shortage, excess, optimal), which is calculated using these policy min/max values. Without Replenishment Policies, the agent may return empty or inaccurate summaries.
- Run the Data Processing Engine (DPE) after enabling CBSF, loading data, and creating Replenishment Policies. The PSF flat entity must be refreshed for the Agent to return accurate results.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note

- Ensure that the product name, inventory location name, and stock status are configured as search fields in the CBSF search configuration.
- Users must have read access to inventory data objects to retrieve results using the agent.
- All search and summary actions use the Product Inventory Searchable Field (PSF) flat entity. To ensure correct results, verify that the fields mapped in PSF contain up-to-date inventory, location, and stock status values.
- Use the Data Processing Engine to regularly load and update inventory data