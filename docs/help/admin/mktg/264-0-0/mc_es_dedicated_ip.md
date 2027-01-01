---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af9e7191aefd9f09804ce4a37a2cf2ead7ec9f9b875b809d6b69bb1647e4704a
title: Dedicated IP Addresses in Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_dedicated_ip.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_dedicated_ip.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 368a0bb602dc530b357450864f5fb6cded9e3d84a5834ddc1f7fcd36ef6961c1
description: Assign a unique IP address to your account and manage your own sending reputation in Email Studio. When your send volume is high enough that your sending reputation is hard to control in a shared IP pool, consider using a dedicated IP address.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Dedicated IP Addresses in Email Studio

Assign a unique IP address to your account and manage your own sending reputation in Email Studio. When your send volume is high enough that your sending reputation is hard to control in a shared IP pool, consider using a dedicated IP address.

Examine the impact of using a dedicated IP to decide if using one or more is the best choice.

- To use a dedicated IP, your send volume must be great enough to maintain a positive or neutral reputation with email providers.
- Dedicated IPs are sharable across accounts as long as the accounts are hosted in the same stack.
- Under some conditions, clients can use more than one dedicated IP address for their account. For example, accounts with a high send volume can separate transactional email from commercial email by using separate dedicated IP addresses for each. Only senders that typically send more than 2.5 million emails per day need more than one dedicated IP address.
- You can’t transfer a non-Marketing Cloud Engagement platform IP address to use for Marketing Cloud email sends.
- Senders must warm a dedicated IP address after it’s received so that total control of the sending reputation lies with the sender.
- When using a dedicated IP, send a minimum of 100,000 emails per month per IP to keep the IP warm. Failing to do so can result in suboptimal delivery and can cause problems such as deferrals, bulk folder placement, or blocking of your email messages.
- If you’re sending more than 250,000 emails per month from a single account, use a dedicated IP address. An account that continually sends a volume higher than this threshold using a shared IP address is subject to remediation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Users who send 1 billion or more emails annually are advised to discuss dedicated IPs, the potential need for custom sending SLAs, and dedicated Message Transfer Agents (MTAs) with their account executive.