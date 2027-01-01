---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fe375468a48f8d2770fb37755b5517723c999ab17314d152abe88be545ac6fa
title: EventBusSubscriber Object’s Position and Tip Fields Are Being Deprecated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_api_eventbussubscriber.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_eventbussubscriber.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e09f2b8f25bf37428d90ac4338127fde2113426a6d48920367de56fca4b994d
description: The EventBusSubscriber object’s Position and Tip fields are being deprecated. They are being replaced with the new fields LastProcessed and LastPublished. The field type is changing from int to string in order to handle large replay IDs. We recommend updating your code to use LastProcessed and LastPublished to avoid issues when the replay ID exceeds the maximum integer size.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# EventBusSubscriber Object’s Position and Tip Fields Are Being Deprecated

The EventBusSubscriber object’s Position and Tip fields are being deprecated. They are being replaced with the new fields LastProcessed and LastPublished. The field type is changing from int to string in order to handle large replay IDs. We recommend updating your code to use LastProcessed and LastPublished to avoid issues when the replay ID exceeds the maximum integer size.

**Where:** This change is available in Developer, Enterprise, Performance, and Unlimited editions.