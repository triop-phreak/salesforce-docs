---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8baed0b35ff0d9e8259bd98c8a1b0b22ecf1e0761709389496f26f900a05436
title: Configure Promotion Lock Status (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_configure_promotion_lock_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_configure_promotion_lock_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21597c731d12f985e0b2206c7a886524a481c284c14333a6906b06d1ccb866f1
description: When you add the promotion lock status setting, your users can delete promotions in any phase. Customize the setting so that users can’t delete promotions in the phases that you specify.
products:
  - Consumer Goods
release: "264"
---
# Configure Promotion Lock Status (Enhanced Model)

When you add the promotion lock status setting, your users can delete promotions in any phase. Customize the setting so that users can’t delete promotions in the phases that you specify.

### Required Editions

Before you configure the RE\_Promotion\_Lock\_Status setting, add the promotion lock status by using Custom Settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Consumer Goods Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27142e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27142e73 ">To configure promotion lock status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27142e73 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**
2. Find System Setting and click **Manage** next to it.
3. Click **Edit** next to the RE\_Promotion\_Lock\_Status setting.
4. In Value, enter the promotion phases that you want to exclude from deletion.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note Users can’t delete the promotions in the phases that you specify here.
5. Click **Save**.

#### See Also

- [Add Promotion Lock Status](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_promotion_lock_status.htm&type=5&language=en_US)