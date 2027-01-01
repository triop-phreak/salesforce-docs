---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 816a679cf7939548a51f566194260a166551aeb6617e970782b66c578845d762
title: How Actions Are Ordered in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_in_lex_ordering.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_in_lex_ordering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 507607c9b04dd9ad1ec9e926745ac99cd19257ea36932d1d15c4bb0d3cd341d1
description: In Lightning Experience, the actions on record pages are derived from the list of actions in the Salesforce Mobile and Lightning Experience Actions section of the page layout for that object. The same section on global publisher layouts determines the global actions that appear in the Global Actions menu.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# How Actions Are Ordered in Lightning Experience

In Lightning Experience, the actions on record pages are derived from the list of actions in the Salesforce Mobile and Lightning Experience Actions section of the page layout for that object. The same section on global publisher layouts determines the global actions that appear in the Global Actions menu.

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

If you haven’t customized the Salesforce Mobile and Lightning Experience Actions section of an object’s page layout, the quick actions that appear on the object’s record pages are derived from:

- The actions on the global publisher layout
- Standard and custom buttons in the buttons section of the object page layout

However, the order of the actions from the global page layout aren’t respected on those record pages.

When you click to override the predefined actions in the Salesforce Mobile and Lightning Experience Actions section, the custom buttons in the buttons section of the page layout aren’t automatically included in the action list. You must add the custom buttons as actions from the Mobile & Lightning Actions category in the palette.

After you customize the Salesforce Mobile and Lightning Experience Actions section of an object’s page layout, the actions in each section of the record page respect the ordering of its types of actions on the page layout. For example, actions in the page-level actions menu appear in the order that you configure them in the Salesforce Mobile and Lightning Experience Actions section on the page layout. And actions in the Chatter and Activity tabs reflect the order of the actions supported for those tabs on the page layout.

The Global Actions menu (![Global Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_global_actions_menu_icon.png)) in the Lightning Experience header displays all global quick actions from the Salesforce Mobile and Lightning Experience Actions section of the global publisher layout, except the standard Chatter actions Post, File, Poll, Link, Question, and Thanks.

#### See Also

- [Actions in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.actions_in_lex.htm&release=264.0.0&type=5 "In Lightning Experience, actions appear in the Global Actions menu in the header, on related lists, and on list view items. Actions also appear on a record page, in one of several places depending on the action’s type.")
- [Send Email Action Considerations for Cases](https://help.salesforce.com/s/articleView?id=case_interaction_send_email_quick_action_considerations.htm&language=en_US)
- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&release=264.0.0&type=5 "Quick actions enable users to do more in Salesforce and in the Salesforce mobile app. With custom quick actions, you can make your users’ navigation and workflow as smooth as possible by giving them convenient access to information that’s most important. For example, you can let users create or update records and log calls directly in their Chatter feed or from their mobile device.")
- [Create Dynamic Actions in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_action.htm&language=en_US)