---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05f698fb6c85c17f42c19517d0ad71dcd5d8fceca03bf6d39ea766277f740567
title: Create a Care Plan in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_care_plan_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_care_plan_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe943ea2890ebe96418d69ac15d57fa1beaad90f82551ff577dcceb0632996ee
description: In Lightning Experience, you create a care plan in a single flow. You create the case record, apply any templates you want, and add your care team, all in the same place.
products:
  - Health
release: "264"
---
# Create a Care Plan in Lightning Experience

In Lightning Experience, you create a care plan in a single flow. You create the case record, apply any templates you want, and add your care team, all in the same place.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189411e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189411e69 ">To create cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189411e69 ">Health Standard</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189411e69 ">To view cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189411e69 ">Read on cases</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189411e69 ">To update cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189411e69 ">Edit on cases</td>

          </tr>
        </tbody>
      </table>

1. Go to the **Patients** tab and click a name.
2. Go to the **All Care Plans** subtab and click **New Care Plan**.
3. Select care plan type and click **Next**.
4. Select the templates you want and click **Next**.
    
    Or, if you don’t want any problems, goals, or tasks in your care plan yet, click **Start a Blank Care Plan**. You can still add templates, problems, goals, or tasks to your care plan later, the same way you would in Salesforce Classic. If your org doesn’t have any templates, or if you don’t have access to a template, the template selection screen is bypassed.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
    
    Important Don’t use a blank template to create a blank care plan. If you do, you’ll get a validation error on the next page.
5. Select a **Start Date**, customize your templates, and click **Next**.
    
    If some components or child components aren’t relevant to you, you can deselect them to remove them from your care plan. But, make sure you leave a few components in the care plan; you get a validation error if you remove all the components in your selected templates.
6. Enter your case details and add people to your care team.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Every care team must have a care coordinator assigned to it. The patient is automatically added to your care plan, even though you can’t see them here.
7. Review your care plan and click **Save Care Plan**.