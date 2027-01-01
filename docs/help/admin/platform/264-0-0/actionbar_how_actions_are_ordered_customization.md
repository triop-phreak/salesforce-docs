---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23b6b667b7b499624f58944c400257ab08eb52f9bdc6611217e83f9c9eb186c0
title: How Actions Are Ordered in the Salesforce Mobile App Action Bar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actionbar_how_actions_are_ordered_customization.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actionbar_how_actions_are_ordered_customization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 153f47617de4c6946ce9b6bacccdd466f516326884b12e48e848a03ecc43162b
description: The Salesforce Mobile and Lightning Experience Actions section of a page layout and global publisher layout drives which actions appear in the Salesforce mobile app action bar. You can also customize the order of quick actions, productivity actions, and standard and custom buttons that are available as actions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# How Actions Are Ordered in the Salesforce Mobile App Action Bar

The Salesforce Mobile and Lightning Experience Actions section of a page layout and global publisher layout drives which actions appear in the Salesforce mobile app action bar. You can also customize the order of quick actions, productivity actions, and standard and custom buttons that are available as actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, <strong>Database.com</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

If you customize the Salesforce Mobile and Lightning Experience Actions section of a layout, the mobile app reflects your customizations.

If you customize the Quick Actions in the Salesforce Classic Publisher section but not the Salesforce mobile app section, the actions in the mobile app action bar are a combination of the ones in the Quick Actions in the Salesforce Classic Publisher section plus any standard or custom buttons present on the page layout.

When you click to override the predefined actions in the Salesforce Mobile and Lightning Experience Actions section, the custom buttons in the buttons section of the page layout aren’t automatically included in the action list. Add the custom buttons as actions from the Mobile & Lightning Actions category in the palette.

If neither section is customized, the action bar inherits a default set of actions predefined by Salesforce. The sets of actions differ between objects based on the most common or typical activities required for each object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note You can enable dynamic actions for custom object record pages for the Salesforce mobile app. When you enable dynamic actions, you assign actions in the Lightning App Builder instead of the page layout and apply filters to control when and where actions appear for users. You can assign the same dynamic actions for desktop and mobile, or assign a different set of dynamic actions for mobile.

#### See Also

- [How Predefined Actions Are Ordered in the Salesforce Mobile App Action Bar and List Item Actions](https://help.salesforce.com/s/articleView?id=platform.actionbar_how_actions_are_ordered.htm&release=264.0.0&type=5 "Your org’s page layouts and publisher layouts control the order in which actions appear in the Salesforce mobile app action bar and list item actions. If you don’t customize the actions in the action bar on a page layout or global publisher layout, Salesforce predefines the location of key actions.")
- [Salesforce Mobile App Action Bar](https://help.salesforce.com/s/articleView?id=platform.actionbar_overview.htm&release=264.0.0&type=5 "The productivity actions, standard and custom record buttons, and quick actions appear in the action bar and the action menu.")
- [Considerations for Actions in the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=platform.actionbar_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when you configure actions for use in the Salesforce mobile app.")