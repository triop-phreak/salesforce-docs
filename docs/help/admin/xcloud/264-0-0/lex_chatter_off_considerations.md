---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2722f83d897432f71fa2a5c2d86a6be5692a1305f1a75e9628059311728d83d6
title: What to Expect in Lightning Experience If Chatter Is Turned Off
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/lex_chatter_off_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.lex_chatter_off_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ba18b3a0f850337bb7e109cad297b45ea942674904f18eaa016d9c54827997a
description: If your organization doesn’t use Chatter, some features of the Lightning Experience interface aren’t available. Learn how Lightning Experience changes, and see if you’re losing functionality that you’d rather not live without.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# What to Expect in Lightning Experience If Chatter Is Turned Off

If your organization doesn’t use Chatter, some features of the Lightning Experience interface aren’t available. Learn how Lightning Experience changes, and see if you’re losing functionality that you’d rather not live without.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Chatter is available in Lightning Experience in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

If you turn off Chatter for your entire organization, or if you use permission sets to turn off Chatter for a subset of users:

- Feeds, topics, groups, and recommendations aren’t available.
- User profiles are still available, but feeds and groups aren’t available on profiles.
- The Chatter tab isn’t available on records.
- Users can’t follow records or other users.
- If you turn off Chatter in Salesforce Classic, global search is also turned off. If you turn off Chatter in Lightning Experience, global search stays on.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note In Lightning Experience, most objects don't show a Chatter tab unless Feed Tracking is enabled for the object. Exceptions are Group, Site, and User objects, which show a Chatter tab regardless of whether Feed Tracking is enabled for them.