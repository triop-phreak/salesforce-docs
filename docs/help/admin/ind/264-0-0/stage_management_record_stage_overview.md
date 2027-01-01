---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1b23ea73b3b9c5986096e297180cbeb74846c5875b428f1b85980ed910e1e1a
title: View Record Stage Progress with Stage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_record_stage_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_record_stage_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5ff4dfe8be432bc0e5d7f32e8c59d78299be6ed7269690233cd46089b1cd02b
description: Add the Record Stage Overview Lightning Component to your record page or Experience Cloud Site to make it available to your external users. The component gives your users a comprehensive view of the business process stages and the tasks to be performed. Control who can view steps in the Record Stage Overview component by using permission sets and standard sharing rules.
products:
  - Manufacturing
release: "264"
---
# View Record Stage Progress with Stage Management

Add the Record Stage Overview Lightning Component to your record page or Experience Cloud Site to make it available to your external users. The component gives your users a comprehensive view of the business process stages and the tasks to be performed. Control who can view steps in the Record Stage Overview component by using permission sets and standard sharing rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1372e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1372e66 ">To add the Record Stage Overview lightning component to the record
              page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1372e66 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1372e66 ">To view the Record Stage Overview component on the record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1372e66 ">Stage Management User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1372e66 ">To control who can view steps or tasks in Record Stage Overview
              component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1372e66 ">Record Stage Overview Standard Access</td>

          </tr>
        </tbody>
      </table>

Gain granular control over user visibility within the Record Stage Overview component, so users see only the steps and tasks relevant to their role. View steps that are automatically sorted by the most recent stage transition. Maintain a clear audit trail of every stage transition that shows details about the previous stage and the date of change.

1. From the object management settings for the reference object, go to Lightning Record Pages.
2. Select the record page. For example, Application Form.
3. Click **Edit**.
4. On the Components tab, locate the Record Stage Overview component and drag it onto the record page canvas.
5. Save your changes, and then activate the page, if necessary.
    
    The Record Stage Overview component shows an overview of the stages and the steps to be performed at each stage of the business process.

Your users can expand and collapse steps for a more focused view. Get at-a-glance status overviews with color-coding to indicate the status of each step.

- **[Run Tasks On Demand in Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_run_on_demand_tasks.htm&release=264.0.0&type=5)**  
    Select eligible tasks for a record’s current stage, log a reason and comments, and run the tasks immediately. Use this path when a planned stage transition doesn’t cover a regulatory deadline, customer request, or error correction.
- **[Run Steps from a Future Stage in Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_run_step_from_future_stage.htm&release=264.0.0&type=5)**  
    Run a step from a future stage before the record reaches that stage, so your team keeps work moving and shortens cycle times. To run steps in the record’s current stage, use on-demand tasks instead.