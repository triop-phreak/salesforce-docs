---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec97afb12fd59ddba44e96cae5842f3abcb24d68b88b1cd4ab6bef2cbc789437
title: Transfer a Promotion with Tactic and Tactic Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_transfer_promotion_with_tactic_and_tacticproducts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_transfer_promotion_with_tactic_and_tacticproducts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e43ff42555977ca2d34c8d361a84b5bb5c5f72dd1d6a4b2d6782c9324b8bb92
description: If tactic products exist for a transferable tactic and have a planning key mapping, then the tactic products get automatically transferred with the tactic during the promotion transfer.
products:
  - Consumer Goods
release: "264"
---
# Transfer a Promotion with Tactic and Tactic Products

If tactic products exist for a transferable tactic and have a planning key mapping, then the tactic products get automatically transferred with the tactic during the promotion transfer.

### Required Editions

Make sure that

- The anchor customer of the Trade Promotion Management (TPM) promotion and the target customer in Retail Execution (RE) have the same transfer record identifier and are unique within a sales organization. You can update the transfer record identifier in the Customer Extensions object.
- The source TPM promotion that you’re transferring has at least one tactic (marked as included) and tactic products associated.
- The target RE promotion has an associated tactic template and the RE products belong to the sales organization of the RE promotion.
- The TPM product KAM Valid Thru date is equal to or later than the promotion commit date (or today's date, if the commit date is null).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34049e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34049e57 ">To transfer a promotion:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34049e57 ">CGCloud Business Admin</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Promotion Templates**.
2. Select a TPM promotion template, and then click **Edit**.
3. In the Promotion Transfer section, select Is Transfer Relevant.
    
    The TPM promotions associated with the promotion template are transferable only when the Is Transfer Relevant field is marked as Yes.
4. Enter the transfer lead time and transfer follow-up time.
    
     The TPM promotion’s Date From must be within the duration (in days from the current date) defined in the Transfer Lead Time and Date Thru must be within the duration (in days from the current date) defined in Transfer Follow Up Time.
5. Select a transfer sales org.
    
    You can select the same sales organization or a different sales organization. After you save the changes, the Transfer Sales Org field is non-editable.
6. Select the target promotion template.
    
    The target promotion template is the RE promotion template and must be a part of the transfer sales org.
7. Select the transfer relevant phases.
    
    Only the TPM promotions in the selected phases are transferable.
8. Save your changes.
9. In the Related List Quick Links section on the Promotion Template page, select **Tactic Templates**.
10. Select the tactic template of the tactic that you want to transfer from the list of tactics.
11. In the Promotion Transfer section, select the target tactic template.
    
     The target tactic template is the RE tactic template and must be a part of the Transfer Sales Org selected in the promotion template.
12. Save your changes.
13. On the Promotion Template page, in the Related List Quick Links section, select **Tactic Templates**.
14. Click **View** for the tactic that you want to transfer.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)
    
    Important You can mark only one tactic per promotion as transferable and only the tactics marked as included in the promotion are transferable.
15. On the Promotion Template Tactic Template page, select Is transfer Relevant.
16. Save your changes.
17. From the App Launcher, find and select **Products**.
18. Find and select the TPM tactic product and add the Planning Key.
19. Save your changes.
20. From the App Launcher, find and select **Products**.
21. Find and select the RE product, and add the same Planning Key.
22. Save your changes.
23. Similarly, transfer multiple products within a tactic with different planning keys mapped for each product.
24. From the App Launcher, find and select **Advanced Promotions**.
25. Select the source TPM promotion, and then click **Edit**.
26. Make the relevant changes, and then save your changes.