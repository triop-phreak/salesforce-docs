---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe9cca8693e0f04718a6aec0b85903f671b0e7e1d9e91bde016127340c9ad7aa
title: Actions in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_in_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_in_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2240d29a3f85fb5dc7d1fa8764e322a68fcd857620a53de9fc20f8d9ea1f4965
description: In Lightning Experience, actions appear in the Global Actions menu in the header, on related lists, and on list view items. Actions also appear on a record page, in one of several places depending on the action’s type.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Actions in Lightning Experience

In Lightning Experience, actions appear in the Global Actions menu in the header, on related lists, and on list view items. Actions also appear on a record page, in one of several places depending on the action’s type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Quick actions available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>,
              and <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">Custom canvas actions available in: <strong>Professional</strong> (with Canvas enabled),
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Quick actions aren’t the only action type covered here. Standard and custom buttons are also considered actions.

## Actions in the Global Actions Menu

The Global Actions menu displays a subset of global actions from the Salesforce Mobile and Lightning Experience Actions section of the global publisher layout.

![Global Actions menu in Lightning Experience](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_global_actions_menu_no_callout.png)

The items in the menu appear in the order that they’re listed in the Salesforce Mobile and Lightning Experience Actions section of the global publisher layout.

Actions associated with objects that aren’t supported in Lightning Experience don’t appear in the Global Actions menu. Also, the Global Actions menu doesn’t support standard Chatter actions.

## Actions on List Views and List View Items

Custom list buttons, list view actions, and certain standard buttons are supported on all list views, except Recently Viewed. To have a custom list button appear on a list view, add the button to the object’s List View Button Layout.

In the Kanban view, only the standard New action is supported.

List view items support only specific standard actions, like Edit, Delete, or Change Owner.

![Actions on List Views](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_list_view_actions.png)

For Tasks, table format list views and the Kanban view support only standard buttons. Tasks list view items in table view, and the task item detail pane in split view contain the complete list of available actions for tasks.

## Actions on the Home Page

On the Home page, you can find actions on recommendations in the Assistant. For example, imagine that a sales rep receives an update that an opportunity doesn’t have any open activity. The rep can create a task or event directly from the recommendation.

![Actions in the Home Page Assistant](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_home_actions.png)

The actions that appear depend on the type of recommendation. To appear in the Assistant, actions must be added to the Salesforce Mobile and Lightning Experience Actions section of the global publisher layout. Supported actions include:

- New Task
- New Event
- Edit
- Email

After you complete an action, the related recommendation disappears from the Assistant.

## Actions on the Chatter Page

The Chatter page, like the Chatter tab on record pages, contains only standard Chatter actions. By default, only the Post, Poll, and Question actions are supported, and if you have Groups, the Announcement action. You can add, remove, or reorder the actions on the Chatter page from the Salesforce Mobile and Lightning Experience Actions section of the global publisher layout.

![Actions on the Chatter Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_actions_on_chatter_page.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

## Actions on Record Pages

Here’s a sample contact page in Lightning Experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The opportunity and leads workspaces have different structures, but actions appear in the same way on those pages.

![Actions on Record Home](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_contact_record_home_for_actions.png)

The page-level action menu in the record’s highlights panel (1) contains:

- Productivity actions
- Global and object-specific quick actions, except for those actions related to creating tasks, creating events, and logging calls
- Standard buttons
- Custom object-specific Lightning component and Lightning web component quick actions
- Custom flow actions
- Custom Visualforce quick actions
- Custom Visualforce buttons
- Canvas actions

The actions that appear in the page-level action menu are listed in the order that they appear in the Salesforce Mobile and Lightning Experience Actions section of the page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You can enable dynamic actions in the highlights panel on an object’s record page using the Lightning App Builder. Dynamic actions are supported for custom objects on desktop and mobile and for standard objects on desktop. Add, remove, and reorder actions directly in the Lightning App Builder and control action visibility based on filters that you apply. When you enable dynamic actions in the Lightning App Builder, highlights panel actions for the record page no longer come from the object’s page layout. Custom Lightning page templates with dynamic actions aren't supported in Salesforce Mobile.

The Activity tab (2) contains Create a Record quick actions that point to the Event and Task objects. It also contains Log A Call and Send Email actions.

The Chatter tab (3) contains standard Chatter actions. By default, only the Post, Poll, and Question actions are supported, and if you have Groups, the Announcement action. Some objects support other standard Chatter actions predefined by Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Actions on user profiles, cases, and work orders can appear in a different way than on other records.

- Actions on the user profile page come from the Quick Actions in the Salesforce Classic Publisher section of the global publisher layout. Only standard Chatter actions appear on the user profile page, regardless of which actions are assigned to the User Page Layout or the global publisher layout.
- When feed tracking is enabled for cases or work orders, the page-level action menu on those records contains only custom buttons and supported standard buttons. Quick actions appear on the Chatter tab. On Experience Builder sites, quick actions for work orders appear on the page-level action menu.

## Actions on Related Lists

Related lists in Lightning Experience (4) show custom list buttons, supported quick actions, and supported standard buttons that are assigned to the related list. Not all related list standard buttons are supported in Lightning Experience.

## Actions on Reports

Actions on reports come from the Quick Actions in the Salesforce Classic Publisher section of the global publisher layout. Only standard Chatter actions appear on reports, regardless of which other actions are assigned to the global publisher layout.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example

Let’s say you have these actions on your Contact page layout in the Salesforce Mobile and Lightning Experience Actions section.

![Actions in the Page Layout Editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_actions_in_ple.png)

You have quick actions (New Account, New Event, New Task), a productivity action (Call), standard buttons (Edit, Delete, Clone, Send an Email), and Chatter actions (Poll, Post). Here’s how those actions appear on a contact record page in Lightning Experience.

- The actions in the page-level action menu are a combination of the quick actions, productivity actions, and standard buttons. These actions appear in the order that they’re listed on the page layout. Although they’re quick actions, New Event and New Task don’t show up here.
    
    ![Actions in the Page-Level Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_actions_in_page_level_menu.png)
- The Chatter actions from the front of the action list are on the Chatter tab.
    
    ![Actions on the Collaborate Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_actions_on_collaborate_tab.png)
- The Activities-related actions—Email, New Event, New Task—display on the Activity tab.
    
    ![Actions on the Activities Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_actions_on_activities_tab.png)

- **[How Actions Are Ordered in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.actions_in_lex_ordering.htm&release=264.0.0&type=5)**  
    In Lightning Experience, the actions on record pages are derived from the list of actions in the Salesforce Mobile and Lightning Experience Actions section of the page layout for that object. The same section on global publisher layouts determines the global actions that appear in the Global Actions menu.

#### See Also

- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&release=264.0.0&type=5 "Quick actions enable users to do more in Salesforce and in the Salesforce mobile app. With custom quick actions, you can make your users’ navigation and workflow as smooth as possible by giving them convenient access to information that’s most important. For example, you can let users create or update records and log calls directly in their Chatter feed or from their mobile device.")
- [Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.actions_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with quick actions.")
- [Set Up Cases for Lightning Experience](https://help.salesforce.com/s/articleView?id=cases_set_up_lex.htm&language=en_US)
- [Create Dynamic Actions in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_action.htm&language=en_US)