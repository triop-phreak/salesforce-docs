---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee48a16204cb995e8f942b112ce362727c2b35fdd51536c586ed81fc2393e2d4
title: Enable Push Promotions to Run Entirely in CG Processing Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_enable_push_promotions_dedicated.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_enable_push_promotions_dedicated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8968321e394ee9cc89981718522b6c9d48d1c9fdd47043a6aa8f053878ab3d0
description: You can isolate push promotions from other Apex batch processes by running them in a dedicated process in Consumer Goods Cloud Processing Services. You can schedule to push parent promotions with up to 10,000 child promotions at a time.
products:
  - Consumer Goods
release: "264"
---
# Enable Push Promotions to Run Entirely in CG Processing Services

You can isolate push promotions from other Apex batch processes by running them in a dedicated process in Consumer Goods Cloud Processing Services. You can schedule to push parent promotions with up to 10,000 child promotions at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Trade Promotion Management is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38732e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38732e66 ">To create a custom setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38732e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

To enable the dedicated process for all push promotions, modify a record within the custom settings in your org.

1. From **Setup**, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Find System Setting, and click **Manage** for the setting.
3. Click **New**.
4. For the setting name, enter PushPromotionExecutionMode.
5. For Value, enter OffPlatform.
6. Click **Save**.

- **[Create and Assign the Custom Permission Set for Custom Fields](https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_perm_set_custom_fields.htm&release=264.0.0&type=5)**  
    Create a permission set that grants the Promotion Calculation Batch user access to custom fields used in your promotions, required when push promotions run entirely in CG Processing Services.