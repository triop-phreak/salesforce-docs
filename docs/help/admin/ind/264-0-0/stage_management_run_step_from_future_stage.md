---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd692480d600587d00f6c137ff5076e6df8efd8290e03d9f8313514a96df2a30
title: Run Steps from a Future Stage in Stage Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_run_step_from_future_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_run_step_from_future_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b36d28b15abf4905adba37d68a5273deb20c93e7be4d1c9cd2c4b731d5b679cd
description: Run a step from a future stage before the record reaches that stage, so your team keeps work moving and shortens cycle times. To run steps in the record’s current stage, use on-demand tasks instead.
products:
  - Manufacturing
release: "264"
---
# Run Steps from a Future Stage in Stage Management

Run a step from a future stage before the record reaches that stage, so your team keeps work moving and shortens cycle times. To run steps in the record’s current stage, use on-demand tasks instead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1676e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1676e66 ">To run a step from a future stage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1676e66 ">Stage Management Run Now Step User</td>

          </tr>
        </tbody>
      </table>

- Create a stage definition with the stages, transitions, and steps for your process. See [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&release=264.0.0&type=5 "With Stage Management, you can simplify the implementation of complex business processes with greater visibility and control. Define stage transition criteria, and create a transition plan for each stage of the business process workflow. Use a declarative approach to control parent object stage transitions based on child object criteria, effectively modeling dependent business processes. Your users can have a comprehensive view of the record stage progress by using the Record Stage Overview Lightning web component.").
- Add the Record Stage Overview Lightning web component to the object’s record page. See [View Record Stage Progress with Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_record_stage_overview.htm&release=264.0.0&type=5 "Add the Record Stage Overview Lightning Component to your record page or Experience Cloud Site to make it available to your external users. The component gives your users a comprehensive view of the business process stages and the tasks to be performed. Control who can view steps in the Record Stage Overview component by using permission sets and standard sharing rules.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/images/icon_important.png)

Important Run Now is available only for top-level steps in future stages. Before you use it, review [Considerations for Working with Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_considerations.htm&release=264.0.0&type=5 "Stage Management has limits on conditions and transition plans, along with other limitations to consider when you set up stages and steps.").

Pull a step forward from a later stage when work shouldn’t wait for the record to get there. For example, while a loan application is Initiated, a loan processor starts a document check that’s defined in the Document Validation stage. Run Now is for steps in future stages. To run tasks in the record’s current stage, see [Run Tasks On Demand in Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_run_on_demand_tasks.htm&release=264.0.0&type=5 "Select eligible tasks for a record’s current stage, log a reason and comments, and run the tasks immediately. Use this path when a planned stage transition doesn’t cover a regulatory deadline, customer request, or error correction.").

Before you run a step, keep these points in mind.

- Run Now doesn’t prevent the step from running automatically when the record reaches its stage. To stop the step from running again, add a condition to the step in the stage definition. For example, add a condition that runs the step only when a field has a specific value. When a step’s condition isn’t met, the step is skipped, not failed.
- Running a step also runs the steps that depend on it.

1. Open a record that has an active stage definition.
2. In the Record Stage Overview component, find the future stage that contains the step.
3. Click the action menu for the step, and then click **Run Now**.
4. Review the warning, and then confirm that you want to run the step.
    
    The step runs immediately, and the record stays in its current stage.

#### See Also

- [Considerations for Working with Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_considerations.htm&release=264.0.0&type=5 "Stage Management has limits on conditions and transition plans, along with other limitations to consider when you set up stages and steps.")