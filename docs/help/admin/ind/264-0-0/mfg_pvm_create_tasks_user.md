---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48f5c24192a93ae77b8fa6ce8915b2b2e9cbb88ba2af38827016efb31f4169eb
title: Create Tasks for Distributor Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_pvm_create_tasks_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_pvm_create_tasks_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d4cc32fb729937fe821fa3989fd0d92daf965b265bfc4f1c9f8c70a6fec9980
description: Define tasks that a field rep can perform during a visit to a distributor or a partner by creating generic visit task records. For example, a rep can upsell additional products, negotiate sales agreement renewals, discuss discounts, rebates, and more. Sales managers can define their own tasks and associate their own assessment indicators with the tasks that help capture key business and performance metrics.
products:
  - Manufacturing
release: "264"
---
# Create Tasks for Distributor Visits

Define tasks that a field rep can perform during a visit to a distributor or a partner by creating generic visit task records. For example, a rep can upsell additional products, negotiate sales agreement renewals, discuss discounts, rebates, and more. Sales managers can define their own tasks and associate their own assessment indicators with the tasks that help capture key business and performance metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71209e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71209e66 ">To create generic visit tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71209e66 ">
              <ul>
                <li>Partner Visit Management permission set</li>

                <li>Create access on Generic Visit Task</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Sales managers must create a generic visit task as a definition. A generic visit task that's a definition can be added to action plan templates. The runtime equivalent of that task is automatically created when the field rep starts the task during a visit, and the task is automatically associated with the visit.

1. From the App Launcher, find and select **Generic Visit Tasks**, and then click **New**.
2. Enter a name and description for the task.
3. Select the Status as **Is Defined** to mark the task as a definition.
4. Select the checkbox **Required** to mark the task as mandatory.
5. Select the start and end date and time.
6. Enter a numeric value for Sequence.
7. Save your changes.
    
    ![A generic visit task.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/pvm_generic_visit_tasks.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note If you use the Generic Visit Tasks related list on a Visit record to create a generic visit task, you can't use the Is Defined status for the new generic visit task. A generic visit task that's associated with a visit is a runtime task and not a definition. Also, after you create the generic visit task associated with the visit, the Visit field is auto-populated.