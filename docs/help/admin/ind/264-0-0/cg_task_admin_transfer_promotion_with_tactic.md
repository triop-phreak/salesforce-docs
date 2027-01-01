---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16b9721218f40d02e4523b0795849d22022355c55aa888800d77b674408dc1c6
title: Transfer a Promotion with a Tactic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_transfer_promotion_with_tactic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_transfer_promotion_with_tactic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d624565086e6ce9f167960a3bcdc19137ecbf479332af178ac731190c19d814a
description: Mark a TPM promotion template, its tactic template, and a tactic as transferrable, then edit the source promotion so a corresponding sellable promotion is created and kept in sync in RE.
products:
  - Consumer Goods
release: "264"
---
# Transfer a Promotion with a Tactic

Mark a TPM promotion template, its tactic template, and a tactic as transferrable, then edit the source promotion so a corresponding sellable promotion is created and kept in sync in RE.

### Required Editions

Make sure that the anchor customer of the TPM promotion and the target customer in RE have the same transfer record identifier and are unique within a sales org. You can update the transfer record identifier in the Customer Extensions object. The source TPM promotion that you’re transferring has at least one associated tactic (marked as included) and the target RE promotion has an associated tactic template.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116571e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116571e48 ">To transfer a promotion:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116571e48 ">CGCloud Business Admin</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important As RE supports one tactic for a sellable promotion, you can transfer only a single tactic per TPM promotion.

After you set up a TPM promotion template, its associated source tactic template, and the source tactic in the Trade Promotion Management promotion as transferrable, a sellable promotion record is created in RE and every change to the TPM promotion is reflected in the target RE promotion.

1. From the App Launcher, find and select **Promotion Templates**.
2. Select a TPM promotion template, and then click **Edit**.
3. In the Promotion Transfer section, select Is transfer Relevant.
    
    The TPM promotions associated with the promotion template are transferable only when the Is Transfer Relevant field is marked as Yes.
4. Enter the transfer lead time and transfer follow-up time.
    
    The TPM promotion’s Date From must be within the duration (in days from the current date) defined in the Transfer Lead Time and Date Thru must be within the duration (in days from the current date) defined in the Transfer Follow Up Time.
5. Select a transfer sales org.
    
    You can select the same sales org or a different sales org. After you save the changes, the Transfer Sales Org field is non-editable.
6. Select a target promotion template.
    
    The target promotion template is the RE promotion template and must be a part of the Transfer Sales Org.
7. Select the transfer relevant phases.
    
    Only the TPM promotions in the selected phases are transferable.
8. Save your changes.
9. In the Related List Quick Links section on the Promotion Template page, select **Tactic Templates**.
10. Select the tactic template of the tactic that you want to transfer from the list of tactics.
11. In the Promotion Transfer section, select the target tactic template.
    
    The target tactic template is the RE tactic template and must be a part of the Transfer Sales Org selected in the Promotion template.
12. Save your changes.
13. On the Promotion Template page, in the Related List Quick Links section, select **Tactic Templates**.
14. Click **View** for the tactic that you want to transfer.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)
    
    Important You can mark only one tactic per promotion as transferable and only the tactics marked as included in the promotion are transferable.
15. On the Promotion Template Tactic Template page, select Is transfer Relevant.
16. Save your changes.
17. From the App Launcher, find and select **Advanced Promotions**.
18. Select the source TPM promotion, and then click **Edit**.
19. Make the relevant changes, and then save your changes.