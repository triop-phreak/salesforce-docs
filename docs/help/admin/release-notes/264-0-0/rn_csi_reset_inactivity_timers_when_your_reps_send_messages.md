---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f27face862afbef02c657c6da5285c312480ebb8fed4dfca4501e18ab77c9db
title: Reset Inactivity Timers When Your Reps Send Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_csi_reset_inactivity_timers_when_your_reps_send_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_csi_reset_inactivity_timers_when_your_reps_send_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94d7f2638dfabb01aabc5069565bf6c8ba959b8208663ae680e965032d3088ba
description: Keep messaging sessions open while your reps are actively engaged with customers. Inactivity timers now reset to their configured values each time a rep sends a message. If the timer is set to 10 minutes, every rep message sets it back to 10 minutes. When a customer sends a message, the timer is cleared completely so the session isn’t marked inactive while waiting on the rep. Previously, only a customer’s response affected inactivity timers, so a session could time out while a rep was still working on a reply.
products:
  - Cross Cloud
release: "264"
---
# Reset Inactivity Timers When Your Reps Send Messages

Keep messaging sessions open while your reps are actively engaged with customers. Inactivity timers now reset to their configured values each time a rep sends a message. If the timer is set to 10 minutes, every rep message sets it back to 10 minutes. When a customer sends a message, the timer is cleared completely so the session isn’t marked inactive while waiting on the rep. Previously, only a customer’s response affected inactivity timers, so a session could time out while a rep was still working on a reply.

**Where:** This change applies to Enhanced Chat and Enhanced Messaging channels. [View Required Editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US).

**How:** In Setup, search for Messaging Settings and select **Messaging Settings**. Select the channel for which you want to enable this feature. In the channel settings, in the **Customer Inactivity** panel select the **Rep messages reset customer's inactivity timer** checkbox . Inactivity timers continue to restart as expected whenever a customer replies.

![The Rep messages reset customer's inactivity timer checkbox in the Customer Inactivity panel.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_csi_rep_messages_reset_customers_inactivity_timer.png)