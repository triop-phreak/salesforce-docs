---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3315651c346b37cd3bf40b7f38068e41b53cad34093341e9795db0f9fd8e58c0
title: Replace Inbox and Deleted Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_replace_inbox_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_replace_inbox_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 123c82a53659802e01cbe07fcff016775775aa53a7a18ad820bf1de6563d5726
description: When you send an Inbox message, you can use the Replace Inbox feature to overwrite an existing Inbox message on the user’s device. Here’s an example of what happens when a user is deleted or removed from the source audience in between message sends.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Replace Inbox and Deleted Contacts

When you send an Inbox message, you can use the Replace Inbox feature to overwrite an existing Inbox message on the user’s device. Here’s an example of what happens when a user is deleted or removed from the source audience in between message sends.

On the first day, you send an Inbox message to your customer audience Loyal Customers. The next time you send a message to the same audience using Replace Inbox, the new message replaces the first message.

If a user is deleted or leaves the audience data source between the first and second message, the first message is deleted instead.