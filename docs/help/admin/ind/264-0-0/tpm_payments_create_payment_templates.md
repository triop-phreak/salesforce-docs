---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71109a44cc072b03d35383c563e0bf0a172b8bca4f1e3bbf573b9c425d5fb3a1
title: Create a Claim Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_create_payment_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_create_payment_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59354e554352c7ae925d8c296474dfece64f2d3e1bac498569fa57b61b0845b0
description: Claim templates are the blueprints to create claims.
products:
  - Consumer Goods
release: "264"
---
# Create a Claim Template

Claim templates are the blueprints to create claims.

### Required Editions

Make sure to create KPI definitions with Claim Tactic as the object scope and at least one KPI set with Claim as the usage. Then, assign these KPI definitions to the KPI set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64509e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64509e69 ">To create a claim template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64509e69 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claim Templates**.
2. Click **New**.
3. Enter a name and description for the template.
4. Select the sales organization that the claim template belongs to.
5. Enter a unique alphanumeric character, as the short code.
    
    The combination of a sales organization and a short code must be unique. Third-party systems later use this short code during integration.
6. Select a claim type.
7. Select **Active**.
8. To determine the order in which claim templates appear when you create claims, enter a sort value.
9. If the claim requires the associated funds to be approved, select **Requires Funds**.
10. To determine whether the claim is manual or interfaced, select a claim adjustment process type.
    
    See [Claim Adjustment](https://help.salesforce.com/s/articleView?id=ind.tpm_payments_adjust_claims.htm&release=264.0.0&type=5 "To revert a claim already processed by a third-party system, you can adjust a claim. For example, if a duplicate claim record exists, the claim is adjusted as Claim Reversal to make sure that the financial numbers are accurate.").
11. To filter tactics by dates on the Link Tactics page, define the offset values.
12. To show KPIs for tactic products on the Claim Tactic page, select the KPI set that you created with Payment as the usage.
13. To filter KPI definitions in the RBF Hierarchy Grid, select a KPI subset.
    
    If you select a subset, KPIs from the KPI set appear in the RBF Hierarchy grid. If you don’t select a KPI subset, no subset filter is applied.
14. If Enable Payment Overwrite is enabled for the sales organization, define the product level at which the KPI values of a claim tactic are saved. Select a product level that's added to all the promotion templates linked to the claim.
15. In Tactic Payout KPI Definition, select the KPI that determines how tactic payouts are distributed for tactic products.
    
    This KPI must be included in the selected KPI set. If Enable Payment Overwrite is selected for the sales organization, make sure that the rounding precision for the KPI definition is 2 or less. Correct rounding precision makes sure that the promotions linked to the claim template can be opened without any errors.
16. To enable reporting and auditing, select the KPIs that are written back to the claim tactic product records at the defined claim tactic product level.
    
    These KPIs must be included in the selected KPI set.
17. Save your changes.