---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e997b13b65675ce64f63c1010dd06c7ded8e876ccc12936c95c1ddc68dfbb8a
title: View Multi-Fund Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_view_multi_fund_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_view_multi_fund_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 393120e176830977f87cda641a982af58d437e521f9dc3ecd52f69216d8e8177
description: Perform these steps to view multi-fund transactions.
products:
  - Consumer Goods
release: "264"
---
# View Multi-Fund Transactions

Perform these steps to view multi-fund transactions.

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
      </table>

1. From Setup, go to Object Manager, and then find and select **Multi-Fund Transaction**.
2. To see the Lightning Record Pages tab, on the Multi-Fund Transaction page, select **Lightning Record Pages**.
3. Select **Adjustment Fund Transaction Header Record Page**.
4. Click **Edit(View)**.
5. On the Lightning App Builder, click **Activation**.
6. On the Fund Activation setup flow, select the **App, Record Type, and Profile** tab, and then click **Assign to Apps, Record Type, and Profiles**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If you have an assignment, click **Add Assignment**.
7. On the Select Apps page, select an app, for example, Trade Promotion Management, and then click **Next**.
8. On the Select Form Factor page, click **Next**.
9. On the Select Record Types page, select the **Adjustment** record type, and then click **Next**.
10. On the Selected Profiles page, select **CGCloud\_User\_Profile\_Standard**, and then click **Next**.
    
    You can select multiple user profiles.
11. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can repeat these steps for Initial, Transfer, and Drawback record types to activate each of the corresponding Lightning Record Pages.