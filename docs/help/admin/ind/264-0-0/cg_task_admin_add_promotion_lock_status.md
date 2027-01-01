---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e57017232988e57b31311364bc5cecd126485cc22c60c5aceaa6bad1ab06a732
title: Add Promotion Lock Status (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_promotion_lock_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_promotion_lock_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfe9f14d84888bde5b139027f75fa19fc065e2bee92d0ed2dab7be3c1355e0e8
description: Add the promotion lock status setting to enable your users to delete promotions in any phase.
products:
  - Consumer Goods
release: "264"
---
# Add Promotion Lock Status (Enhanced Model)

Add the promotion lock status setting to enable your users to delete promotions in any phase.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Consumer Goods Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28731e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28731e70 ">To add promotion lock status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28731e70 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Find System Setting and click **Manage** next to it.
3. On the System Setting page, click **New**.
4. Enter RE\_Promotion\_Lock\_Status as the name of the setting.
5. Click **Save**.
    
    The lock status setting is added with the Value field set to empty. Your users can now delete a promotion in any phase.