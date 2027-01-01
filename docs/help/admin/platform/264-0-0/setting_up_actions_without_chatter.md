---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 181087c37fc1d41e5c15262569716b7fc699fa09efea310be39becd7a96d768f
title: Set Up Actions Without Chatter Enabled
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/setting_up_actions_without_chatter.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.setting_up_actions_without_chatter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6bdc511a08e4542d00000832db2c49761b8318f9985cfd0ce42a9a47ef8dd9e
description: You can set up object-specific and global actions for the Salesforce mobile app or third-party apps, even if your org doesn’t have Chatter enabled.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Set Up Actions Without Chatter Enabled

You can set up object-specific and global actions for the Salesforce mobile app or third-party apps, even if your org doesn’t have Chatter enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159051e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159051e87 ">To set up actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159051e87 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

When Chatter is disabled in an org, only the nonstandard actions appear in the action bar in the Salesforce mobile app or in third-party apps that use action lists. Nonstandard actions include Create, Update, Log a Call, custom actions, and Mobile Smart Actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You can create actions in Salesforce Classic when Chatter is disabled. Those actions don’t appear in Salesforce Classic, but can appear in Lightning Experience and the Salesforce mobile app if you don’t customize the Salesforce Mobile and Lightning Experience Actions section of the page layout editor.

Follow these steps to set up actions for use in the Salesforce mobile app or third-party apps.

1. Create object-specific actions or global actions.
2. Customize the action layout with the fields that you want users to see when they use the action.
3. Add the actions to page layouts or global publisher layouts.
    
    Salesforce automatically adds default actions to the page layouts for account, case, contact, lead, and opportunity, and to the global publisher layout in organizations that were created after Winter ‘14.

#### See Also

- [Create Object-Specific Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&release=264.0.0&type=5 "Object-specific actions let users create records with automatic relationships to other records, make updates to specific records, and interact with records in ways that you define.")
- [Create Global Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_global_actions.htm&release=264.0.0&type=5 "You can add global actions to any page that supports actions, like the Home page, the Chatter tab, object pages, and custom Lightning app pages. For example, add a Log a Call action to global layouts so users can record call details right from a Chatter thread.")
- [Customize Actions with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.adding_actions_using_ple.htm&release=264.0.0&type=5 "Use the page layout editor to customize which actions show up in Salesforce and in the Salesforce mobile app.")