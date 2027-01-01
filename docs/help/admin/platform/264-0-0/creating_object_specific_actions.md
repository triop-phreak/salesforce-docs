---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32d680cc0b245b387fd015103bd9a1bb2a2bcf96afc1034970dceb8ea20cf310
title: Create Object-Specific Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/creating_object_specific_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f94b89635568e9b4f6890f74e3e01abf525c862c406e2c75eed97cc4c402b0a
description: Object-specific actions let users create records with automatic relationships to other records, make updates to specific records, and interact with records in ways that you define.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Object-Specific Quick Actions

Object-specific actions let users create records with automatic relationships to other records, make updates to specific records, and interact with records in ways that you define.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111135e90">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111135e90 ">To create actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111135e90 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the object for which you want to create an action, go to Buttons, Links, and Actions.
2. Click **New Action**.
3. Select the type of action to create.
4. Customize the action.
    
    For a Create a Record action, select the type of object to create.
    
    - If the object has more than one record type, select the one you want to use for records created through this action.
    - If the object for which you’re creating the action has multiple relationships with the target object, select the field to populate when a record’s created. If the two objects have a master-detail relationship, you can’t select which field to populate. The master-detail Relationship field is selected by default, and you can’t change this setting. Set the Relationship field to Read-Only so that users can view the field on the object.
    - You can’t choose Quote as a target object from Opportunity. However, you can still create quotes from an opportunity by going to the opportunity’s Quotes related list and clicking **New**.
    
    For a Custom Visualforce action, select the Visualforce page, and then specify the height of the action window. The width is fixed.
    
    For a Lightning Component action, select the component called by the action.
    
    For a flow action, select the flow to render.
    
    For a page-based quick action (beta), see [Create a Page-Based Quick Action (Beta)](https://help.salesforce.com/s/articleView?id=platform.page_based_quick_action_create.htm&release=264.0.0&type=5 "Page-based quick actions are object-specific and use a \"Quick Action Page\" type of Lightning page to define their layout. You configure the fields, sections, visibility rules, and layout that users see when they trigger the action in the Lightning App Builder.").
    
    Page-based quick actions and quick action pages is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.
5. Enter a label for the action. Users see this label as the name of the action.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip You can choose an option from the Standard Label Type list to have Salesforce generate the label. For the labels in this list that include “Record” and “Record Type,” Salesforce fills in the type of object or the record type the action creates. For example, if you choose the Create New “Record” standard label on a create contact action, the generated label is Create New Contact.
6. If necessary, change the name of the action. If you selected a standard label type in the previous step, you must enter the name.
    
    This name is used in the API and managed packages. It must begin with a letter and use only alphanumeric characters and underscores, and it can’t end with an underscore or have two consecutive underscores. Unless you’re familiar with working with the API, we suggest not editing this field.
7. Type a description for the action.
    
    The description appears on the detail page for the action and in the list on the Buttons, Links, and Actions page. The description isn’t visible to your users. If you’re creating several actions on the same object, use a detailed description, such as “Create Contact on Account using New Client record type.”
8. Select to post a feed item in the record feed when the action’s completed.
    
    When enabled, **Create Feed Item** causes the creation of a feed item when the action is performed. The target object’s compact layout defines the feed item's fields.
    
    When feed tracking is enabled for the object, and **All Related Objects** is selected, performing the action causes the creation of a feed item. The feed item is created, regardless of whether **Create Feed Item** is selected.
9. For a Create a Record, Update a Record, or Log a Call action, you can add a custom success message. The success message displays after the action executes successfully.
10. Optionally, click **Change Icon** to select a different icon for the action.
    
    Custom images used for action icons must be less than 1 MB in size.
11. Click **Save**.

After you create a quick action, customize its layout, [add predefined values](https://help.salesforce.com/s/articleView?id=platform.predefined_field_values.htm&release=264.0.0&type=5 "When you create actions, use predefined field values to set a value for a field. Predefined values can help ensure consistency and make it faster and easier for users to create records."), and then [add the action to page layouts](https://help.salesforce.com/s/articleView?id=platform.adding_actions_using_ple.htm&release=264.0.0&type=5 "Use the page layout editor to customize which actions show up in Salesforce and in the Salesforce mobile app.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note If you delete an action, the action is removed from all layouts that it’s assigned to.

#### See Also

- [Set Predefined Field Values for Quick Action Fields](https://help.salesforce.com/s/articleView?id=platform.predefined_field_values.htm&release=264.0.0&type=5 "When you create actions, use predefined field values to set a value for a field. Predefined values can help ensure consistency and make it faster and easier for users to create records.")
- [Customize Actions with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.adding_actions_using_ple.htm&release=264.0.0&type=5 "Use the page layout editor to customize which actions show up in Salesforce and in the Salesforce mobile app.")
- [Visualforce Pages as Object-Specific Custom Actions](https://help.salesforce.com/s/articleView?id=platform.custom_actions_vf_pages_for_object_actions.htm&release=264.0.0&type=5 "A Visualforce page added as a custom action on an object is invoked in the context of a record of that object type. The custom action is passed a specific record ID—the record the user was looking at when the user clicked the custom action. Design the page to act on that specific record type.")
- [Custom Success Messages for Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_custom_success_messages.htm&release=264.0.0&type=5 "For Create a Record, Update a Record, and Log a Call action types, you can create a custom message that displays when the action executes successfully.")