---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e390ce1c537b85311f270aed7aae67c16d19477b9a0071331ccc9a9690fd8f1
title: Switch Languages with Tabs in the Messaging Composer for Real-Time Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_csi_switch_languages_with_tabs_in_the_messaging_composer_for_real_time_translation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_csi_switch_languages_with_tabs_in_the_messaging_composer_for_real_time_translation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c90ac255aff38a112879e67dec2eb0537f7865c54355b53aaec5196e176737d7
description: The messaging composer now shows one text area at a time when Real-Time Translation is on. Use the tabs to switch between your language and the customer's language. Previously, both text areas appeared at the same time. This update improves keyboard and screen reader accessibility.
products:
  - Cross Cloud
release: "264"
---
# Switch Languages with Tabs in the Messaging Composer for Real-Time Translation

The messaging composer now shows one text area at a time when Real-Time Translation is on. Use the tabs to switch between your language and the customer's language. Previously, both text areas appeared at the same time. This update improves keyboard and screen reader accessibility.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions. You must turn on Real-Time Translation for Enhanced Chat and Enhanced Messaging.

**How:** In the Service Console, open a Messaging conversation. When Real-Time Translation is on, two tabs appear above the text area. Select your language tab to type the reply. Select the customer’s language tab to review the translation that is sent. Only the selected tab’s text area is shown. The **Send** button now shows the language the message is sent in, such as **Send in Spanish**.

![Tab view for real-time translation in messaging composer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_csi_translation_tabs_in_messaging_composer.png)