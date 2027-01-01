---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22df70610aa35d93b7e2b90332ccd3da6fd2b62eea4d69cd353ec7b0b745c2c4
title: Prepare Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_warranty_claims_adj_setup_prep_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_warranty_claims_adj_setup_prep_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 580ed30d0cd6b65568fd633834f7603998bf6f37843c41a03b72fa9d4f250d6e
description: Provision the required licenses, turn on warranty and generative AI settings, and create sample claims that adjudicators can work through.
products:
  - Automotive
release: "264"
---
# Prepare Your Org

Provision the required licenses, turn on warranty and generative AI settings, and create sample claims that adjudicators can work through.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

Make sure your org is provisioned with these licenses.

- AutomotiveFoundationAddOn
- EinsteinForAutomotiveAddOn
- WarrantyLifecycleMgmtAddOn
- UniversalCreditMetering
- AgentforceEmployeeAgentAddOn

Make sure these features are enabled.

- Setup> Feature Settings> Automotive Settings> Automotive
- Setup> Feature Settings> Automotive Generative AI
- Setup> Feature Settings> Automotive Generative AI> Automotive Agents
- Setup> Feature Settings> Manufacturing> Warranty Lifecycle Management

1. Create account records for the customers whose claims adjudicators review.
2. Set up asset records for those customers.
3. Set up warranty term records. The agent uses warranty terms to check expiry.
4. Set up asset warranty records to associate warranty terms and assets.
5. Set up Claim, Claim Item, Claim Coverage, and Claim Coverage Payment Detail records.
6. Assign claims to different users so that you have an adjudication queue, and create claim history records as you process those assignments.
7. Set up Warranty Lifecycle Management in Automotive Cloud.
    
    See [Manage Warranties and Claims in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_warranty_claims_parent.htm&type=5&language=en_US).