---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fe64fa10b8de5d28d2c45b7c1aa7c286f031265c6419f946229d08f22d79fbf
title: Create Goal Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_create_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_create_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45f3a8f829e1c300ec904cc8d4478a2a14b1171a0129002954c27531a827765a
description: Define the milestones and the expected results that you want someone to achieve through care plans, programs, and benefits.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create Goal Definitions

Define the milestones and the expected results that you want someone to achieve through care plans, programs, and benefits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10496e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10496e61 ">To create goal definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10496e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Organize goals into a hierarchy. Use the top goal to define the ultimate objective, and intermediate goals to track the milestones toward achieving the top goal. For example, create a top goal called Full-Time Employment, and the intermediate goals Practice Job Interview and Write Resume.

When you add a top goal to a care plan template, its underlying intermediate goals and their related benefits are automatically included.

1. From the App Launcher, find and select **Goal Definitions**.
2. Click **New**.
3. To create a top goal, specify these details.
    1. Enter a name and a description.
        
        For example, enter Full-Time Employment as the name.
    2. To add a goal definition to a care plan, select **Active** as the status.
    3. Select **Top Goal** as the type.
    4. To make custom goal name mandatory when the goal is assigned to a care plan, select **Custom Goal Name Required**.
4. Click **Save & New**.
5. To create an intermediate goal, specify these details.
    1. Enter a name and a description.
        
        For example, enter Practice Job Interview as the name.
    2. Select **Active** as the status.
    3. Select a parent goal.
        
        For example, select **Full-Time Employment**.
    4. Select **Intermediate Goal** as the type.
    5. To make custom goal name mandatory when the goal is assigned to a care plan, select **Custom Goal Name Required**.
6. Save your work, and create other goal definitions as needed.
7. If needed, add goal definitions to benefits.
    
    When you add a goal definition to a benefit and then add the benefit to a care plan, the goal is also added to the care plan. See [Create Programs, Benefit Types, and Benefits](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_create_programs_benefits.htm&release=264.0.0&type=5 "Create programs for the initiatives that your organization offers and benefits for the activities or services that are part of your programs. To categorize and report on the benefits used across programs, use benefit types and units of measure.").