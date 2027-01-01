---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 884ac0580e1154139169a70d9153a8d7f435622a157e7ed1e954d9aa96bffe85
title: Turn Off Access to Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/lex_enable_users_disable_switcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.lex_enable_users_disable_switcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e866e9c2b748acb315fcc6de790c4737086b5817b62220ff47991946e249d966
description: Ready for some or all of your users to go all in on Lightning Experience? Keep them in the new interface by removing the option to switch back to Salesforce Classic.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Turn Off Access to Salesforce Classic

Ready for some or all of your users to go all in on Lightning Experience? Keep them in the new interface by removing the option to switch back to Salesforce Classic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

When you enable Lightning Experience, users with the Lightning Experience User permission automatically get the Switcher. The Switcher lets users move back and forth between the new and classic Salesforce interfaces. But you can remove the Switcher for designated users.

From Setup, create a permission set that includes the Hide Option to Switch to Salesforce Classic permission then assign the permission set to the desired users. Or, enable the permission in a custom profile to remove the Switcher from everyone in that profile.

![Hide Option to Switch to Salesforce Classic permission in profiles and permission sets](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/lex_hide_switcher_perm.png)

Users see Lightning Experience the next time they log in to Salesforce. They no longer see the **Switch to Salesforce Classic** link, which prevents them from leaving Lightning Experience.

Even if the Hide Option to Switch to Salesforce Classic permission set is assigned, admins with the Customize Application or Modify All Data user permission can use the Switcher to get to Salesforce Classic.

#### See Also

- [Gotchas If You Don’t Allow Users to Switch Between Lightning Experience and Salesforce Classic](https://help.salesforce.com/s/articleView?id=xcloud.lex_switching_prevented_considerations.htm&release=264.0.0&type=5 "If you want some of your users to go all in on Lightning Experience, you can remove the Switcher to keep them in the new interface. Here’s what to expect when you enable the Hide Option to Switch to Salesforce Classic permission.")
- [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&language=en_US)
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US)
- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&language=en_US)