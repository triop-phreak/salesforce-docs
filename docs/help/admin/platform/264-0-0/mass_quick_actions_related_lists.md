---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cba825d96dd3685076bf52014e4d9c3bbdfaff9cc876f5887d595beaa85eddb5
title: Set Up a Mass Quick Action for Related Lists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/mass_quick_actions_related_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.mass_quick_actions_related_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9977b7b6373ee8af4b287e0103cd136df1d905af32cc603f972ae4041b67e00
description: With mass quick actions on a related list, users can create or update related records in bulk without leaving the page. You can configure a mass quick action on related lists for any related object that supports quick actions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Set Up a Mass Quick Action for Related Lists

With mass quick actions on a related list, users can create or update related records in bulk without leaving the page. You can configure a mass quick action on related lists for any related object that supports quick actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112110e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112110e82 ">To set up mass quick actions for Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112110e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before setting up mass quick actions on a related list:

- Review [Mass Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.mass_quick_actions_considerations.htm&release=264.0.0&type=5 "Review these guidelines and considerations before setting up and using mass quick actions in list views.").
- Set up Create a Record or Update a Record quick actions for the object contained in the related list, not the parent object. For example, to add a mass quick action to the Opportunities related list on the Account record detail page, create a quick action on the Opportunity object.

There are two ways to add mass quick actions on a related list. To add actions directly from the Lightning App Builder, select the Dynamic Related List - Single component in the record page. In the properties pane, click **Add Action**, and then select your quick action.

Or, you can set up mass quick actions on a related list from the page layout editor.

1. From the object management settings for the parent object, go to the Page Layouts section and choose the page layout to edit.
2. Edit the related list’s properties and expand the Buttons section.
3. Under Quick Actions in Lightning Experience (Beta), select the quick actions to show on the related list.
4. Save your changes to the page layout.

If the actions that you added don’t appear on your related list, update the list’s properties. In the Lightning App Builder, on the parent record page, select the Related Lists component or the Related List - Single component. Then, in the properties pane:

- Set the **Show list view action bar** checkbox.
- Update the Related List Type to **Enhanced List**.

#### See Also

- [Customize Related Lists](https://help.salesforce.com/s/articleView?id=customizing_related_lists.htm&language=en_US)
- [Standard Lightning Page Components](https://help.salesforce.com/s/articleView?id=lightning_page_components.htm&language=en_US)