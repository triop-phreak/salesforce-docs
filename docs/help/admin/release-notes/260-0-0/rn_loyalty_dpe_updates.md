---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 944b5f2c68c964cedb405ba96cea3eccde79b040df62d975685858f063a9510d
title: Standardize Point Expiration by Using Current Date
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_loyalty_dpe_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_dpe_updates.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98e98880ca0a5bf4c630b3dc9639564912c32cf2b3fec4a964eff14f101209ad
description: Standardize your point expiration processes by using real-time calculations with a capability to check whether the run date for a Data Processing Engine definition is in the future. The future run date is automatically replaced with the current date.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Standardize Point Expiration by Using Current Date

Standardize your point expiration processes by using real-time calculations with a capability to check whether the run date for a Data Processing Engine definition is in the future. The future run date is automatically replaced with the current date.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**Why:** These enhanced Data Processing Engine definition templates now verify the run date.

- Reset Qualifying Points
- Expire Fixed Non-Qualifying Points
- Expire Activity Based Non-Qualifying Points
- Expire Fixed Non-Qualifying Points Using Aggregated Expiration Ledgers
- Expire Non-Qualifying Points Using Traceability Loyalty Ledgers
- Expire Fixed Non-Qualifying Points Using Aggregation Ledgers and Trace Ledgers

**How:** To get the latest updates, replace the existing Data Processing Engine definition templates with the enhanced templates.

#### See Also

- [_Salesforce Help_: Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=xcloud.data_processing_engine_jobs.htm&type=5&language=en_US)
- [_Salesforce Help_: Consolidation of Fixed-Type, Non-Qualifying Points for Expiration](https://help.salesforce.com/s/articleView?id=xcloud.consolidated_fixed_non_qualifying_points.htm&type=5&language=en_US)