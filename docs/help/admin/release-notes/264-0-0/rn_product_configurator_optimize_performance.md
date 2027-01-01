---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c38832e06bc4648e08e520419aa1ecf2ebb860ff84572761b60e1786194e0ffa
title: Optimize Performance for Revenue Management (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_product_configurator_optimize_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_optimize_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ca909434b26932c43c8453557d214415bd10fa6e60518ba89510efa4c93e9af
description: This update optimizes the Configuration API to speed up processing times in Product Configurator. Enable the test run in a sandbox environment to confirm that the optimizations work with your setup. This update is available starting in Winter ’27.
products:
  - Cross Cloud
release: "264"
---
# Optimize Performance for Revenue Management (Release Update)

This update optimizes the Configuration API to speed up processing times in Product Configurator. Enable the test run in a sandbox environment to confirm that the optimizations work with your setup. This update is available starting in Winter ’27.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**When:** Salesforce enforces this update in Summer ’27. The update is opt-in until the enforcement date. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your instance, and click the maintenance tab.

**Why:** Product Configurator delivers faster response times for key flows, such as launching the configurator, updating attributes or quantities on configured products, and adding or removing options during bundle configurations. The inputs, outputs, and behavior of the configuration flows are unchanged. Only the performance is improved, particularly in high-volume transaction scenarios.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates**. For Optimize Performance for Revenue Management, follow the testing and activation steps.

The change is an opt-in release update with Test Run support, so you can validate against your existing workflows in a sandbox org and enable the update in production when you're ready. If you encounter issues, disable the test run to revert to the previous implementation. Report any issues to Salesforce Customer Support before the enforcement date.