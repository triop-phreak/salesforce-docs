---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d5a9856b59c8c6e4f46e5ca435893bea42d241bd892edfbec33318fd484e316
title: Delete Quick and Custom Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee33f8328eda9f92ef6b244cf339a6f8367ee0e290006af9969fe943a07a0d87
description: Remove Quick Actions and Custom Actions to keep only the actions users need.
products:
  - Life Sciences
release: "264"
---
# Delete Quick and Custom Actions

Remove Quick Actions and Custom Actions to keep only the actions users need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116490e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116490e66 ">To delete actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116490e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open **Developer Console**.
2. In the Query Editor, select **Tooling API**, and then run the appropriate Salesforce Object Query Language (SOQL) query to fetch the actions you want to delete.
    
    For Quick Actions:
    
    ```
    SELECT Id, IsOrgLevel, DeveloperName, LifeSciConfigCategory.Category
    FROM LifeSciConfigRecord
    WHERE LifeSciConfigCategory.Category='QuickAction'
    AND IsActive = true
    ```
    
    For Custom Actions:
    
    ```
    SELECT Id, IsOrgLevel, DeveloperName, LifeSciConfigCategory.Category
    FROM LifeSciConfigRecord
    WHERE LifeSciConfigCategory.Category='CustomAction'
    AND IsActive = true
    ```
3. In the query results, select the row you want to delete.
4. Click **Delete Row**, and then click **Yes** to confirm.
    
    To turn off the action instead, set the **Active** field to `false`.
5. Generate a new metadata cache from the Admin Console.

#### See Also

- [Set Up and Manage Quick Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_setup.htm&release=264.0.0&type=5 "Set up Quick Actions in the Admin Console to control which actions appear for specific users and locations in the Life Sciences Cloud mobile app.")