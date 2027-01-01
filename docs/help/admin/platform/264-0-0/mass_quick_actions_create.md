---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 656d5bb0ef0d7c527587cde45d502835b1a18d03659e7f77cd13bff380bcb204
title: Set Up a Mass Quick Action for List Views
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/mass_quick_actions_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.mass_quick_actions_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c7c53ce66dd156edfda67398cbeea2b4e9ac304fe2f9fe2339edda14b16152d
description: With mass quick actions on a list view, users can create or update records in bulk rather than one at a time. You can configure a mass quick action for cases, leads, accounts, campaigns, contacts, opportunities, work orders, and custom objects that support quick actions and have a list view button layout in Lightning Experience.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Set Up a Mass Quick Action for List Views

With mass quick actions on a list view, users can create or update records in bulk rather than one at a time. You can configure a mass quick action for cases, leads, accounts, campaigns, contacts, opportunities, work orders, and custom objects that support quick actions and have a list view button layout in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d145673e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145673e82 ">To set up mass quick actions for Lightning Experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145673e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before setting up mass quick actions on a list view:

- Review [Mass Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.mass_quick_actions_considerations.htm&release=264.0.0&type=5 "Review these guidelines and considerations before setting up and using mass quick actions in list views.").
- Set up Create a Record or Update a Record quick actions for your objects. These actions are the ones that you want users to perform on multiple records in a list view.

To add mass quick actions on a list view, customize an object’s list view button layout.

1. From the object management settings for the object that you want to allow mass quick actions on, go to List View Button Layout.
2. Edit the List View layout.
3. In the List View Actions in Lightning Experience section, add the actions that you want your users to be able to perform on list views for multiple records.
4. Save your changes.

The list view for the object that you updated now includes buttons for the actions that you added.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example

Here’s an example of the list view actions configured for the case object.

![Screen shot of the List View Actions in Lightning Experience for the case object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/case_list_mqa.png)

#### See Also

- [Mass Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.mass_quick_actions_considerations.htm&release=264.0.0&type=5 "Review these guidelines and considerations before setting up and using mass quick actions in list views.")