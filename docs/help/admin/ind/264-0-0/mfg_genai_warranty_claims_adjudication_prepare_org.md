---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa7a347af646c8c947180312277b54ccfb389eea728e184dfebbc7c2cdfdb9b
title: Prepare Your Org for Warranty Claims Adjudication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_adjudication_prepare_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_adjudication_prepare_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a44ea4f5204b5582fc8e6a0b764b089761e43a7e95748e58a5922a98ffca0992
description: Before you get started with Agentforce for Warranty Claims Adjudication, configure your org with the required licenses, prepare your data records, and set up required features to use this agent.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org for Warranty Claims Adjudication

Before you get started with Agentforce for Warranty Claims Adjudication, configure your org with the required licenses, prepare your data records, and set up required features to use this agent.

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
              Manufacturing Edition.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Assign Licenses

Make sure your org is provisioned with these add-on licenses.

- Manufacturing Cloud for ServiceAddon
- EinsteinForManufacturingAddOn
- WarrantyLifecycleMgmtAddOn
- UniversalCreditMetering
- AgentforceEmployeeAgentAddOn

## Enable Features

Make sure these features are enabled.

- Manufacturing Generative AI
- Manufacturing Agents
- Warranty Lifecycle Management

## Set Up Data and Records

Create and configure the required data records used by the agent. The agent uses account, asset, warranty term, asset warranty, claim, claim item, claim coverage, and claim coverage payment detail records.

1. Create account records for the customers whose claims adjudicators review.
2. Set up [asset](https://help.salesforce.com/s/articleView?id=service.assets_create.htm&language=en_US&type=5) records for those customers.
3. Set up [warranty term](https://help.salesforce.com/s/articleView?id=ind.mfg_service_manage_product_warranties.htm&language=en_US&type=5) records. The agent uses warranty terms to check expiry.
4. Set up [asset warranty](https://help.salesforce.com/s/articleView?id=ind.associate_warranty_term_asset_task.htm&language=en_US&type=5) records to associate warranty terms and assets.
5. Set up [Claim](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claims.htm&language=en_US&type=5), [Claim Item](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_items.htm&language=en_US&type=5), [Claim Coverage](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_coverages.htm&language=en_US&type=5), and [Claim Coverage Payment Detail](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_coverage_payment_details.htm&language=en_US&type=5) records.
6. Assign claims to different users so that you have an adjudication queue, and create claim history records as you process those assignments.
7. Set up Warranty Lifecycle Management in Manufacturing Cloud. See [Manage Warranties and Claims in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_parent.htm&language=en_US&type=5).

## Configure Claim Statuses for Ranking

Adjudicators can use the agent to prioritize active workload by ranking open claims by value, age, and complexity. To ensure accurate ranking, configure status mappings so the system can distinguish open claims from closed ones.

1. From Setup, in the Quick Find box, enter **Claim Status**.
2. Review your Claim Status picklist values.
3. Map all completed, finalized, or non-active status values (such as Approved, Rejected, Paid, or Closed) to the Closed category.
4. Save your changes.

The agent treats any claim status not mapped to Closed as an active, open claim eligible for ranking.