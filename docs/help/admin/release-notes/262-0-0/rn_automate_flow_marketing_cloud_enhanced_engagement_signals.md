---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90b83907fd78f5aa7aade4231914b986dcbee919a66817d7887b0602c0837f43
title: Add More Contact Points and Related DMOs to Event-Triggered Flows with Enhanced Engagement Signals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_marketing_cloud_enhanced_engagement_signals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_enhanced_engagement_signals.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65ff4b5368878a7283c0932f6a7882f713abec02dbf2c0ef35b193ec79ceeda0
description: Now you can specify SMS and WhatsApp contact points in your flows. When creating engagement signals, you can also specify a profile data model object (DMO) instead of only engagement DMOs. Profile DMOs give you direct access to an individual’s data in a flow. Optionally add a related object and reference its fields to define the engagement signal or use filters. For example, create a flow that triggers after a customer makes an order, and then include related order item information with a filter that fires only if the spend exceeds a certain amount
products:
  - Cross Cloud
release: "262"
---
# Add More Contact Points and Related DMOs to Event-Triggered Flows with Enhanced Engagement Signals

Now you can specify SMS and WhatsApp contact points in your flows. When creating engagement signals, you can also specify a profile data model object (DMO) instead of only engagement DMOs. Profile DMOs give you direct access to an individual’s data in a flow. Optionally add a related object and reference its fields to define the engagement signal or use filters. For example, create a flow that triggers after a customer makes an order, and then include related order item information with a filter that fires only if the spend exceeds a certain amount

**Where:** This change applies to Lightning Experience in Marketing Cloud Growth and Marketing Cloud Advanced editions.

**How:** When creating an engagement signal, you can now optionally specify a related object, like a profile or engagement DMO. After specifying a related object, you can reference up to 10 of the related object’s fields to define the engagement signal or to use for filtering. When setting filters, you can use operators like not equal to, greater than, and less than.

![Engagement signal creation with a related object selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_marketing_cloud_enhanced_engagement_signals.png)