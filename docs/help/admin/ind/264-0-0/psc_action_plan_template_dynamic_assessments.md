---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aa461a0ea96bd8bbdea9b023e2965658cae855fd1fae761c6ff64ad6ec293ac
title: Create an Action Plan Template for a Dynamic Assessment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_action_plan_template_dynamic_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_template_dynamic_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 088e52893d76a80bcfe3280d42852a577d43e82dc79e081253f96708cb54cbac
description: Add omni assessment tasks to an action plan template for standard types of inspections, investigations, and evaluations.
products:
  - Public Sector
release: "264"
---
# Create an Action Plan Template for a Dynamic Assessment

Add omni assessment tasks to an action plan template for standard types of inspections, investigations, and evaluations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121356e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121356e63 ">To create action plan templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121356e63 ">Action Plans permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121356e63 ">To add omni assessment tasks to an action plan template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121356e63 ">Dynamic Assessment Access permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
3. Specify these details.
    1. Enter a descriptive name.
    2. For Action Plan Type, select **Assessment Execution**.
    3. Select a target object. For a list of objects you can use with Dynamic Assessments, see [Dynamic Assessments in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_setup_use_dynamic_assessments.htm&release=264.0.0&type=5 "Design Dynamic Assessments that provide a responsive and streamlined way to capture information and provide your users with flexibility over onsite or virtual inspections, investigations, and evaluations.").
    4. To allow other users to add to your action plan, select **Let users add items to action plans**.
4. Save your changes.
    
    Now, add an omni assessment task to the template.
5. On the action plan template record page, on the Items tab, click **New Generic Assessment Task**.
6. Specify these details.
    1. For Generic Assessment Task Type, select the default option, **Omni Assessment Task**.
    2. For Generic Assessment Tasks, search and select an omni assessment task.
    3. To specify the task’s sequence, for Display Order, enter a number.
    4. To make the assessment task mandatory, select **Is Required**.
7. Save your changes.
8. To add more tasks to the template, click **New**, and then select **Generic Assessment Task**. Specify the task details and save your changes.
9. (Optional) If your target object is Visit and you want to collect the signature of an inspector, intake officer, staff member, or respondent:
    1. Click **New Signature Task**.
    2. Enter a name for the signature task.
    3. To make the task mandatory, select **Required**.
    4. Save your changes.
10. When you’re ready to use the template, click **Publish Template**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

For a Dynamic Assessment for a salon fire safety inspection, create an action plan template with these details.

- Name: Salon Fire Safety Check
- Action Plan Type: **Assessment Execution**
- Target Object: **Business License Application**

For the generic assessment task:

- Search for and select **Salon Fire Safety Check**.
- Is Required: Selected