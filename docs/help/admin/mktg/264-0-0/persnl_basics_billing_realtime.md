---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e7195464f5a1f7b43b484ff7a44200b600e0bbe9a592872ca911d9c882e1b33
title: Billable Usage Types for the Real-Time Personalization Add-On
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_basics_billing_realtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_billing_realtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 560f9a4d8c0b72e0bb3fa154edf003c4f5f9e7b23d47b9c8d508cd65686e4ff9
description: "Real-time services from Data 360 and Salesforce Personalization bill consumption based on monthly unique visitors (MUVs) and real-time interactions (RTIs). Credits for these two billing types are available as a single add-on: Real-Time Personalization - MUVs (100K)."
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Billable Usage Types for the Real-Time Personalization Add-On

Real-time services from Data 360 and Salesforce Personalization bill consumption based on monthly unique visitors (MUVs) and real-time interactions (RTIs). Credits for these two billing types are available as a single add-on: Real-Time Personalization - MUVs (100K).

Each pack of 100 thousand MUVs includes 25 million RTIs, and supports 250 interactions per active visitor on average. You can use these entitlements at any time over the life of your contract.

## Monthly Unique Visitors

The monthly unique visitor count represents the monthly number of active individuals, unified individuals, and accounts for each real-time data graph. A record is considered active when it's related to a profile or engagement object that gets updated through a real-time data source, such as Web or Mobile SDK, Server-Server API, or Ingestion API. A monthly unique visitor isn't counted when the record is updated through a streaming or batch mechanism.

In certain scenarios, records are counted more than one time:

- When you maintain multiple real-time data graphs across your org or data space, an active record is counted each time it appears. If you build two real-time data graphs on the same root object, such as Individual, a single active record is counted as two MUVs.
- When you build a real-time data graph based on Individual or Unified Individual objects, MUVs count only the individual or unified individual record ID. The calculation ignores any related records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_example.png)

Example Savah purchases 10 packs of MUVs and has 1 year left on the contract. The team has 12 months to initiate 250 million real-time interactions with their 1 million monthly unique visitors.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_example.png)

Example An anonymous visitor is tracked on your website on June 11. On June 28, they share information that identifies them as someone with an existing unified individual record. After reconciliation, the two records relate to the one unified individual ID. In June, these activities use two MUVs. In July, the updated unified record is counted as one MUV.

## Real-Time Interactions

A real-time interaction refers to any real-time event, profile API call, or personalization decision. The RTI count increases each time a real-time interaction is ingested by one of these methods:

- Web or Mobile SDK
- Server-to-Server endpoint
- Ingestion API
- Real-time profile API call
- Accelerated CRM record update or ingestion
- Personalization decision

Real-time interactions don't include batch processes, streaming, or activations. For a full breakdown of consumption, contact your account executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note

Consumption tracking for MUVs and RTIs is disabled for a limited time only. Customers who have purchased the Real-Time Personalization - MUVs (100K) add-on won't initially see any deprecation in credits in Digital Wallet for the MUV and RTI entitlement cards.

On or about February 2027, consumption tracking for MUVs and RTIs will be enabled for all customers. Salesforce reserves the right to adjust this timeline and enable consumption tracking at any time. Customers should monitor their Digital Wallet to track their entitlements.

## Requirements for MUV Billing

To apply the MUV billing for personalization activities across your production and sandbox orgs, deploy version 16 or later of the Personalization foundational data kit to each active Personalization data space.

You can verify which data kit you're using on the Salesforce Personalization Setup page. In the Deploy Foundational Data section, a data kit status indicates whether the data kit is up to date or needs updates.

![Deploy Foundational Data section shows Data Kit: Up to Date badge.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_muv_data_kit_status.png)

When an update is available, deploy the new data kit to one data space at a time. Select one data space and follow the prompts. See [Deploy Personalization Foundational Data](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_deploy_foundational_data.htm&language=en_US).

If you're moving to MUV billing from Flex Credits or Personalization credits, [push updated licenses](https://help.salesforce.com/s/articleView?id=xcloud.overview_licenses_and_sandbox.htm&type=5&language=en_US) to your linked sandbox orgs to use the updated consumption logic.