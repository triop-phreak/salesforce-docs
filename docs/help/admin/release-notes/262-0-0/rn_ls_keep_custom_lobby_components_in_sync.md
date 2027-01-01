---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8d630b1561dfaa039c78eb070772c29d6e75a89322444be8124132fc724a8d4
title: Keep Custom Lobby Components in Sync with Territory Selections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ls_keep_custom_lobby_components_in_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ls_keep_custom_lobby_components_in_sync.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea2003c6f1147676d1c22876c069b28844938cd7643e7c5a71947677c8d9458b
description: Maintain data accuracy in the Lobby Management dashboard now that custom components can be updated when a greeter changes the active service territory. Salesforce Scheduler now publishes a default Lightning Message Service (LMS) message that keeps waitlists, appointments, and custom data views consistent. Previously, custom components had no standardized way to detect a territory change.
products:
  - Cross Cloud
release: "262"
---
# Keep Custom Lobby Components in Sync with Territory Selections

Maintain data accuracy in the Lobby Management dashboard now that custom components can be updated when a greeter changes the active service territory. Salesforce Scheduler now publishes a default Lightning Message Service (LMS) message that keeps waitlists, appointments, and custom data views consistent. Previously, custom components had no standardized way to detect a territory change.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Salesforce Scheduler enabled.

#### See Also

- [_Salesforce Help_: Subscribe to Lobby Management Greeter Dashboard Events](https://help.salesforce.com/s/articleView?id=platform.ls_lobby_management_greeter_dashboard_message_channel.htm&type=5&language=en_US)