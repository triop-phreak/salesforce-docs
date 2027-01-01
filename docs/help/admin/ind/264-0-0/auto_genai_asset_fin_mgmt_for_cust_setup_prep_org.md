---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f55498c1656b36ca67a4c23f20c2e840f019b90b44c3362e59e0b78da297dc8
title: Prepare Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_asset_fin_mgmt_for_cust_setup_prep_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_asset_fin_mgmt_for_cust_setup_prep_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf6fae48d65cdbac7f8ff150da8461b60b73dffdd066f264cd2f65bb9b75b6a2
description: Before you get started with Asset Finance Management for Customers, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Automotive
release: "264"
---
# Prepare Your Org

Before you get started with Asset Finance Management for Customers, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

Make sure your org is provisioned with these licenses.

- AutomotiveFoundationAddOn
- AutomotiveFoundationForExprcCloudAddOn
- EinsteinForAutomotiveAddOn
- IndustriesServiceExcellenceAddOn
- VehicleAndAssetFinFndtnExprcAddOn
- OmnistudioDesignerAddOn
- BREDesignerAddOn
- OmnistudioRuntimeAddOn
- UnifiedCatalogAddOn
- UniversalCreditMetering
- AgentforceServiceAgentAddOn

Make sure these features are enabled.

- Setup> Feature Settings> Automotive Settings> Automotive
- Setup> Feature Settings> Automotive Generative AI
- Setup> Feature Settings> Automotive Generative AI> Automotive Agents
- Setup> Feature Settings> Automotive Generative AI> Automotive Service Agents
- Setup> Feature Settings> Manufacturing> Vehicle and Asset Finance
- Setup> Feature Settings> Omnistudio Settings> Omnistudio Metadata

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US).

1. [Enable person accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).
2. Set up [Financial Account](https://help.salesforce.com/s/articleView?id=ind.auto_financial_accounts.htm&type=5&language=en_US) records.
3. Set up [Financial Account Party](https://help.salesforce.com/s/articleView?id=ind.auto_financial_account_parties.htm&type=5&language=en_US) records linked to the corresponding person account and financial account records.
    
    Make sure to set the Financial Account Party record’s role field as Owner.