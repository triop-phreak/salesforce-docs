---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f2c29db50cce47d44e902c6e6fd5394bfe40a6d5bfc4d4215bac4a9dfd57fd0
title: Create Tasks Related to Your Patients or Members and Their Care
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f0238368db8ef449761f5534e040c29a0af41fdb3892551fbf48bc2561c38ea
description: Creating tasks for your patients or members, or their caregivers, is an easy way to track and manage activities related to a care plan.
products:
  - Health
release: "264"
---
# Create Tasks Related to Your Patients or Members and Their Care

Creating tasks for your patients or members, or their caregivers, is an easy way to track and manage activities related to a care plan.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237177e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237177e69 ">To create tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237177e69 ">Health Standard</td>

          </tr>
        </tbody>
      </table>

Tasks created from the patient or member list or from the care team aren’t related to problems or goals, so you don’t see those fields. These tasks appear in the list of unrelated tasks or in the All Tasks list of an individual's primary care plan. Tasks created from within the care plan can be related to a problem and goal or can be unrelated to a problem or goal.

1. Create a task from one of the following places in the console.
    - From the Patient List, select one or more names, click the **Action** menu, and select **Create Task**.
    - On the Care Plan page, select either the **Create** menu at the top of the care plan or the **Create Task** button within a care plan goal.
    - From the care team, click a member’s picture and select **Create Task**. Care team members must be members of the site to be assigned a task.
2. Enter a subject and description for the task.
    
    Make sure to add a clear task name and a useful description.
3. Select the priority of the task.
    
    Tasks in the list appear in order of their priority.
4. When you create a task from within the care plan, select the problem and the goal that this task is related to.
    
    The goals that appear in the picklist are related to the problem you select.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Tasks created from the list or from the care team aren’t related to care plan problems or goals. They appear in the list of unrelated tasks or in the All Tasks list.
5. Select the sort order for the task.
    
    If there are several tasks with the same priority, they are sorted within that priority group based on this number.
6. In the Task Owner field, select the name of the person who is responsible for this task. The person can either oversee or perform the task. This field shows names of people who are either internal users or site members.
    
    Generally, when you create a task, the assignment defaults to your username, but you can select someone else. When you create a task for a care team member, the task is assigned to the selected member.
7. If you assign the task to an external member of the care team, select the name of the person to complete the task.
8. Choose the type of task you’re creating.
9. Select the status of the task.
10. Select a due date from the calendar.
11. Click **Save**.