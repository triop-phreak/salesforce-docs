---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 580764fa6b8191f45da32c9446e12a24a93df8f497893a91d26cebc2577cc81e
title: Add a Tactic to a Claim
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_payments_payment_tactics_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_payments_payment_tactics_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d38a9f253a0c09ebd6bfc3c06787a969f04a0730b24d728f8c1d61dde4b3da2a
description: To create a claim tactic record, add a tactic to a claim.
products:
  - Consumer Goods
release: "264"
---
# Add a Tactic to a Claim

To create a claim tactic record, add a tactic to a claim.

### Required Editions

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47241e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47241e66 ">To create a claim tactic:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47241e66 ">CGCloud KAM</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Claims**.
2. Select a claim.
3. Click **Link Tactics**.
4. Use component filters to find the tactics that you want to link.
    
    You can configure the filters on the page. For more information, see [Customize Your Lists](https://help.salesforce.com/s/articleView?id=ind.tpm_customize_your_lists.htm&release=264.0.0&type=5 "Use custom metadata types to customize columns, filters, and the logic to retrieve the data for lists.").
5. To select tactics, enter a tactic payout value.
    
    For negative claims, a minus sign is added to the entered payout value. If Enable Payment Overwrite is selected for the sales organization, you can link up to 15 tactics to a claim.
6. Click **Link Tactics**.
    
    If Enable Payment Overwrite is selected for the sales organization, the system recalculates the claim tactic and writes back the results. These tables are read for the claim’s calculation promotion KPIs and the values are shown in the promotion P&L.