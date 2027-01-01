---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29504d8dabe67178925dde3c484507f34b9f0292d640e7cc855ec3acc66028e2
title: Prevent Callout Failures During External System Downtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_dro_reduce_callout_failure.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_reduce_callout_failure.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 711298af2ffdd2c6ef72ecb0a3bd8a31311303aac6691548cd1dafac6025a9a1
description: Configure callout fulfillment steps to stop execution automatically when the external system is under maintenance. This configurable offline support puts the steps on hold to prevent fatal failures. Callout steps on hold appear on the fulfillment plan for fulfillment operators and managers to track and act on.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Prevent Callout Failures During External System Downtime

Configure callout fulfillment steps to stop execution automatically when the external system is under maintenance. This configurable offline support puts the steps on hold to prevent fatal failures. Callout steps on hold appear on the fulfillment plan for fulfillment operators and managers to track and act on.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** Turn on the Future Dated Steps setting. Configure Off-hold Callout Limit with the maximum number of callout steps that can transition from an on-hold state to a ready or scheduled state per minute. Dynamic Revenue Orchestration puts callout steps on hold if the associated integration definition is inactive. When the integration definition becomes active, the steps are released in batches based on the execution limit.

#### See Also

- [_Salesforce Help_: Fulfillment Step Types](https://help.salesforce.com/s/articleView?id=ind.fulfillment_step_types.htm&language=en_US)