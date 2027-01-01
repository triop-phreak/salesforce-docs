---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58938f6d1f3b646d6e6b17ab33a4f69454306c22932850b4b4566efbfd8787c7
title: Fine-Tune Push Notifications with Header Controls, Custom Sound, and iOS Badging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_push_header_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_push_header_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ca85b4b96b441fb7f75d8d968b725176cc8f641e8a605567846f683b46ae746
description: Set delivery and display options, such as time to live, delivery priority, collapse key, and interruption level, for each push notification that you send from a flow. Select a custom sound and update the badge count on the iOS app icon. Admins decide which options marketers can use.
products:
  - Cross Cloud
release: "264"
---
# Fine-Tune Push Notifications with Header Controls, Custom Sound, and iOS Badging

Set delivery and display options, such as time to live, delivery priority, collapse key, and interruption level, for each push notification that you send from a flow. Select a custom sound and update the badge count on the iOS app icon. Admins decide which options marketers can use.

**Where**: Marketing Cloud Advanced and higher editions. Some options apply only to iOS or only to Android, as noted in the flow.

**Why**: With push header controls, custom sound, and badging, you can:

- Keep time-sensitive offers from arriving after they expire by setting time to live and delivery priority.
- Replace an outdated notification that hasn't been delivered yet with the latest one, such as for order status or delivery times, by entering a collapse key.
- Stack related iOS notifications under one thread in the Notification Center and on the lock screen by entering a thread ID.
- Control how a notification interrupts iOS users with an interruption level, and rank it in the iOS Scheduled Summary with a relevance score.
- Play a custom sound when a notification arrives.
- Update the badge count on the iOS app icon when a notification arrives.

#### See Also

- [_Salesforce Help:_ Send Push Notification Message Marketing Flow Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_mobile_app_message.htm&type=5&language=en_US)