---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a60948fe1fd2380459cd5b61cb6a83ac21f3e8e3bb984587ea0971edd9d1483
title: Add Custom Task Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_custom_task_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_custom_task_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d51f5deb8554d418d939eadb550176306b50ed7c8510541ddef791798559b6e
description: Custom task types help your care coordinators create tasks that are specific to the type of care that they deliver. For example, for an outpatient orthopedic surgery center, task types could include Pre-Op Lab Work or Weekly PT.
products:
  - Health
release: "264"
---
# Add Custom Task Types

Custom task types help your care coordinators create tasks that are specific to the type of care that they deliver. For example, for an outpatient orthopedic surgery center, task types could include Pre-Op Lab Work or Weekly PT.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165432e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165432e72 ">To create or change custom fields: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165432e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Plan carefully when you create task types so that there aren’t too many choices in the picklist.

1. From the object management settings for Activity, go to Fields & Relationships.
2. Click **TaskType**.
3. In the Values section, click **New**.
4. Add one or more picklist values in the text box. Put each value on its own line.
5. Select Care Plan Task so that the new values are associated with the TaskType picklist.
6. Save your changes.
7. To change the order in which the values display in the picklist, click **Reorder**.
8. To specify a default value for the picklist, select the Default checkbox for that task type.