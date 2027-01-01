---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41f0e5197e3f0d794e0721e2b2e24cfc9297458136a5c508bd0bdaa3e512f24b
title: Bill AI Self-Service Usage More Accurately with Session-Based Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_bill_ai_self_service_usage_more_accurately_with_session_based_tracking.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bill_ai_self_service_usage_more_accurately_with_session_based_tracking.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60035ff4959731e03955731c8e2d93633caa680e0c908d232c2d3ecc6bf9f256
description: Get more accurate billing for AI powered Self Service activity by tracking usage per authenticated login session.This feature groups all AI interactions, like Knowledge Article Summary or Dynamic Q&A within a single session, providing usage reports that reflect how customers engage with Agentic Portal features.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Bill AI Self-Service Usage More Accurately with Session-Based Tracking

Get more accurate billing for AI powered Self Service activity by tracking usage per authenticated login session.This feature groups all AI interactions, like Knowledge Article Summary or Dynamic Q&A within a single session, providing usage reports that reflect how customers engage with Agentic Portal features.

**Where:** This change applies to Aura or LWR sites accessed through Lightning Experience and Salesforce Classic in Enterprise, Professional, Unlimited, and Developer editions.

**Who:** This feature is available to authenticated users working in orgs that use Customer Community, Customer Community Plus, Customer Community Login, Customer Community Plus Login, and the corresponding unlimited login variants. Users must have access to Agentic Portal capabilities, including AI Knowledge Article Summary and Dynamic Q&A.

**Why:** Agentic Portals introduce AI-driven features that are often used together in a single visit. Tracking usage at the session level gives you clearer consumption data, reduces noise in billing reports, and aligns with the broader Self-Service monetization strategy. You get transparent usage records, easier auditing, and greater accuracy when customers operate within contractual AI usage limits.

**How:** Session based usage tracking records AI feature activity for each authenticated login session. During a session, all AI interactions are collected and combined into a single usage record. Billing entries are created on a daily or configurable schedule and include session details and aggregated activity. Usage logs and reports provide visibility into feature consumption.