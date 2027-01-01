---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e99e8ba2e668e206f67470dff67a41e79f8f1850426221e32d02b3726d461ed
title: Action Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 209d35f31085e8ed7db7bb89285594c553ca2746fc5b53622fa5e366d2568a13
description: There are several categories of actions, such as standard Chatter actions, default actions, mobile smart actions, custom actions, and productivity actions. The types of actions that you see depend on the age and configuration of your org.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Action Types

There are several categories of actions, such as standard Chatter actions, default actions, mobile smart actions, custom actions, and productivity actions. The types of actions that you see depend on the age and configuration of your org.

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

Which actions are available in the full Salesforce site depends on whether your org has Chatter, feed tracking, and actions in the publisher enabled. Actions in the Salesforce mobile app don’t rely on whether Chatter or actions in the publisher are enabled. For how Chatter enablement affects action visibility, see [Actions With and Without Chatter](https://help.salesforce.com/s/articleView?id=platform.actions_with_or_without_chatter.htm&release=264.0.0&type=5 "Use actions regardless of whether Chatter or actions in the publisher are enabled.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

- **[Standard Chatter Actions](https://help.salesforce.com/s/articleView?id=platform.actions_chatter_actions.htm&release=264.0.0&type=5)**  
    Standard Chatter actions are available only when Chatter is enabled. The standard Chatter actions are Post, Poll, Question, and Announcements (groups only). Salesforce Classic standard actions also include File, Link, and Thanks (WDC). Standard actions are supported in both the full Salesforce site and in the Salesforce mobile app.
- **[Default Actions](https://help.salesforce.com/s/articleView?id=platform.default_actions_overview.htm&release=264.0.0&type=5)**  
    Default actions are sets of predefined actions to get you and your users started using actions in your org. Add default actions to publisher layouts to make them available to your users in the full Salesforce site and the action bar in the Salesforce mobile app.
- **[Mobile Smart Actions](https://help.salesforce.com/s/articleView?id=platform.smart_actions_overview.htm&release=264.0.0&type=5)**  
    Mobile smart actions are a set of preconfigured quick actions. They’re available for account, case, contact, lead, and opportunity pages and on the global publisher layout in the Salesforce mobile app. You can use them to set up quick actions for mobile users with little effort.
- **[Productivity Actions](https://help.salesforce.com/s/articleView?id=platform.actions_productivity_actions.htm&release=264.0.0&type=5)**  
    Productivity actions are predefined and attached to a limited set of objects. Productivity actions include Send Email, Call, Map, View Website, and Read News. Except for the Call action, you can’t edit productivity actions.
- **[Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&release=264.0.0&type=5)**  
    Quick actions enable users to do more in Salesforce and in the Salesforce mobile app. With custom quick actions, you can make your users’ navigation and workflow as smooth as possible by giving them convenient access to information that’s most important. For example, you can let users create or update records and log calls directly in their Chatter feed or from their mobile device.
- **[Mass Quick Actions](https://help.salesforce.com/s/articleView?id=platform.mass_quick_actions.htm&release=264.0.0&type=5)**  
    With mass quick actions, users can create or update up to 100 records from a list view or related list. Users can select one record in the list to update only that record, or multiple records to perform bulk updates. To help users understand the changes they’re making, the action window includes a Fields to update section when users update more than one record.
- **[Actions in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.actions_in_lex.htm&release=264.0.0&type=5)**  
    In Lightning Experience, actions appear in the Global Actions menu in the header, on related lists, and on list view items. Actions also appear on a record page, in one of several places depending on the action’s type.
- **[Salesforce Mobile App Action Bar](https://help.salesforce.com/s/articleView?id=platform.actionbar_overview.htm&release=264.0.0&type=5)**  
    The productivity actions, standard and custom record buttons, and quick actions appear in the action bar and the action menu.