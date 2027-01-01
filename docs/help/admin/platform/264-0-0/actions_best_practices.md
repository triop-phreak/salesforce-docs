---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 982a8333532150155b29bb4caaa84bb36f74a6801b0c152e00652667298b6115
title: Actions Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e193c5c9c7766e2d477574ed5370fadf94a24485a440f2d14ba9ebbb9105130d
description: Use these tips as you set up actions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Actions Best Practices

Use these tips as you set up actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Actions available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Publisher available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Tips for Creating Actions

- Action labels longer than approximately 12–14 characters are shortened when they’re displayed in the Chatter publisher. Keep names short and descriptive.
- Give your actions task-oriented names that tell your users what they do. Use terms such as New, Create, Share, Update, or Import.
- Use the Description field to create notes for yourself about each action. Notes are especially useful if you’re creating several similar actions for different record types, for example. The description appears in the list of buttons, links, and actions for object-specific actions, or in the list of global actions, as well as on the detail page for the action. Your notes aren’t visible to users.
- When creating custom actions that are going to be displayed in the Chatter publisher, limit their height to 400 pixels so that they’re displayed correctly.

## Tips for Laying Out Actions

- When customizing action layouts, consider what your users do with them. Minimalism is key. Include only the fields that are necessary for them and for whomever handles the cases, calls, or records that result from those actions.
- To create a single-column layout, such as for display on mobile devices, add fields only in the left column.
- Use predefined field values to set standard values for common fields. For example, when you configure an action that lets users create opportunities, set Prospecting as the predefined value for the Stage field. All new opportunities users create through that action are automatically assigned to the prospecting stage. You can remove the Stage field from the action’s layout, because the field is going to be assigned a value automatically. If you set predefined values for fields on object records created through an action, you don’t need to add those fields to the action layout.
- To see how an action layout appears to different user profiles, use the **Preview As** button on the Action Layout Editor.

## Tips for Adding Actions to Publishers

- Because adding too many actions can cause the page to load slowly, we recommend including no more than nine actions total in each publisher, including any standard actions.
- In Salesforce Classic, if you include five or more actions in the actions section of a page layout, three are shown and the rest are added to the publisher’s **More** menu. If you include four or fewer actions, they’re all shown.
- In the Salesforce mobile app, the first three actions show up in the action bar, and the full set of actions are accessed by tapping ![Action Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/s1_actionbar_ellipsis_icon.png).

#### See Also

- [Quick Action Considerations](https://help.salesforce.com/s/articleView?id=platform.actions_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with quick actions.")
- [Troubleshooting Actions](https://help.salesforce.com/s/articleView?id=platform.troubleshooting_publisher_actions.htm&release=264.0.0&type=5 "Use these tips to help you solve problems that arise with actions.")
- [Set Up Actions with Chatter Enabled](https://help.salesforce.com/s/articleView?id=platform.setting_up_actions.htm&release=264.0.0&type=5 "Global and object-specific actions enhance the Chatter experience for your users in Salesforce Classic and in the Salesforce app.")
- [Create Dynamic Actions in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_action.htm&language=en_US)