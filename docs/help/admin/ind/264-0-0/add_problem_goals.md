---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97deb1d41de661801532b180cec2698f8d0daa7693a58d798a1acd97a9cb962e
title: Add Problems, Goals, and Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_problem_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_problem_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d40cb3936d823a111e52d548328f062545d74c09e1da3d16dcb702884ef22704
description: Problems, goals, and tasks create the basic structure for your patient or member’s care plan.
products:
  - Health
release: "264"
---
# Add Problems, Goals, and Tasks

Problems, goals, and tasks create the basic structure for your patient or member’s care plan.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212551e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212551e66 ">To create tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212551e66 ">Health Standard</td>

          </tr>
        </tbody>
      </table>

1. Go to the All Care Plans tab.
2. Expand your care plan and go to the Tasks subtab.
3. From here, you can either add your problems, goals, and tasks separately, or apply a set of problems, goals, and tasks using a template. To apply problems, goals, and tasks separately, do this:
    
    1. To add problems, set the Group By view to **Problem**.
    2. Click the **New Problem** button.
    3. Enter a name, description, priority, and sort order for your problem and click **Save**.
    4. To add goals, set the Group By view to **Goal**.
    5. Click the **New Goal** button.
    6. Enter a name, description, priority, due date, progress percentage, and sort order and click **Save**.
    7. To add tasks, click the **Add new task** link in either the problem or goal view.
    8. Fill in the relevant details. If you want to associate your task with a specific problem or goal in your care plan, use the **Problem** and **Goal** lookup fields. But, don’t associate a task with both a problem and a goal.
    9. Click **Save**.
    
    To apply problems, goals, and tasks using a template, do this:
    
    1. Click the **Actions** button and select **Apply Care Plan Template**.
    2. Select the templates you want and click **Next**. You can select up to 15 templates per care plan.
    3. Customize your selected templates, and click **Next**.
        
        You can customize a **Task Name** and **Due Date** by clicking the **Edit** icon next to the corresponding field. To remove components and their child components that aren’t relevant to your care plan, deselect the checkbox next to the component.
    4. Review your problems, goals, and tasks, and click **Apply**.