---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f0b6301f18dc6511473b27bced3ae1dc6d3fa9c0950eed1b4e5170fc67fe8f2
title: Track Financial Deals in Business Relationship Plans to Meet Revenue Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_brp_track_financial_deals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_brp_track_financial_deals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e623b2c28f583f0a32924975e236e80e06c4fa80a3546a58cc32ac3b3436a571
description: Eliminate manual updates to account plan objectives — financial deals now sync automatically so you always have an accurate view of progress toward your revenue goals.
products:
  - Cross Cloud
release: "264"
---
# Track Financial Deals in Business Relationship Plans to Meet Revenue Goals

Eliminate manual updates to account plan objectives — financial deals now sync automatically so you always have an accurate view of progress toward your revenue goals.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Agentforce Financial Services (formerly Financial Services Cloud) and Deal Management enabled.

**Why:** Previously, tracking financial deal progress against account objectives required manual updates, creating lag and risk of inaccurate reporting. This change automates that sync so measures always reflect current deal stages. As deals move through stages like prospecting, negotiation, and closed-won, the current value updates automatically so your measure always reflects the latest progress toward your objective.

**How:** For admins: From the **Account Plans** page in Setup, create and activate calculation definitions (rules that determine how financial deal data maps to an objective measure).

For financial advisors and relationship managers: Open an account record page and create an account plan. On the **Objectives** tab, create an objective and add a measure by selecting a calculation definition, specifying a target value, and selecting related financial deals.

#### See Also

- [_Salesforce Help_: Business Relationship Plan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan.htm&language=en_US)