---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33e7b0a2fb01f1c7ea05a74dee7c9f0ad902a05d65eb715cf6575c1f7b0d7791
title: Unsubscribe Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_unsubscribe_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_unsubscribe_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3218938ee1387bb18f84292151d8133dad0eb6a2f62f4341888a678a4d418e38
description: Enterprise 2.0 admins can manage how their accounts handle business-level unsubscribes in Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Unsubscribe Settings

Enterprise 2.0 admins can manage how their accounts handle business-level unsubscribes in Email Studio.

Choose one of the two options under the Properties settings of a business unit:

- Subscribers will be unsubscribed from all business units in the Enterprise
- Subscribers will be unsubscribed from this business unit only

## Subscribers will be unsubscribed from all business units in the Enterprise

- If you unsubscribe the subscriber in the All Subscribers list at the business unit level via an Automation Studio import activity, the same subscriber is unsubscribed in the All Subscriber list at the enterprise level.
- If you activate the subscriber in the All Subscribers list at the business unit level via an Automation Studio import activity, the same subscriber is not activated at the business unit level. This behavior occurs because the subscriber is master unsubscribed in the All Subscriber list at the enterprise level.
- If you activate the subscriber in the All Subscribers list at the enterprise level via an Automation Studio import activity, the subscriber is not activated at the enterprise level. This behavior occurs because the subscriber is unsubscribed in the All Subscriber list at the business unit level. Activate the subscriber at the business unit level manually or with an import activity.

## Subscribers will be unsubscribed from this business unit only

- If you unsubscribe a subscriber in the All Subscribers list at the business unit level via an Automation Studio import activity, the subscriber is not unsubscribed in the All Subscriber list at the enterprise level.
- If you activate the subscriber in the All Subscribers list via an Automation Studio import activity at the business unit level, the subscriber is activated at the business unit level.