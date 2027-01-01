---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b967ef189f5751f8296204e414a9c2ecafb532748148001274221a183726aa53
title: Standard Chatter Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/actions_chatter_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.actions_chatter_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9d0e6fe6a7ad3d1e6a1ebf6b4dfba1d085597d6a2f3ffe8fb250ad39a732ce3
description: Standard Chatter actions are available only when Chatter is enabled. The standard Chatter actions are Post, Poll, Question, and Announcements (groups only). Salesforce Classic standard actions also include File, Link, and Thanks (WDC). Standard actions are supported in both the full Salesforce site and in the Salesforce mobile app.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Standard Chatter Actions

Standard Chatter actions are available only when Chatter is enabled. The standard Chatter actions are Post, Poll, Question, and Announcements (groups only). Salesforce Classic standard actions also include File, Link, and Thanks (WDC). Standard actions are supported in both the full Salesforce site and in the Salesforce mobile app.

You can customize the order in which standard Chatter actions appear, but you can’t edit their properties. To see standard Chatter actions on an object, the object must have feed tracking enabled.

Only standard Chatter actions appear on the user profile page, regardless of which actions are assigned to the User Page Layout or the global publisher layout. Similarly, only standard Chatter actions appear on reports, regardless of which other actions are assigned to the global publisher layout.

Which actions are available in the full Salesforce site depends on whether your org has Chatter, feed tracking, and actions in the publisher enabled. Actions in the Salesforce mobile app don’t rely on whether Chatter or actions in the publisher are enabled. For how Chatter enablement affects action visibility, see [Actions With and Without Chatter](https://help.salesforce.com/s/articleView?id=platform.actions_with_or_without_chatter.htm&release=264.0.0&type=5 "Use actions regardless of whether Chatter or actions in the publisher are enabled.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).