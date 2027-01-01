---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8db6debebd34ee5c49cb9236350630b915ffd872bfa245fdbb4134bd4a19e18d
title: View Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_view_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_view_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a69b837b78bdb44f3f72183e1753389cf6ed6ad5e2326ee88615c3e2d70d024
description: Manually assign the custom Lightning Record Page for the Claim, Fund, or Multi-Fund Transaction object to an app, record type, and profile using Lightning App Builder, since this assignment isn't packaged.
products:
  - Consumer Goods
release: "264"
---
# View Claims

Manually assign the custom Lightning Record Page for the Claim, Fund, or Multi-Fund Transaction object to an app, record type, and profile using Lightning App Builder, since this assignment isn't packaged.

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

The Trade Promotion Management app contains custom Lightning Record Pages for the Claim, Fund, and Multi-Fund Transaction objects.

As the Lightning Record Page assignment to the app, record type, and profile aren't packageable, make sure that you manually perform the required steps by using Lightning App Builder.

1. From Setup, go to Object Manager, and then find and select **Claim**.
2. To see the Lightning Record Pages tab, on the Claim page, select **Lightning Record Pages**.
3. Select **Manual Payment**.
4. On the Manual\_Payment tab, click **Edit(View)**.
5. On Lightning App Builder, click **Activation**.
6. On the Payment Activation setup flow, select the **App, Record Type, and Profile** tab, and then click **Assign to Apps, Record Type, and Profiles**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note If you have an assignment, click **Add Assignment**.
7. On the Select Apps page, select an application, for example, Trade Promotion Management, and then click **Next**.
8. On the Select Form Factor page, click **Next**.
9. On the Select Record Types page, select **Manual Record Type**, and then click **Next**.
10. On the Selected Profiles page, select **CGCloud\_User\_Profile\_Standard**, and then click **Next**.
    
    You can select multiple user profiles.
11. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can repeat these steps for Interfaced and Parent record types to activate each of the corresponding Lightning Record Pages.