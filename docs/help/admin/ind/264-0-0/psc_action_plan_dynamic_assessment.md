---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37cc09293d0c3ce8c213b5b9bc38dc6a829ddeb77b80b42ee2b8de1da027cc24
title: Create an Action Plan for a Dynamic Assessment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_action_plan_dynamic_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_dynamic_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b18dc66655661567ad3562b3064614746a5137e0dac9efb48d3af0ff3b315f2
description: Create an action plan from an action plan template that includes omni assessment tasks for a specific business license application, care plan, visit, or other record.
products:
  - Public Sector
release: "264"
---
# Create an Action Plan for a Dynamic Assessment

Create an action plan from an action plan template that includes omni assessment tasks for a specific business license application, care plan, visit, or other record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39693e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39693e63 ">To create action plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39693e63 ">Action Plans permission set</td>

          </tr>
        </tbody>
      </table>

To use an action plan template, create an instance of it from a specific record on the template’s target object. When you create an action plan for a specific record, the omni assessment tasks are available for inspectors, investigators, caseworkers, and other staff members to complete on the Assessment tab.

1. From the App Launcher, find and select the object that you want to relate to the action plan.
2. Select a record.
3. On the Action Plans related list, click **New Plan**.
4. Enter a name and select a start date.
5. For Action Plan Template, search for and select the template that includes your omni assessment tasks.
6. Optionally, select a status.
7. Click **Next**.
8. Review the required tasks and save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_example.png)

Example

For a Dynamic Assessment for a salon fire safety inspection, you need a business license application record. Create one for a fictional salon to use for this example. When you create the application, create the required (fictional) account, contact, and license type as needed. Alternatively, use an existing business license record in your org. You can delete the action plan from the record later, if desired.

For the action plan for the business license application, specify these details:

- Name: Fire Safety Check for \[Account Name\]
- Start Date: The current date
- Action Plan Template: **Salon Fire Safety Check**