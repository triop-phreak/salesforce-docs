---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1b987f946725241b34a7ea5d4601a5883bc3d696ad9e2dd8ad5d211a5985261
title: Troubleshooting Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/troubleshooting_publisher_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.troubleshooting_publisher_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: deebf2e36edcb1dc920cb430ac1ce866e0433a167f3e57c86bdbd31cae00c39e
description: Use these tips to help you solve problems that arise with actions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Troubleshooting Actions

Use these tips to help you solve problems that arise with actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## I don’t see feeds on record detail pages for a certain object.

Feeds appear only for objects for which you’ve enabled feed tracking.

## I see the feed on a record detail page, but I don’t see a publisher.

If there are no actions in the Quick Actions in the Salesforce Classic Publisher section on a page layout, the publisher in Salesforce Classic doesn't appear. Add at least one action to the page layout for the publisher to appear.

## I can create actions, but I can’t add them to publishers.

[Enable actions in the publisher](https://help.salesforce.com/s/articleView?id=platform.enabling_actions.htm&release=264.0.0&type=5 "Enabling actions in the publisher lets you add actions that you’ve created to the Chatter publisher. Actions appear on the Home page, on the Chatter tab, in Chatter groups, and on record detail pages.") to add nonstandard actions to publishers in Salesforce Classic.

## I’m using Internet Explorer 10 and all the actions I’ve created appear in the publisher with the same icon, even though the actions are for different types of objects.

Internet Explorer version 10 doesn’t support the techniques Salesforce uses to show icons that correspond to the type of object an action is associated with. Consider using Chrome, Firefox, Safari, or an earlier version of Internet Explorer.

## I’ve added an action to a page layout, but a user assigned to the profile that uses that page layout can’t see the action.

Be sure that the user has both Read and Edit permissions on the action’s relationship field. The relationship field is the field that’s automatically populated on the target object when a user creates a record using an action. For example, for an action on a case that lets users create child cases, the default relationship field is Parent Case. To be sure that users can see the Create Child Case action, check that they have both Read and Edit permissions on the Parent Case field.

## I don’t see a relationship field on my global create actions.

Relationship fields apply only to object-specific create actions, not to global actions.

## I don’t see some of the actions in my Chatter groups.

Which actions you see depends on your role in the group, the type of group, and how your administrator has configured the publisher layout for groups. Chatter groups without customers display the global publisher layout by default, unless you override it with a customized group publisher layout. In Chatter groups that allow customers, the publisher displays standard actions only, such as Post, File, Link, and Poll.

## I see an error when I select a custom create account action from a person account.

Although your administrator can add the custom create account action to the page layout, this action isn’t supported for person accounts.

#### See Also

- [Actions Best Practices](https://help.salesforce.com/s/articleView?id=platform.actions_best_practices.htm&release=264.0.0&type=5 "Use these tips as you set up actions.")
- [Set Up Actions with Chatter Enabled](https://help.salesforce.com/s/articleView?id=platform.setting_up_actions.htm&release=264.0.0&type=5 "Global and object-specific actions enhance the Chatter experience for your users in Salesforce Classic and in the Salesforce app.")