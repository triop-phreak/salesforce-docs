---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68919fe9b5169680b1311c309971e5233a3c0b3868d68154f8071751f7e3fbb8
title: Configure the External Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_experience_config_obj.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_experience_config_obj.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64035affe5be02612ea165c4bbf02f7b1e3829e46201a0b81f2541d22755c638
description: Now that the search information is identified and the data available, you can make it available to the Community User Profile.
products:
  - Cross Cloud
release: "264"
---
# Configure the External Object

Now that the search information is identified and the data available, you can make it available to the Community User Profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6792e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">To create and edit an external data source:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6792e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find Box, enter Permission Sets, and then select **Permission Sets**.
2. Edit or create a permission set for the federated search external object.
3. Click **Object Settings** in the Apps section.
4. Click the name of the new object you created in Step 10 of [Create the External Object](https://help.salesforce.com/s/articleView?id=ai.search_experience_create_obj.htm&release=264.0.0&type=5 "Enabling federated search is a two-phase process. First include the external site in the search engine scope, and then expose the results to your customers.")
5. Click **Edit** and select **Enabled** in the Object Permissions section.
6. Click **Save**.
    
    Now the object is readable, but you still have to assign privileges to the Community User Profile so Site Members can see the results.
7. Go to your site Administration settings in Workspaces.
8. Select **Members**.
9. Select the appropriate profiles and assign them the new permission set.
10. Click **Save**.