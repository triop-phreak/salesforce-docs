---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c48a5216c876f3b957438e0e7399fd262421d446b98968b6b4f360714765eae9
title: Protect Quote and Order Consistency with a UI Loader for Asynchronous Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_ui_loader_asynchronous_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_ui_loader_asynchronous_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 587b0f17fd24cd68c98abfe72914e28847480fa34009c3bf14a3ce80ed1833c3
description: Show a blocking loader on quote and order pages while asynchronous bulk processing is running. Users get immediate visual feedback that quote or order data is being updated, including when processing starts in another browser tab, session, or source, such as an agent or API call. Blocking interactions during processing helps prevent conflicting edits and partial states. The loader activates through a platform event that you configure, requiring no changes to your data model.
products:
  - Cross Cloud
release: "264"
---
# Protect Quote and Order Consistency with a UI Loader for Asynchronous Processes

Show a blocking loader on quote and order pages while asynchronous bulk processing is running. Users get immediate visual feedback that quote or order data is being updated, including when processing starts in another browser tab, session, or source, such as an agent or API call. Blocking interactions during processing helps prevent conflicting edits and partial states. The loader activates through a platform event that you configure, requiring no changes to your data model.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** In CPQ Configuration Setup, set the value of `ESMUILoaderEnabled` to `true`.