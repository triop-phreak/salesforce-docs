---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74efa5b2ccd2196f2c6c18e6936958b9118b95c01cd7b3d2d2f9deb22e0abdc4
title: Reach Customers by Direct Mail with a New Activation Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_direct_mail_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_direct_mail_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be5583a9d09344e1a6e4f31aca9d6b009c45e0852c1bcee02fec1f6e0c9620db
description: Activate postal addresses from Data 360 by selecting Direct Mail as a contact point. You can now use the Add Attributes button to select the specific Contact Point Address attributes you want to include so you can run physical-mail and omni-channel campaigns. The Add Attributes feature applies to all contact point channels.
products:
  - Cross Cloud
release: "264"
---
# Reach Customers by Direct Mail with a New Activation Channel

Activate postal addresses from Data 360 by selecting Direct Mail as a contact point. You can now use the Add Attributes button to select the specific Contact Point Address attributes you want to include so you can run physical-mail and omni-channel campaigns. The Add Attributes feature applies to all contact point channels.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in November 2026.

**Why:** You can select Direct Mail as a first-class contact point channel when you create or edit an activation. Direct Mail is backed by the Contact Point Address data model object (DMO). Instead of including every mapped Contact Point Address attribute automatically, you can now select the specific attributes you want to add to the contact point channel using the new **Add Attributes** button. Each selected attribute is sent as its own column, so you can support the address formats your campaigns require. Combine Direct Mail with Email, SMS, or WhatsApp for omni-channel journeys. You can’t combine Direct Mail with Mobile Push.

#### See Also

- [_Salesforce Help_: Contact Points and Source Priority Order](https://help.salesforce.com/s/articleView?id=data.c360_a_contact_points.htm&type=5&language=en_US)
- [_Salesforce Help_: Unified Individual for Activation Membership](https://help.salesforce.com/s/articleView?id=data.c360_a_unified_profile_activation.htm&type=5&language=en_US)