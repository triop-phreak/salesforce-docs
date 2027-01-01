---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2faedd5cefd21d156005a62dd988ae317483eda0dd9adb24370e29b3237666fb
title: Set Context for a Visit Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_define_task_context_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_define_task_context_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d67dbfb423175cd8381cafc8c407a55ce3bae4a52d21f7049165de0689ad0636
description: A task performed during a visit can have a specific context such as a distributor’s account, a specific order, a product, or even a sales agreement. Sales mangers can associate specific assessment indicators with a task to make it more meaningful. The context of a task makes the job specific for the field rep.
products:
  - Manufacturing
release: "264"
---
# Set Context for a Visit Task

A task performed during a visit can have a specific context such as a distributor’s account, a specific order, a product, or even a sales agreement. Sales mangers can associate specific assessment indicators with a task to make it more meaningful. The context of a task makes the job specific for the field rep.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46480e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46480e66 ">To create generic visit task contexts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46480e66 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Generic Visit Task Context</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

A task can be associated with multiple context records. For example, a field rep is assigned a task to follow up on a sales agreement with a distributor. You can associate this task with a sales agreement record, the distributor’s account record, and the product records that are part of the agreement.

1. From the App Launcher, find and select **Generic Visit Task Context**, and then click **New**.
2. Enter a name and description for the task.
3. Click the down arrow under Context, and select an object, then select the required record.
4. To mark the task as a definition, for Status, select **Is Defined**.
5. To mark the task as mandatory, select **Required**.
6. Select the start and end date and time.
7. Save your changes.
    
    ![A generic visit task context](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_generic_visit_task_context.png)

You can view the list of Generic Visit Task Context records associated with a task on the Generic Visit Task Context Relations related list of a task.