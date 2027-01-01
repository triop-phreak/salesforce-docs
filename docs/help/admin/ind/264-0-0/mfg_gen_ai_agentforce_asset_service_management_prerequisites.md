---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b39161abc9fab3215f0f922486ed4a2ee73fa10056e95359629dbd504d722e3e
title: Prepare Your Org for Agentforce for Asset Service Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_asset_service_management_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_management_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e9c048faee2b00dfe5058d77891423218ab7f3225fccbf9f5d61cd70ae9d1bc
description: Before you get started with Agentforce Asset Service Management, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org for Agentforce for Asset Service Management

Before you get started with Agentforce Asset Service Management, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

Make sure your org is provisioned with these add-on licenses.

- ManufacturingCloud
- ManufacturingCloudForService
- ManufacturingFoundationAddOn
- IndustriesFieldServiceAddOn
- IndustriesServiceExcellenceAddOn
- LightningSchedulerAddOn
- AssetSchedulingAddon
- EntitlementsAddon
- EinsteinForManufacturingAddOn
- AgentforceEmployeeAgentAddOn
- Universal Credit Metering

Make sure these features are enabled.

- [Service Console for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US)
- [Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US)
- [Quotes](https://help.salesforce.com/s/articleView?id=ind.configure_transaction_management_settings.htm&type=5&language=en_US)
- Manufacturing Generative AI
- Manufacturing Agents
- Sales Agreements
- Asset Service Lifecycle Management
- [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&language=en_US&type=5).

- [Enable data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US&type=5) and [Ingest external Manufacturing data into Data 360](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_ingest_data.htm&type=5&language=en_US)
- Configure and enable the Asset object and related data such as Work Type, Product Required, Asset Warranty, Work Order, Quote, and Price Book. Quote and Work Order records are generated dynamically by the agent during runtime based on user interactions.
- Include telemetry and service data on asset records for accurate estimation and summarization.
- Ensure that product records associated with warranties and service work have the Product Family set to Parts, Labor, or Visit. If the Product Family contains any other value, coverages don't display. For accurate coverage calculations, the `Product` on the `ProductWarrantyTerm` record must match the `Product` on `ProductRequired` object by both product name and product record ID.

- **[Data Mapping Requirements](https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_asset_service_management_data_mapping_requirement.htm&release=264.0.0&type=5)**  
    For the Agentforce subagents to accurately calculate coverages, summarize telemetry, and generate quotes, your data records must follow specific structural rules.