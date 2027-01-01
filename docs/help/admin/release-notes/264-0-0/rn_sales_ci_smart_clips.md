---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68543e0cbbce4c345914e479034be8314ccca730040601fb49f775371e4c50ae
title: Share Customer Praise from Recorded Calls with Smart Clips
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_ci_smart_clips.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_ci_smart_clips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d568804366ee7429c99a85762e207e934416f7f44f377cfc013e55fce35c02b
description: Automatically turn customer praise from recorded sales calls into short, shareable video clips. When Smart Clips detects praise in a recorded call, it generates a clip with the customer’s video, account name, transcript quote, and a link to the full call. Smart Clips then posts the clip to a Slack channel that your team follows.
products:
  - Cross Cloud
release: "264"
---
# Share Customer Praise from Recorded Calls with Smart Clips

Automatically turn customer praise from recorded sales calls into short, shareable video clips. When Smart Clips detects praise in a recorded call, it generates a clip with the customer’s video, account name, transcript quote, and a link to the full call. Smart Clips then posts the clip to a Slack channel that your team follows.

**Where:** This change applies to Lightning Experience with Enterprise, Performance, Unlimited, and Agentforce 1 Sales editions. Smart Clips requires Momentum with call recording enabled and a connected Slack org.

**When:** This feature is available in late November 2026.

**Why:** With clips delivered to Slack, your team can review customer praise without searching call records or watching complete recordings. Sales managers review real customer feedback, and sales reps learn from teammates’ clips and identify talk tracks and positioning that resonate with customers.

**How:** From Salesforce Go, navigate to the **Smart Clips** page under Features. As prerequisites, turn on Momentum and connect a Slack workspace to your Salesforce org. Then turn on **Smart Clips**.

![Smart clips setup page on Salesforce Go](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/smart-clips_go_setup.png)

To deliver clips, configure Wall of Love Clips (ready-to-use clip type that captures customer praise). Select a connected Slack workspace and an existing Slack channel, or create a Slack channel.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note In this release, Smart Clips supports delivery to public Slack channels only. Private channels are hidden from the channel selection list.

![Configure delivery channel for wall of love clips](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/smart_clips_delivery_channel.png)

#### See Also

- [_Salesforce Help:_ Smart Clips](https://help.salesforce.com/s/articleView?id=sales.mci_smart_clips.htm&language=en_US)