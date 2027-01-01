---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8377ed924d3ca2e11fb9658402ca0ea541fb220f48a4b40cea62f14b0081bc3f
title: Copy a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_copy_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_copy_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee4280f4267b00353f6d250998b9abfe0d65409dc9539476e3efe9f5d629d415
description: Copy a promotion and modify it per your business needs, or reuse a successful promotion.
products:
  - Consumer Goods
release: "264"
---
# Copy a Promotion

Copy a promotion and modify it per your business needs, or reuse a successful promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Consumer Goods Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18823e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18823e69 ">To copy a promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18823e69 ">
              <p>CGCloud KAM OR CGCloud Sales Support</p>
              <p>OR</p>
              <p>CGCloud Business Admin OR CGCloud Retail
                Business Admin</p>
              <p>OR</p>
              <p>CGCloud Supervisor</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Supervisor User AND CGCloud
                Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

Copy the promotion slogan, products, tactic, and tactic products from a promotion. The options (products and tactics) selected in the Copied Components section of the child promotion template are copied to the target promotion.

Copy promotions for the same customer or for a different customer under the same sales org. To create a copy for a different customer, change the customer in the Anchor Customer field.

1. From the App Launcher, select **Advanced Promotions**.
2. Select the promotion that you want to copy.
3. Click **Copy**.
4. Enter a slogan.
5. Select an in-store date.
6. Select the anchor customer.
7. Click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_tip.png)

Tip To create the promotion and modify its settings, click **Save & Edit**.

The new promotion is automatically assigned a unique name and is set to the planning phase.

#### See Also

- [_Salesforce Help_: Assign a Child Promotion Template to a Promotion Template](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assign_child_promotion_templates_promotion_templates.htm&type=5&language=en_US)