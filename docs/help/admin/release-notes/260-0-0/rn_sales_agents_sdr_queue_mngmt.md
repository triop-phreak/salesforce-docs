---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 718d9c5126192a858ec7aceb956e17023f9ed0be039e0110de22d49c43dd9574
title: Scale Up Lead Nurturing Activity with Automatic Limit Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sales_agents_sdr_queue_mngmt.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_agents_sdr_queue_mngmt.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36e4e04fcf80d387d15fd9c948bc167e1eb4a62c87e5091ba8ce034aab57cfce
description: Agentforce now manages the Lead Nurturing prospect outreach queue automatically so that agents can nurture large numbers of prospects simultaneously while respecting email send and LLM request limits.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Scale Up Lead Nurturing Activity with Automatic Limit Management

Agentforce now manages the Lead Nurturing prospect outreach queue automatically so that agents can nurture large numbers of prospects simultaneously while respecting email send and LLM request limits.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Sales Cloud and the Agentforce Lead Nurturing add-on. Setup for agents is available on the desktop site.

**Why:** Previously there was a maximum number of prospects assignments per day. Now, users can keep adding prospects while Agentforce manages the queue automatically. The queue gives highest priority to reply emails, then intro emails and nudges.