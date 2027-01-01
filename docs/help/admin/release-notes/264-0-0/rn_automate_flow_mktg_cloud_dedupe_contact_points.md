---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aa60be1a27ad4d81084ccd338ddfbfe3c15090f07fa74959c64a8617f9f7013
title: Prevent Duplicate Email Sends with Contact Point Deduplication in Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_mktg_cloud_dedupe_contact_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_mktg_cloud_dedupe_contact_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eaed23fe284808b5720620d743ce45ed8a2fb939dc6b1b7431423502ecf5ac7e
description: A flow checks for duplicate contact points before each Send Email Message action in batch-based flow types. Each email address receives only 1 message within a time frame that you specify. Deduplication includes a lookback window that you control, so Flow still catches contact points that arrive on different schedules.
products:
  - Cross Cloud
release: "264"
---
# Prevent Duplicate Email Sends with Contact Point Deduplication in Flow

A flow checks for duplicate contact points before each Send Email Message action in batch-based flow types. Each email address receives only 1 message within a time frame that you specify. Deduplication includes a lookback window that you control, so Flow still catches contact points that arrive on different schedules.

**Where:** This change applies to Lightning Experience in Starter, Foundations, Marketing Cloud Growth, and Marketing Cloud Advanced editions. It's available for the Audience, Automation Event-Triggered, On-Demand, Activation-Triggered, and Broadcast flow types.

**Why:** Previously, flows sent an email for every occurrence of a contact point, even when multiple individuals shared the same email address. Now, flows log each individual and contact point that it suppresses during the time frame that you specify. This log gives you a transparent view of who the flow skipped when you review your send results.

**How:** On the start node of a flow, **De-duplication Email Message Sends** is on by default for new flows. You can manually turn it on for existing flows. Set a time frame to control how far back Flow looks for duplicate contact points before each send.