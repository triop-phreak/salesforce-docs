---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 209f563147634b5eff6089c40723c015abe124e2fcd7f007be8cec85e01a8409
title: Validate Notification Delivery and Accuracy Before Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_it_srvcs_notif_reduce_errors_with_notif_preview_before_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_notif_reduce_errors_with_notif_preview_before_activation.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 914155e2ebe6149a4f38a6e31e8c90949150df7164b7a019fd61c0e56b43c271
description: Test your notifications against sample records before activation to make sure that they reach the right recipients through the correct channels. Validate how notifications render across selected channels so they’re accurate and complete. Verifying your configuration helps you avoid errors, reduce rework, and keep notifications ready for production use.
products:
  - Cross Cloud
release: "262"
---
# Validate Notification Delivery and Accuracy Before Activation

Test your notifications against sample records before activation to make sure that they reach the right recipients through the correct channels. Validate how notifications render across selected channels so they’re accurate and complete. Verifying your configuration helps you avoid errors, reduce rework, and keep notifications ready for production use.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service.

**Who:** To create and manage notifications, you need the Notifications Designer permission set.

**How:** From Setup, go to **Multi-channel Notifications**. Open or create a notification and click **Test Notification**. Select a sample record, choose your channels, and specify recipients. Click **Send Test** to preview the notification and verify how it's delivered across selected channels.