---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ae83293dfabfff0a62e4d3396962d23c75925f75eae144550c16fca9953f8b5
title: Global Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_overview_global.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_overview_global.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94a0bfd50a75340db6147a412a839716a6662f80f6c51c0123accee2e99373fc
description: You can add global quick actions to almost any page that supports actions. Use global actions to let users log call details, create or update records, or send email, all without leaving the page they’re on. Global create actions enable users to create object records, but the new record has no direct relationship with other records.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Global Quick Actions

You can add global quick actions to almost any page that supports actions. Use global actions to let users log call details, create or update records, or send email, all without leaving the page they’re on. Global create actions enable users to create object records, but the new record has no direct relationship with other records.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Global quick actions aren’t context-aware, so fields can’t be populated with information from the current page. Instead, add the appropriate quick action to a page to specify predefined fields.

Global actions live on a special layout of their own, known as the global publisher layout. The layout isn’t associated with an object, and it populates the global actions menu in Lightning Experience. Users can access the global actions menu by clicking ![Global Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_global_actions_menu_icon.png) in the Salesforce header.

Check out this video to see how global actions work.

If an object page layout isn’t customized with actions, the actions on those object record pages are inherited from the global publisher layout.

You can do lots of different things with global quick actions.

- To let users send emails from anywhere in Lightning Experience, add a Send Email action to the global layout. Add a Send Email action to any page layout for objects that are enabled for activities. Global Send Email actions are supported only in Lightning Experience. You can’t add a global Send Email action to the Cases layout or use the action with cases.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note To let users send emails from anywhere in Lightning Experience, keep a Send Email action on the global publisher layout, in the Salesforce Mobile and Lightning Experience Actions section.
- To let users record call details, add Log a Call actions to global layouts. For example, users can log calls from global pages in Salesforce Classic, such as the Home page and the Chatter tab, or in the Salesforce mobile app from the Feed or Groups pages. In Lightning Experience, Log a Call actions on global layouts display in the Global Actions menu.
    
    If you have multiple Log a Call actions and use simpler task forms on the Salesforce mobile app, mobile users see the first valid Log a Call action listed for the mobile publisher layout.
- Use a Visualforce page, Lightning component, or a canvas app to create global custom actions for tasks that don’t require users to use records that have a relationship to a specific object. Canvas apps that you want to use as custom actions require Publisher as a location. Visualforce pages that you want to use as global custom actions can’t use standard controllers. For example, you want a custom action that lets users enter a street address and see a map, the local time, and the local weather. For this action, create a Visualforce page that doesn’t use any of the standard controllers, and add it as a custom global action.
- You can also use a global Create a Record quick action to enable your Salesforce for Outlook users to create records directly from the Salesforce side panel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

- Chatter groups with customers don’t support global create, log a call, or custom actions and display only standard Chatter actions, such as Post, File, Link, and Poll.
- Actions to create records for an object that is the detail object in a master-detail relationship must be object-specific, not global.

## Supported Objects for Create Actions

You can create global actions to let users create many kinds of records, including:

- Account
- Asset
- Badge
- Campaign
- Case
- Contact
- Contract
- Custom objects
- Event (without invitees)
- Goal
- Group
- Knowledge object
- Lead
- Note
- Opportunity
- Orders
- Person Account
- Question
- Reward
- Task
- Work Order

- **[Create Global Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_global_actions.htm&release=264.0.0&type=5)**  
    You can add global actions to any page that supports actions, like the Home page, the Chatter tab, object pages, and custom Lightning app pages. For example, add a Log a Call action to global layouts so users can record call details right from a Chatter thread.

#### See Also

- [Object-Specific Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_object_specific.htm&release=264.0.0&type=5 "Object-specific actions let users quickly create or update records, log calls, send emails, and more, in the context of a particular object.")
- [Actions With and Without Chatter](https://help.salesforce.com/s/articleView?id=platform.actions_with_or_without_chatter.htm&release=264.0.0&type=5 "Use actions regardless of whether Chatter or actions in the publisher are enabled.")
- [Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.actions_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with quick actions.")
- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&release=264.0.0&type=5 "Quick actions enable users to do more in Salesforce and in the Salesforce mobile app. With custom quick actions, you can make your users’ navigation and workflow as smooth as possible by giving them convenient access to information that’s most important. For example, you can let users create or update records and log calls directly in their Chatter feed or from their mobile device.")
- [Create Dynamic Actions in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_action.htm&language=en_US)