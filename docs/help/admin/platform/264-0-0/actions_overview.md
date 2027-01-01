---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6190347395b44912db96b6f8119f772fa2476d85c2dd5258b246e26b25b55b5
title: Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0bd3c24f8aeb5e8ba402e42cc2405f5eae3072a32a7d3f09bbfe8d2c7e9f865
description: Quick actions enable users to do more in Salesforce and in the Salesforce mobile app. With custom quick actions, you can make your users’ navigation and workflow as smooth as possible by giving them convenient access to information that’s most important. For example, you can let users create or update records and log calls directly in their Chatter feed or from their mobile device.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Quick Actions

Quick actions enable users to do more in Salesforce and in the Salesforce mobile app. With custom quick actions, you can make your users’ navigation and workflow as smooth as possible by giving them convenient access to information that’s most important. For example, you can let users create or update records and log calls directly in their Chatter feed or from their mobile device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Quick actions available in: <strong>Group</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              <strong>Contact Manager</strong>, <strong>Database.com</strong>, and
              <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">Custom canvas actions available in: <strong>Professional</strong> (with Canvas
              enabled), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Quick actions can also invoke Lightning components, flows, Visualforce pages, or canvas apps with functionality that you define. For example, you can create a custom action so that users can write comments that are longer than 5,000 characters. Or create one that integrates a video-conferencing application so that support agents can communicate visually with customers.

Create quick actions, and add them to your Salesforce Classic home page, to the Chatter tab, to Chatter groups, and to record detail pages. Choose from standard quick actions, such as create and update actions, or create custom actions based on your company’s needs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Custom quick actions aren’t supported in Chatter groups with customers.

In Salesforce Classic, quick actions appear in the Chatter publisher when Chatter Settings are enabled. In Lightning Experience, they appear in different areas of the user interface, depending on the action’s type. In the Salesforce mobile app, actions of all types appear in the action bar, the action bar’s action menu, and as list-item actions.

Quick actions come in two flavors.

## Object-specific quick actions

Object-specific actions have automatic relationships to other records. Users can quickly create or update records, log calls, send emails, and more in the context of a particular object. For example, you add an object-specific action on the Account object that creates contacts. If a user creates a contact with that action on the detail page for the Acme account, that new contact is associated with Acme.

## Global quick actions

You create global quick actions in a different place in Setup than object-specific actions. They’re called global actions because they can be put anywhere actions are supported. Users can log call details, create records, or send email, all without leaving the page they’re on.

There are several types of object-specific and global quick actions.

- Create actions let users create records—like New Contact, New Opportunity, and New Lead. Global create actions enable users to create object records, but the new record has no direct relationship with other records. Object-specific create actions create records that are automatically associated with related records. They’re different from the Quick Create and Create New features on the Salesforce Classic home page, because create actions respect validation rules and field requiredness, and you can choose each action’s fields.
- Update actions let users make changes to a record.
- Log a Call actions let users record the details of phone calls or other customer interactions. These call logs are saved as completed tasks. Object-specific Log a Call actions let users enter notes about calls, meetings, or other interactions that are related to a specific record.
- Custom actions invoke Lightning components, flows, Visualforce pages, or canvas apps with functionality that you define. Use a Visualforce page, Lightning component, or a canvas app to create global custom actions for tasks that don’t require users to use records that have a relationship to a specific object. Object-specific custom actions invoke Lightning components, flows, Visualforce pages, or canvas apps that let users interact with or create records that have a relationship to an object record.
- Object-specific Send Email actions, available only on cases, give users access to a simplified version of the Case Feed Email action in the Salesforce mobile app. You can use the case-specific Send Email action in Salesforce Classic, Lightning Experience, and the Salesforce mobile app.
- Global Send Email actions are supported only in Lightning Experience. You can’t add them to the Cases layout or use them with cases.
- Question actions enable users to ask and search for questions about the records that they’re working with.

For create, Log a Call, and custom actions, you can create either [object-specific actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_object_specific.htm&release=264.0.0&type=5 "Object-specific actions let users quickly create or update records, log calls, send emails, and more, in the context of a particular object.") or [global actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_global.htm&release=264.0.0&type=5 "You can add global quick actions to almost any page that supports actions. Use global actions to let users log call details, create or update records, or send email, all without leaving the page they’re on. Global create actions enable users to create object records, but the new record has no direct relationship with other records."). Update actions must be object-specific.

- **[Agent Quick Actions](https://help.salesforce.com/s/articleView?id=platform.agent_quick_actions.htm&release=264.0.0&type=5)**  
    Agent quick actions are AI-powered, and allow your users to take advantage of Agentforce directly from record pages. Clicking an agent quick action opens the Agentforce panel and directs Agentforce to use the subagent underlying the utterance in the agent panel.
- **[Global Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_global.htm&release=264.0.0&type=5)**  
    You can add global quick actions to almost any page that supports actions. Use global actions to let users log call details, create or update records, or send email, all without leaving the page they’re on. Global create actions enable users to create object records, but the new record has no direct relationship with other records.
- **[Object-Specific Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_object_specific.htm&release=264.0.0&type=5)**  
    Object-specific actions let users quickly create or update records, log calls, send emails, and more, in the context of a particular object.
- **[Lightning Component Actions](https://help.salesforce.com/s/articleView?id=platform.lightning_component_actions.htm&release=264.0.0&type=5)**  
    Lightning component actions are custom actions that invoke a Lightning component. They support Apex and JavaScript and provide a secure way to build client-side custom functionality. Lightning component actions are supported only in the Salesforce mobile app and Lightning Experience.
- **[Lightning Web Component Actions](https://help.salesforce.com/s/articleView?id=platform.lightning_web_component_actions.htm&release=264.0.0&type=5)**  
    Lightning web component (LWC) actions are custom quick actions that invoke a Lightning web component. They support JavaScript and provide a secure way to build client-side functionality. LWC actions are supported only on record pages in Lightning Experience.
- **[Start a Flow from a Quick Action](https://help.salesforce.com/s/articleView?id=platform.flow_actions.htm&release=264.0.0&type=5)**  
    With this feature, users can run a screen flow with the click of a button on a Lightning record page. Create a quick action on an object and configure it to run an active screen flow. Then, add the quick action button to the Lightning record page layout.
- **[Create a Page-Based Quick Action (Beta)](https://help.salesforce.com/s/articleView?id=platform.page_based_quick_action_create.htm&release=264.0.0&type=5)**  
    Page-based quick actions are object-specific and use a "Quick Action Page" type of Lightning page to define their layout. You configure the fields, sections, visibility rules, and layout that users see when they trigger the action in the Lightning App Builder.
- **[Visualforce Pages as Object-Specific Custom Actions](https://help.salesforce.com/s/articleView?id=platform.custom_actions_vf_pages_for_object_actions.htm&release=264.0.0&type=5)**  
    A Visualforce page added as a custom action on an object is invoked in the context of a record of that object type. The custom action is passed a specific record ID—the record the user was looking at when the user clicked the custom action. Design the page to act on that specific record type.
- **[Enable Actions in the Chatter Publisher](https://help.salesforce.com/s/articleView?id=platform.enabling_actions.htm&release=264.0.0&type=5)**  
    Enabling actions in the publisher lets you add actions that you’ve created to the Chatter publisher. Actions appear on the Home page, on the Chatter tab, in Chatter groups, and on record detail pages.
- **[Action Layout Editor](https://help.salesforce.com/s/articleView?id=platform.action_layout_editor_about.htm&release=264.0.0&type=5)**  
    Just as object record pages have page layouts that can be customized, actions have action layouts that can be customized. When you create an action, Salesforce populates its layout with a default set of fields. You can add, remove, or reorder fields on the action layout to present only the essential items your users need when they use the action.
- **[Custom Success Messages for Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_custom_success_messages.htm&release=264.0.0&type=5)**  
    For Create a Record, Update a Record, and Log a Call action types, you can create a custom message that displays when the action executes successfully.
- **[Customize Actions with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.adding_actions_using_ple.htm&release=264.0.0&type=5)**  
    Use the page layout editor to customize which actions show up in Salesforce and in the Salesforce mobile app.
- **[Set Predefined Field Values for Quick Action Fields](https://help.salesforce.com/s/articleView?id=platform.predefined_field_values.htm&release=264.0.0&type=5)**  
    When you create actions, use predefined field values to set a value for a field. Predefined values can help ensure consistency and make it faster and easier for users to create records.
- **[Global Publisher Layouts](https://help.salesforce.com/s/articleView?id=platform.working_with_global_publisher_layouts.htm&release=264.0.0&type=5)**  
    Global publisher layouts determine the global actions that appear in the various Salesforce interfaces. In Salesforce Classic and Lightning Experience, these layouts customize the actions on global pages (like the Home page) and on the Chatter page. Lightning Experience also uses these layouts to populate the Global Actions menu. And in the Salesforce mobile app, these layouts drive the actions that appear in the action bar on the Feed and People pages. Global publisher layouts can include global actions only.
- **[Quick Actions and Record Types](https://help.salesforce.com/s/articleView?id=platform.actions_and_record_types.htm&release=264.0.0&type=5)**  
    Using record types in your organization can affect the availability of quick actions for your users.
- **[Actions Best Practices](https://help.salesforce.com/s/articleView?id=platform.actions_best_practices.htm&release=264.0.0&type=5)**  
    Use these tips as you set up actions.
- **[Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.actions_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when working with quick actions.
- **[Troubleshooting Actions](https://help.salesforce.com/s/articleView?id=platform.troubleshooting_publisher_actions.htm&release=264.0.0&type=5)**  
    Use these tips to help you solve problems that arise with actions.
- **[Action Limits and Limitations](https://help.salesforce.com/s/articleView?id=platform.actions_limitations.htm&release=264.0.0&type=5)**  
    Actions can work differently than you expect in certain situations and for different objects. Keep these limits and limitations in mind when working with actions.

#### See Also

- [Set Up Actions with Chatter Enabled](https://help.salesforce.com/s/articleView?id=platform.setting_up_actions.htm&release=264.0.0&type=5 "Global and object-specific actions enhance the Chatter experience for your users in Salesforce Classic and in the Salesforce app.")
- [Actions Best Practices](https://help.salesforce.com/s/articleView?id=platform.actions_best_practices.htm&release=264.0.0&type=5 "Use these tips as you set up actions.")
- [Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.actions_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with quick actions.")
- [Create Dynamic Actions in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_action.htm&language=en_US)