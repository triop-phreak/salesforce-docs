---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 524868f2e46376f712187a3d75e08c8d326a72c617244ab6b778dbcc4c6584b1
title: Create Subaccounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_create_sub_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_sub_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca6caacd67ea9187745daf3cf401d30a89a24c54f7b89369e67a1db470a54b0d
description: Create a subaccount and allocate the percentage of an account's promotion volume it's responsible for, so you can track performance below the account level.
products:
  - Consumer Goods
release: "264"
---
# Create Subaccounts

Create a subaccount and allocate the percentage of an account's promotion volume it's responsible for, so you can track performance below the account level.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43343e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43343e66 ">To create a subaccount:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43343e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_tip.png)

Tip Promotions can’t be created for subaccounts, and KPIs are aggregated only for accounts.

For example, for the NTO Outfitters account, create two subaccounts: Minimarket and Hypermarket, and allocate 40% volume to Minimarket and 60% volume to Hypermarket.

When a promotion is run for NTO Outfitters, you can check whether the subaccounts achieved the promotion targets and if not, which subaccounts require attention.

1. From the App Launcher, find and select **Accounts**, and then select a record.
2. From the Sub-Accounts related list, click **New**.
3. Select a subaccount.
4. Select the dates that define the validity period of the association.
5. Enter the percentage of the volume that the subaccount is responsible for.
6. Save your changes.