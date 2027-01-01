---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c978061f3bc39d29040e1fbf625ad9005b97d76a5d6aeb9a08c41f7ff0e4270f
title: Fine-Tune a Workforce Scheduling Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_policies_tuning.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_policies_tuning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ead448f260be755817d3bd95594f9c6859a1bc94620f7ef0cf61be268852f460
description: In scheduling policies, you set weights to service objectives. These weights represent the importance of each objective when the engine generates an optimal schedule. You can fine-tune the weights through an iterative tuning process to set weight values in your scheduling policy that closely align with your business KPIs.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Fine-Tune a Workforce Scheduling Policy

In scheduling policies, you set weights to service objectives. These weights represent the importance of each objective when the engine generates an optimal schedule. You can fine-tune the weights through an iterative tuning process to set weight values in your scheduling policy that closely align with your business KPIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20500e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20500e67 ">To create, edit, or clone scheduling policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20500e67 ">Workforce Scheduling Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20500e67 ">To run global optimization to test a policy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20500e67 ">Workforce Scheduling Dispatcher</td>

          </tr>
        </tbody>
      </table>

Tune a scheduling policy against production-like data so you know a change improves the schedule before you apply it broadly. These steps are a starting point. They outline a general framework for fine-tuning your scheduling policy weights through an iterative process: simulate, collect data, analyze, and refine. You can modify and expand these steps to meet your specific requirements.

## Prepare a Sandbox

1. Collect production-like data in a sandbox to use for simulation testing. Preferably perform a refresh from production into a full sandbox.
2. Confirm Workforce Scheduling is enabled and the policy you want to tune is present.

## Establish a Baseline

Run the current policy first so you have something to compare against.

1. Select two or three service territories to perform simulation testing on. Preferably choose diverse territories so you can test on a dataset that is representative of all your Salesforce data.
2. Select a future date range start time to perform testing, depending on how long you expect testing to take. It’s better to select a date range in the future so the passing of the current time doesn’t affect the optimization window. For example, if today is January 1, 2026, and you expect the tuning exercise to take 3 days, select a date range for optimization to start no later than January 5, 2026. This way the current date doesn’t overlap with your optimization date range and interfere with results.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)
    
    Note For a more realistic test dataset, update the dates within the dataset based on the amount of test data available for the selected date range.
3. The optimization horizon date range must match what you intend to configure in production. For example, if you are testing the global optimization that has a horizon of 3 days, the optimization horizon for the testing is January 5, 2026 to January 7, 2026.
4. Create a copy of the scheduling policy that you’re testing for fine-tuning and rename it to show that it’s the baseline scheduling policy. For example, ABC\_Baseline.
5. Unschedule all the appointments in the testing data domain so that you start the tests, even the baseline, from a clear Gantt for accurate comparisons.
6. Run global optimization with the current policy.
7. Record the metrics: runtime, appointments scheduled, resource utilization, average travel time per appointment, overtime utilization, and any other KPI that matters to your business. Look at the routes and take screenshots of the Gantt. If possible, save the schedule by exporting the service appointment schedule times and Assigned Resource records for analysis.
8. Repeat the runs using various scheduling policies until you achieve the optimal results for your business.

## Test the Tuned Policy

1. Copy the scheduling policy and rename it to show the test number and what you are planning to change in this policy.
2. Change one variable at a time. Adjust one objective’s weight, add one work rule, or swap one objective. We recommend you change only one variable at a time, and test how it affects the results. Otherwise, it can be difficult to determine which change impacted the results. Keep in mind that weights are relative to the other objectives in the same policy — a higher weight tells the scheduling engine to prioritize that objective more. What matters is the ratio, not the number.
3. Run global optimization with the copy on the same territories and date range.
4. Compare the KPIs to your baseline. Look for improvement in the metric you targeted without regression in the others.
5. Iterate. Repeat the change-and-measure loop until the KPIs stabilize.

## Roll Out to Production

1. Apply the tuned policy to one production service territory first. Choose a territory whose behavior you understand well.
2. Monitor the KPIs for two or three days of scheduling activity.
3. Compare production results to the sandbox baseline and to that territory’s prior performance.
4. Extend the policy to remaining territories after the first territory looks healthy.

Small weight changes often produce visible schedule shifts because service objectives interact. Expect a few iterations before schedule quality stabilizes. Save each run’s output before you start the next iteration so you can trace which change moved which KPI. If a change makes things worse, revert to the prior version of the policy and try a smaller change. Large weight swings can overcorrect and hide a smaller adjustment that would have worked better.

When you’re happy with the results, you can use your newly tuned scheduling policy in your production environment. We recommend you test the new policy with a few service territories first and get feedback from users before you roll it out to all service territories.

#### See Also

- [Create and Manage Scheduling Policies in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage.htm&release=264.0.0&type=5 "Scheduling policies combine work rules and service objectives to control which resources and time slots Workforce Scheduling assigns to each appointment. Work rules decide who’s eligible, and service objectives decide who’s the best fit. During scheduling and optimization, the engine applies these criteria against factors like resource skills, travel time, and urgency to make sure the right person is assigned to the right job efficiently.")
- [Guidelines for Creating a Workforce Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.wfs_policies_guidelines.htm&release=264.0.0&type=5 "A well-designed scheduling policy delivers appointments to the right resources. Use these guidelines when you create a new field scheduling policy or before you copy a default policy for tuning.")