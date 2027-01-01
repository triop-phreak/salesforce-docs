---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2612ec1459aabefe5e4ffb2094c08030a729f4dd278581f87c9ad2f344e9bc
title: Route Referrals to Specialists with Referral Assignment Engines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_referral_management_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_referral_management_assignment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74f409e2f6f135b84a4d9cf5c6c8571e5956e20765cc4b10a4ba9fe57aee2ea8
description: Increase conversion rates and reduce client handoff friction by creating referral assignment rules tailored to your organization’s operational needs. Use Key‐Value‐Based Assignment for direct field‐level matching, or choose Expression Set‐Based Assignment to evaluate multiple conditions. Switch engines as your business scales without losing existing rules.
products:
  - Cross Cloud
release: "264"
---
# Route Referrals to Specialists with Referral Assignment Engines

Increase conversion rates and reduce client handoff friction by creating referral assignment rules tailored to your organization’s operational needs. Use Key‐Value‐Based Assignment for direct field‐level matching, or choose Expression Set‐Based Assignment to evaluate multiple conditions. Switch engines as your business scales without losing existing rules.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited Editions with Agentforce Financial Services (formerly Financial Services Cloud).

**Why:** Referral routing requirements vary as organizations expand their product lines and client tiers. For simple, direct matching on field criteria, such as referral type or estimated value, use Key‐Value‐Based Assignment. For complex scenarios, such as routing that combines asset thresholds, territory rules, and team capacity, use Expression Set‐Based Assignment. You can match routing complexity to your organization’s operational goals, and you can upgrade your routing logic without re-creating saved rules.

**How:** From Setup, in the Quick Find box, enter Intelligent Referral Management, and select **Intelligent Referral Management**. Click **Referral Assignment Rules**, select a referral assignment engine, and create a rule.

#### See Also

- [_Salesforce Help:_ Set Up Referral Assignment Rules](https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_setup_assignment_rules.htm&language=en_US)