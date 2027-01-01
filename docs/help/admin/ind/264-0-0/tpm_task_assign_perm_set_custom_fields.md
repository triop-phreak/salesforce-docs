---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94a7549658781c8deecb7828d39d582580814eb094769f7cd203103946e8baac
title: Create and Assign the Custom Permission Set for Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_assign_perm_set_custom_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_assign_perm_set_custom_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d78b08c3030a8abf76767a0031034843d4bae0e77b4dc6aa69325f01ad42e46
description: Create a permission set that grants the Promotion Calculation Batch user access to custom fields used in your promotions, required when push promotions run entirely in CG Processing Services.
products:
  - Consumer Goods
release: "264"
---
# Create and Assign the Custom Permission Set for Custom Fields

Create a permission set that grants the Promotion Calculation Batch user access to custom fields used in your promotions, required when push promotions run entirely in CG Processing Services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36873e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36873e38 ">To create and assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36873e38 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

If you have enabled push promotions to run entirely in the CG Processing Services, the push process runs as the Promotion Calculation Batch user, and not the user who initiates the push.

An administrator must create and assign a permission set to this system user, granting access to any custom fields used in your promotions.

This task is required only if you have enabled push promotions to run in a dedicated process.

1. Identify the Custom Fields to Include
    
    First, find the custom fields that are synchronized during the push promotion process.
    
    1. From **Setup**, open **Object Manager**.
    2. Find and select the **Advanced Promotions** object.
    3. Click **Field Sets**.
    4. Click **Fields to Sync**.
    5. Note the names of all custom fields in the field set.
    6. Repeat this process for the **Tactic** object.
2. Create the Permission Set
    1. From **Setup**, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **New**.
    3. For the label, enter a descriptive name, such as Push Promotion Custom Fields.
    4. Click **Save**.
3. Grant Access to the Custom Fields
    1. In the permission set you just created, click **Object Settings**.
    2. Select the **Advanced Promotions** object, then click **Edit**.
    3. Find the custom fields you identified in step 1 and enable **Read Access** and **Edit Access** for each.
    4. Click **Save**.
    5. Repeat this process for the **Tactic** object.
4. Assign the Permission Set to the user who is configured to run the Promotion Calculation Batch service in Processing Services Pairing App.
    1. On the Permission Set page, click **Manage Assignments**, and then click **Add Assignments**.
    2. Select the Promotion Calculation Batch User. This user is configured in the CG Cloud Processing Services app.
    3. Click **Next**.
    4. Click **Assign**.