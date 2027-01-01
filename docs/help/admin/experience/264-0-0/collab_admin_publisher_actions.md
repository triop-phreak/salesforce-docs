---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f91acb1766a7778aadf523d0fb91a2b59098df481be926cf8e098284ea9e29f9
title: Publisher Actions and Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_publisher_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_publisher_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a8156bb759325ca31c825f634c68256ad6312afcdbd78b64a4bc13d6f553654
description: Actions add functionality to the Chatter Publisher in Salesforce Classic. Actions let your users do more in Salesforce across all devices.
products:
  - Experiences
release: "264"
---
# Publisher Actions and Layouts

Actions add functionality to the Chatter Publisher in Salesforce Classic. Actions let your users do more in Salesforce across all devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

Actions are all about productivity. Actions let users accomplish things with fewer clicks, fewer fields, and ultimately less time spent. Actions are especially useful in the Salesforce app, because it makes it easy to create and edit records with a simple, mobile-optimized interface. By default, the Chatter publisher includes the standard actions Post, File, Link, Poll, and Question.

![Chatter publisher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_publisher_blank.png)

Actions appear in the action bar, its associated action menu, and as list-item actions.

![Salesforce app action bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/s1_actionbar.png)

There are several categories of actions, like standard actions, nonstandard actions, default actions, mobile smart actions, custom actions, and productivity actions.

- Standard actions: Standard actions are actions that are automatically added to the publisher when Chatter is enabled—such as Post, File, Link, and Poll. You can customize the order in which these actions appear in the publisher, but you can’t edit their properties.
- Nonstandard actions: Nonstandard actions are actions that you create and customize yourself.
- Default actions: Default actions are predefined actions provided by Salesforce. To make them available to your users, add them to the Chatter publisher layout.
- Mobile smart actions: Mobile smart actions are a set of preconfigured actions, just like default actions. Mobile smart actions let users create records directly in the feed.
- Custom actions: Custom actions are Visualforce pages or canvas apps with functionality that you define. For example, you can create a custom action so that users can write comments that are longer than 5000 characters.
- Productivity actions: Salesforce predefines productivity actions. They are attached to account, contact, event, lead, user, and user profile objects. You can’t edit or delete productivity actions.

To customize the publisher with actions or change the order of actions, first enable actions in the publisher. Enable actions in Setup on the Chatter Settings page.