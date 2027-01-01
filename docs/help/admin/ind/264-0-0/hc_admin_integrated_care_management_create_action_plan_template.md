---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69be717443496001712b8ce0570bd3a63ee3c86a6ba42bf44fd91c56c07f2bca
title: Create an Action Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_action_plan_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_action_plan_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3369ba109c831b830130b71eaaa45be38c57b6ea4ce8a8eac30f9f8470dff9ec
description: Action Plan Templates instantiate to action plans and their interventions when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as the name, priority, duration, and so on. This information is copied over to Action Plan, Action Plan Item, and Task records when they’re instantiated.
products:
  - Health
release: "264"
---
# Create an Action Plan Template

Action Plan Templates instantiate to action plans and their interventions when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as the name, priority, duration, and so on. This information is copied over to Action Plan, Action Plan Item, and Task records when they’re instantiated.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89008e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89008e66 ">To create an action plan template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89008e66 ">Create access for Action Plan Template and Action Plan Template Item</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89008e66 ">To create an intervention</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89008e66 ">Create access for Task</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Action Plan Templates**.
2. Enter a name and description for the action plan template.
    
    These values are copied over as the name and description of action plans instantiated from this template.
3. If you want users add more interventions to action plans created from this template, select **Let users add items to action plans** .
    
    Selecting this option helps care managers add interventions to an existing care plan and its action plan.
4. Select **Industries** as the action plan type. This differentiates this action plan template from templates based on assessment execution.
5. Select a target object based on the type of interventions you’re defining in the action plan.
    - For interventions for goals, select **Goal Assignment**.
    - For interventions for conditions, select **Health Condition**.
    - For interventions for social determinants of health, select **Care Barrier**.
    - For interventions for care plans, select **Care Plan**.
6. Click **Save**.
7. Now that you’ve created the base for an action plan template, add some interventions to it.
    1. Click **New Task**.
    2. Enter a subject.
        
        This value is the name of the intervention that is instantiated in the corresponding Task record.
    3. Set the priority to **High**, **Normal**, or **Low**.
    4. Enter the number of days by which the intervention must be complete.
        
        The due date for the intervention is calculated by adding this value to the date and time when the action plan is instantiated.
    5. If the intervention you’re defining is a mandatory action, select **Required**.
        
        If this intervention is a prerequisite for another intervention, then you must mark it as required.
    6. If the intervention you’re defining has prerequisite interventions, select them in the Prerequisites section.
    7. In the Task assignment section, select **Action Plan Creator**.
        
        Selecting this option ensures that all the interventions generated from this action plan are by default assigned to the care manager who created the action plan.
    8. If necessary, set an appropriate time in the Reminder section.
    9. Save your work.
8. After you add all the necessary interventions to the action plan template, click **Publish Template** and click **Publish**.

That’s it; your PGI library is now set up! Next, let’s create care plan templates.