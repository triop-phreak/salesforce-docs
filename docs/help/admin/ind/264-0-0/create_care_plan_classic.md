---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c16914b0228a70802ddb929152c1f0095d5695b70e9aa0c9cbe716eccf192ab3
title: Create a Care Plan in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_care_plan_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_care_plan_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f28a9b2c658994e93b4a02d4ba658052ed50265e498eb3d0c53833a836cc87cc
description: In Salesforce Classic, you create a care plan in three separate steps. First, you create a case record for your care plan. Then you add a care team to this case record. And then finally, you create problems, goals, and tasks for your care plan.
products:
  - Health
release: "264"
---
# Create a Care Plan in Salesforce Classic

In Salesforce Classic, you create a care plan in three separate steps. First, you create a case record for your care plan. Then you add a care team to this case record. And then finally, you create problems, goals, and tasks for your care plan.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212788e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212788e69 ">To create cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212788e69 ">Health Standard</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212788e69 ">To view cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212788e69 ">“Read” on cases</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212788e69 ">To update cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212788e69 ">“Edit” on cases</td>

          </tr>
        </tbody>
      </table>

- **[Add a Member to the Care Team](https://help.salesforce.com/s/articleView?id=ind.add_care_team_member.htm&release=264.0.0&type=5)**  
    The care team is the group of personal and professional caregivers who help a patient complete their care plans. People who work for your organization are considered internal members and have access to more information about the patient. External members, like family and outside providers, have restricted access to the patient’s information based on the sharing rules set up by your admin.
- **[Add Problems, Goals, and Tasks](https://help.salesforce.com/s/articleView?id=ind.add_problem_goals.htm&release=264.0.0&type=5)**  
    Problems, goals, and tasks create the basic structure for your patient or member’s care plan.