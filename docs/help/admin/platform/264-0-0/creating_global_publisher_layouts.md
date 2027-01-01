---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 648d09cec5a870ef691d1dd8e69d77b23579fb709d505727511d7a76fdbe96e8
title: Create Global Publisher Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/creating_global_publisher_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.creating_global_publisher_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13cfda4d619d0561c99a929763765d58e1e9a2f9822022004ab97e822a8f59e7
description: Global publisher layouts determine the global actions that appear in the various Salesforce interfaces. In Salesforce Classic and Lightning Experience, these layouts customize the actions on global pages (like the Home page) and on the Chatter page. Lightning Experience also uses these layouts to populate the Global Actions menu. And in the Salesforce mobile app, these layouts drive the actions that appear in the action bar on the Feed and People pages. Global publisher layouts can include global actions only.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Global Publisher Layouts

Global publisher layouts determine the global actions that appear in the various Salesforce interfaces. In Salesforce Classic and Lightning Experience, these layouts customize the actions on global pages (like the Home page) and on the Chatter page. Lightning Experience also uses these layouts to populate the Global Actions menu. And in the Salesforce mobile app, these layouts drive the actions that appear in the action bar on the Feed and People pages. Global publisher layouts can include global actions only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206250e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206250e77 ">To create actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206250e77 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206250e77 ">To customize action layouts and page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206250e77 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206250e77 ">To view page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206250e77 ">View Setup</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Publisher Layouts, and then select **Publisher Layouts**.
2. To create a new global publisher layout, click **New**.
3. To clone a publisher layout, select one from the Existing Global Publisher Layout dropdown list.
4. Enter a name for the new global publisher layout.
5. Save your changes.

#### See Also

- [Assign Global Publisher Layouts to User Profiles](https://help.salesforce.com/s/articleView?id=platform.assigning_global_publisher_layouts_to_profiles.htm&release=264.0.0&type=5 "After you finish creating a global publisher layout, you can assign it to different user profiles. For example, a Marketing User and a Standard User need different actions in the Chatter publisher or in the Salesforce mobile app. Create multiple global publisher layouts and assign them to different user profiles to customize the actions for each profile.")
- [Global Publisher Layouts](https://help.salesforce.com/s/articleView?id=platform.working_with_global_publisher_layouts.htm&release=264.0.0&type=5 "Global publisher layouts determine the global actions that appear in the various Salesforce interfaces. In Salesforce Classic and Lightning Experience, these layouts customize the actions on global pages (like the Home page) and on the Chatter page. Lightning Experience also uses these layouts to populate the Global Actions menu. And in the Salesforce mobile app, these layouts drive the actions that appear in the action bar on the Feed and People pages. Global publisher layouts can include global actions only.")