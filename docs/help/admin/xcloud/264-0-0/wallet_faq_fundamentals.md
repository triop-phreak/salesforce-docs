---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 068d91322889aac253b39aa579822c4ef4111015d029755507394750c3feb398
title: "FAQ: Digital Wallet Fundamentals"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_faq_fundamentals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_faq_fundamentals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9daf40407bfee78b2209d7c3b614231d24134572a964bb9275a342e03da7962f
description: Learn how Digital Wallet works and how to interpret the information it provides.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# FAQ: Digital Wallet Fundamentals

Learn how Digital Wallet works and how to interpret the information it provides.

## How often does Digital Wallet refresh my consumption data?

Digital Wallet processes usage data in near real-time, typically updating multiple times per day. Most consumption data refreshes every few hours under normal conditions. Exact timing can vary because data flows from multiple distributed services across the Salesforce platform. Initial provisioning, contract changes, or new product enablement can take 24–48 hours to reflect fully.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_important.png)

Important Use Digital Wallet for operational monitoring, reporting, and observing consumption patterns over time. For official billing and payment decisions, always refer to your monthly statements and invoices. If the information in Digital Wallet differs from your invoice, your monthly statement is the definitive source of truth for consumption details.

The Last Processed timestamp indicates the most recent time Digital Wallet successfully processed new usage data for that specific product and associated consumption card. If the system refreshes but no new usage is recorded, the timestamp doesn’t change. In cases where the Last Processed timestamp is more than 48 hours old despite confirmed active usage, contact Salesforce Customer Support to investigate if a processing issue exists.

For more information:

Salesforce Help: [Monitor Usage for Consumption-Based Products in Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_monitor_usage.htm&release=264.0.0&type=5 "Digital Wallet Consumption Cards provides consumption information for monitoring and observing usage trends over time. It uses Data 360 core features to collect usage data from various services, process it in near real-time, and store the consumption records as data lake objects (DLOs). This architecture allows Digital Wallet to provide granular, unified tracking of consumption-based products, including Data 360, Agentforce, and more.")

## Why does Consumption Insights show gaps or no data for certain date ranges in the bar chart?

The homepage card summary (Credits Consumed and Credits Remaining) provides the latest and most reliable usage and balance snapshot. Data gaps in the bar chart can occur in several scenarios:

**Scenario 1: The product was recently enabled in Digital Wallet.**

When a product migrates to Digital Wallet, detailed daily charts only exist from the migration date forward. The homepage summary shows your correct cumulative totals, but daily breakdowns are empty for earlier dates.

**Scenario 2: Your org was recently provisioned.**

Data gaps are expected in new orgs in the first few days while initial data processing completes.

**Scenario 3: The lookback window extends beyond your contract start.**

Selecting "Last 90 Days" when your contract started 30 days ago means that there’s no data for the first 60 days.

**Scenario 4: A product feature is unmetered.**

Some features previously metered can become unmetered when you upgrade SKUs. With unmetered, no billing usage is recorded, so no data appears.

## What time zone does Digital Wallet use to display my data?

All usage and dates for consumption data are stored in Coordinated Universal Time (UTC) time, and then converted to your org’s default time zone when reported in Digital Wallet.

What this means:

- Your user profile is set to Pacific Time but your org’s default time zone is Eastern Time. In this case, Digital Wallet shows Eastern Time.
- Daily bars in consumption charts are bucketed by the org's calendar day.
- Your org changes its time zone setting. In this case, all Digital Wallet data realigns to the new time zone.

Although Digital Wallet uses the org’s time zone, time zone settings can vary across other Salesforce products. For example:

- If you use Developer Console to query the consumption data, it returns raw data in UTC.
- If you open Data Explorer to view consumption data, it shows usage data in the user’s time zone.