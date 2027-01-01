---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de482a8760a731d4ec92ae58f641ee359c96b05d002214f41de7ffb673ed68d6
title: Things to Know About Journey Builder Triggered Send
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_triggered_send_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_triggered_send_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f48d2133046fab821a3a091fa5c9d9220bbdb9b3103b7dcd62b85b8f88c53a69
description: When you create a Journey Builder email, a triggered send is created automatically. Activating the journey creates the triggered send definition that the journey’s email activity uses.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Things to Know About Journey Builder Triggered Send

When you create a Journey Builder email, a triggered send is created automatically. Activating the journey creates the triggered send definition that the journey’s email activity uses.

When you create a journey version, the previous triggered send continues to run. Activating a new version defines a new triggered send. Also, you can stop the triggered send that is associated with a Journey Builder email activity. You can modify the email’s content, then restart the triggered send to re-enable sending within the journey. The triggered send name is a system-generated value and can’t be modified. If an external key isn’t provided at the time of creation, the system adds a key.

#### See Also

- [Update an Email Activity in a Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_an_email_in_a_running_journey.htm&release=264.0.0&type=5 "Edit an email in a running journey.")