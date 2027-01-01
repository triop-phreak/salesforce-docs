---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5235b84a8ea913ac5116d3bf29cc9d2709646468528353894c364acc8b9838f2
title: Run Tasks On Demand in Stage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_run_on_demand_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_run_on_demand_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc7065dca9143b24ead04544a70caf2984b876fc385c0b3e4b199b7237b28405
description: Select eligible tasks for a record’s current stage, log a reason and comments, and run the tasks immediately. Use this path when a planned stage transition doesn’t cover a regulatory deadline, customer request, or error correction.
products:
  - Manufacturing
release: "264"
---
# Run Tasks On Demand in Stage Management

Select eligible tasks for a record’s current stage, log a reason and comments, and run the tasks immediately. Use this path when a planned stage transition doesn’t cover a regulatory deadline, customer request, or error correction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Financial Services Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1910e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1910e66 ">To run on-demand tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1910e66 ">Stage Management On-Demand Step User</td>

          </tr>
        </tbody>
      </table>

A Salesforce admin must mark at least one ßstep definition as eligible for on-demand execution and define the reasons that users can choose from. See [Add an On-Demand Step Definition](https://help.salesforce.com/s/articleView?id=ind.stage_management_add_on_demand_step.htm&release=264.0.0&type=5 "Mark a step definition as eligible for on-demand execution so users can run the associated task outside the planned stage transition. Define the name, step type, and the criteria that determine when the step is available.").

While most business processes are planned, run a task immediately to handle scenarios that fall outside the planned process. With on-demand task execution in Stage Management, select one or more eligible tasks for the record’s current stage, log a reason and comments, and run the tasks.

1. Open the record that’s in the stage where the on-demand tasks are eligible.
    
    The record page must include the Record Stage Overview component. See [View Record Stage Progress with Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_record_stage_overview.htm&release=264.0.0&type=5 "Add the Record Stage Overview Lightning Component to your record page or Experience Cloud Site to make it available to your external users. The component gives your users a comprehensive view of the business process stages and the tasks to be performed. Control who can view steps in the Record Stage Overview component by using permission sets and standard sharing rules.").
2. In the Record Stage Overview component, select one or more eligible tasks.
3. Select a reason, such as **Regulatory Requirement**, **Customer Request**, or **Error Correction**.
4. Enter comments that explain why you’re running the tasks now, if needed.
5. Click **Run**.
    
    The selected tasks run immediately for the record’s current stage. The reason and comments are logged with the execution.