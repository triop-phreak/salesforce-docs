---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e35fe9302fdc1824aca8f45d9793cf3963f5266792a041b731961e0bfc29627d
title: Create a Goal Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_goal_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_goal_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f8fa73754f4631c600daece92c98c4be421d3ac204adcc8a7fa27ad7c4e0809
description: Goal definitions instantiate to goals when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as names, descriptions, and categories. This information is copied over to Goal Assignment records when they’re instantiated.
products:
  - Health
release: "264"
---
# Create a Goal Definition

Goal definitions instantiate to goals when templates that use them are used to create care plans. You can record commonly used information in these definitions, such as names, descriptions, and categories. This information is copied over to Goal Assignment records when they’re instantiated.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105413e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105413e66 ">To create goal definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105413e66 ">Create access for Goal Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105413e66 ">To edit goal definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105413e66 ">Edit access for Goal Definition</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105413e66 ">To delete goal definitions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105413e66 ">Delete access for Goal Definition</td>

          </tr>
        </tbody>
      </table>

Before you perform this task, go to the Goal Definition object in Object Manager and define category values for the Category picklist. By default, this picklist has no values.

1. From the App Launcher, find and select **Goal Definitions**.
2. Click **New**.
3. Enter a name and description.
4. Set the status to **Active**.
5. Select a category for the goal.
6. Save your goal definition.

Next, let’s define an action plan.