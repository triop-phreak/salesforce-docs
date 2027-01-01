---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f43ec8e68d6fba25e91af52b12029923d8d60c53237c318589a33b3a15c3198
title: Create a Care Plan for a Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_create_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_create_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2decfdab176c8f9e53cea17c50aa7e7540641b8446d44986c89c1293c477083a
description: Create personalized care plans based on care plan templates to help individuals that you support reach their specific goals.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Care Plan for a Case

Create personalized care plans based on care plan templates to help individuals that you support reach their specific goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13110e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13110e61 ">To create care plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13110e61 ">
              <p>Care Plans Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

When you create a care plan from a template for a specific case, it includes the goals, benefits, and tasks in the template.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)

Note In the care plan creation guided flow, the fields always appear in a fixed order. As a result, sometimes they don’t reflect the customizations that you make to the Care Plan page layout in Setup.

1. From the App Launcher, find and select **Cases**.
2. From a list view, select a case record.
3. On the Care Plans related list, click **Add**.
4. Specify these details.
    1. Enter a name.
        
        For example, string together the surname of the primary case participant and the care plan template name: Marshall Healthy Household Care Plan.
    2. Select the primary individual related to the case as the participant.
    3. To create a care plan from a template, search for and select a care plan template.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
        
        Note You can select only published care plan templates.
    4. Select **Proposed** as the status.
    5. If needed, specify the start and end dates, and enter a description.
5. Click **Next**.
6. To customize the care plan for the case, add or remove benefits and goals, and then click **Next**.
7. For each benefit and goal, in Enrollee, select or add a case participant.
8. If needed, give your goals a custom name and add goals.
9. Add details to your benefits and goals.
    
    For example, add a start date and a target completion date.
10. Save your work.

To see a summary of the goals and benefits in the care plan, go to the Preview tab. To modify a care plan task or goal, click **Quick Update**.