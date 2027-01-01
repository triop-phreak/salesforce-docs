---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 893f293fe8ca8fe5982f2539199b57c8fc5ff5ce29d154666ff836d9aaf8cb56
title: Change the Status of a Task
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/care_plan_task_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.care_plan_task_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5078a2c0753a41d5b55bc394e9006307e2b76f45e01af7781eee5057c4564ec
description: A care plan is built on top of a case record, so a few details are required to get your case created.
products:
  - Health
release: "264"
---
# Change the Status of a Task

A care plan is built on top of a case record, so a few details are required to get your case created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69152e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69152e69 ">To view cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69152e69 ">“Read” on cases</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69152e69 ">To update cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69152e69 ">“Edit” on cases</td>

          </tr>
        </tbody>
      </table>

- To close an open task, select the checkbox next to that task.
    
    The task is closed and appears with strikethrough formatting. You see closed tasks when you switch the filter from Open to either Closed or All.
- To change the status of a task from Closed to anything else, do this:
    1. Deselect the checkbox for that task.
    2. Select the status you want to set.
    3. Click **Save**.

#### See Also

- [Elements of a Care Plan](https://help.salesforce.com/s/articleView?id=ind.care_plan_overview.htm&release=264.0.0&type=5 "A care plan consists of three major components: The case details, the care team, and the set of problems, goals, and tasks for that care plan.")
- [Create a Care Plan](https://help.salesforce.com/s/articleView?id=ind.care_plan_creation.htm&release=264.0.0&type=5 "A care plan is built on top of a case record, so you need a few details to create a case. How you create a care plan changes based on whether you use Salesforce Classic or Lightning Experience.")
- [Improve Outcomes with the Care Team](https://help.salesforce.com/s/articleView?id=ind.care_team_intro.htm&release=264.0.0&type=5 "The care team is the hub of your patient or member’s private community. It represents everyone working to make sure the person succeeds with his or her care plan. You can assign ownership of health tasks to members of the care team, including other health professionals, patients or members, and their family. Exchange secure, private messages between yourself, the person under your care, and members of the team—and they can access those messages on any device.")
- [Close a Care Plan](https://help.salesforce.com/s/articleView?id=ind.care_plan_closing.htm&release=264.0.0&type=5 "When a care plan is complete or not needed, you can close it and see it on the Closed tab of the All Care Plans view.")
- [Use Flexible Care Plans for Different Use Cases](https://help.salesforce.com/s/articleView?id=ind.care_plan_viewpoints.htm&release=264.0.0&type=5 "Your users role in relation to the patient or member can influence how they want to view the care plan. When you enable Flexible Care Plans, you can organize your care plan interface to foreground problems, goals, or tasks.")
- [Manage Complex Patients with Concurrent Care Plans](https://help.salesforce.com/s/articleView?id=ind.multiple_care_plans.htm&release=264.0.0&type=5 "One size doesn’t fit all in the healthcare world. You can manage patients with one condition of limited duration or you can manage patients with several chronic medical issues. When concurrent care plans are enabled in your org, you can break a patient’s care into focused, manageable units.")