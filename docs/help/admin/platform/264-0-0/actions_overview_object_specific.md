---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b23c3babf92263db54209a40eec92da12029ef9de3090ece9f9288f03e6c3a4a
title: Object-Specific Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_overview_object_specific.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_overview_object_specific.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34626323d2e0adebb3099040095bf0dfab009f1d0ba24676b521ff2c8a0d4476
description: Object-specific actions let users quickly create or update records, log calls, send emails, and more, in the context of a particular object.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Object-Specific Actions

Object-specific actions let users quickly create or update records, log calls, send emails, and more, in the context of a particular object.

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

For example, you add an object-specific action on the Account object that creates contacts. If a user creates a contact with that action on the detail page for the Acme account, that new contact is associated with Acme.

Object-specific actions are only available on page layouts for that object. For example, you can add the New Group Member action only to the group publisher layout.

When a user creates a record by using an object-specific create action, a feed item for that record appears:

- In the feed for the record on which the new record was created
- As the first entry in the feed for the new record
- In the Chatter feed of the user who created the record
- In the user profile feed for the user who created the record
- In the Chatter feed of any users who follow the record on which the record was created
- In the Chatter feed of any users who, through custom triggers or auto-follow rules for new records, automatically follow the new record

There are several types of object-specific quick actions.

- Page-based quick actions are object-specific and use a "Quick Action Page" type of Lightning page to define their layout. You configure the fields, sections, visibility rules, and layout that users see when they trigger the action in the Lightning App Builder.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note
    
    Page-based quick actions and quick action pages is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.
- Object-specific Create a Record actions create records that are associated with related records.
- Object-specific Log a Call actions let users enter notes about calls, meetings, or other interactions that are related to a specific record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Make sure that you have only one Log A Call action on your page layout, If there are multiple Log a Call actions, Salesforce mobile app users see the Task layout when they click **Call** on their mobile devices. The required and editable fields from the layout can appear in a different order.
- Object-specific Update a Record actions make it easy for users to edit records. You can define the fields that are available for update.
- Object-specific custom actions invoke Lightning components, flows, Visualforce pages, or canvas apps that let users interact with or create records that have a relationship to an object record. The Visualforce page for an object-specific custom action must include the standard controller for the relevant object. For example, use the standard contact controller to create a custom action that lets users import a contact’s Twitter profile and add that information to a contact record.
- Object-specific Send Email actions, available only on cases, give users access to a simplified version of the Case Feed Email action in the Salesforce mobile app. You can use the case-specific Send Email action in Salesforce Classic, Lightning Experience, and the Salesforce mobile app.

## Supported Objects

When you create an object-specific action, you can choose as a target object an event, a task, or any object that has a parent-child or lookup relationship to the host object. You can’t choose Quote as a target object from Opportunity. However, you can still create quotes from an opportunity by going to the opportunity’s Quotes related list and clicking **New**.

You can create object-specific actions on many objects, including:

- Account
- Campaign
- Case
- Contact
- ContentNote
- Custom objects
- Group
- Lead
- Opportunity

- **[Create Object-Specific Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&release=264.0.0&type=5)**  
    Object-specific actions let users create records with automatic relationships to other records, make updates to specific records, and interact with records in ways that you define.

#### See Also

- [Global Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview_global.htm&release=264.0.0&type=5 "You can add global quick actions to almost any page that supports actions. Use global actions to let users log call details, create or update records, or send email, all without leaving the page they’re on. Global create actions enable users to create object records, but the new record has no direct relationship with other records.")
- [Actions With and Without Chatter](https://help.salesforce.com/s/articleView?id=platform.actions_with_or_without_chatter.htm&release=264.0.0&type=5 "Use actions regardless of whether Chatter or actions in the publisher are enabled.")
- [Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.actions_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with quick actions.")
- [Create a Page-Based Quick Action (Beta)](https://help.salesforce.com/s/articleView?id=platform.page_based_quick_action_create.htm&release=264.0.0&type=5 "Page-based quick actions are object-specific and use a \"Quick Action Page\" type of Lightning page to define their layout. You configure the fields, sections, visibility rules, and layout that users see when they trigger the action in the Lightning App Builder.")
- [Send Email Action Considerations for Cases](https://help.salesforce.com/s/articleView?id=case_interaction_send_email_quick_action_considerations.htm&language=en_US)
- [Create Dynamic Actions in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_action.htm&language=en_US)