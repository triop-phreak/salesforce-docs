---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6c0835952b4cfe69cde1c69ac1e9b4161c131a7f6b22224cb870f26d7464c9e
title: Prepare Your Org for Agentforce for Warranty Claims Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_mgmt_setup_prep_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_mgmt_setup_prep_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f70d650a1ac8880eaec50acfa7aa55f561cfbb15126f0eb0802c806e6272aaa3
description: Before you get started with Agentforce Warranty Claims Assistance, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org for Agentforce for Warranty Claims Assistance

Before you get started with Agentforce Warranty Claims Assistance, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
                with the Agentforce for Manufacturing add-on or included in Agentforce 1
                Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing
                add-on to access the action.</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure your org is provisioned with these licenses.

- Manufacturing Cloud for ServiceAddon
- WarrantyLifecycleManagementAddon
- EinsteinForManufacturingAddOn
- UniversalCreditMetering
- AgentforceEmployeeAgentAddOn

Make sure these features are enabled.

- Manufacturing Generative AI
- Manufacturing Agents
- Warranty Lifecycle Management

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US).

1. Set up [asset](https://help.salesforce.com/s/articleView?id=service.assets_create.htm&type=5&language=en_US) records.
2. Set up [warranty term](https://help.salesforce.com/s/articleView?id=ind.mfg_service_manage_product_warranties.htm&type=5&language=en_US) records.
3. Set up [asset warranty](https://help.salesforce.com/s/articleView?id=ind.associate_warranty_term_asset_task.htm&type=5&language=en_US) records to associate the warranty terms and assets.
4. Set up [warranty term coverages](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_warranty_term_coverage.htm&type=5&language=en_US).
    
    Make sure to associate the non-serializable products to the warranty term coverages, if any. This defines which non-serializable products are included in or excluded from each warranty term.
5. Set up [Claim](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claims.htm&type=5&language=en_US), [Claim Item](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_items.htm&type=5&language=en_US), [Claim Coverage](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_coverages.htm&type=5&language=en_US), and [Claim Coverage Payment Detail](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_coverage_payment_details.htm&type=5&language=en_US) records.
6. Configure field-level security for the Participant Account field on the Claim Participant object.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Claim Participant, and then select **Claim Participant**.
    3. Select **Fields & Relationships**.
    4. Select **Participant Account**, and click **Set Field-Level Security**.
    5. Select **Visible** for the profiles.
    6. Save your changes.
7. Set up Warranty Management Lifecycle in Manufacturing Cloud.
    
    See [Manage Warranties and Claims in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_parent.htm&type=5&language=en_US).