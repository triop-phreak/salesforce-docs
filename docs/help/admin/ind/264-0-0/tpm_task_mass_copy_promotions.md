---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f60fc76683f73fd7b34daa54ae8c2f8c98ca6eef434b1f7aab09f292e6a9f376
title: Mass Copy Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_mass_copy_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_mass_copy_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48b823acfd848390553a039fd2d57bd508801e50695e75ae61d58be94b523c2b
description: Mass copy promotions to reduce the effort and time involved, minimize errors, and increase the efficiency and accuracy of the planning process.
products:
  - Consumer Goods
release: "264"
---
# Mass Copy Promotions

Mass copy promotions to reduce the effort and time involved, minimize errors, and increase the efficiency and accuracy of the planning process.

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

Before you begin mass copying promotions, ensure that:

- The user and promotion belong to the same sales org.
- The promotion’s customer has a valid promotion role for the entire duration.
- The user has the relevant edit and access rights.

1. From the App Launcher, find and select **Advanced Promotions**.
2. On the Advanced Promotions page, from the List View menu, select **All**.
3. Select the promotions that you want to copy.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can select a maximum of 300 promotions.
4. Click **Copy Promotions**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note The system doesn’t copy tactic funds during the mass copy process. However, if the Anchor type is selected as Customer and Enable Fund Card and Fund Auto-determination are selected as True, the system determines the relevant funds and products for the new tactic, the anchor customer of the promotion, and the time frame of the new tactic.

You can also mass copy promotions from the Trade Calendar view.