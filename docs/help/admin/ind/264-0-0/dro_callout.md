---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3808643376dfa3de284faafcc52307002c88dc057048b14fb2f59b1ab93ab955
title: Callout Fulfillment Step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_callout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_callout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 040b5f71d64eafc0fbbbe8d415047a62cdc3ef12e32e09893ed9c709adbfd40c
description: When fulfilling orders, Dynamic Revenue Orchestrator (DRO) might need to communicate with external systems. A callout handles that communication.
products:
  - Revenue Cloud
release: "264"
---
# Callout Fulfillment Step

When fulfilling orders, Dynamic Revenue Orchestrator (DRO) might need to communicate with external systems. A callout handles that communication.

In the fulfillment step, enter the name of the fallout queue that the step is assigned to if it fails, and the name of the integration definition to launch when the callout runs.

A callout can work synchronously or asynchronously:

- Synchronous: The callout expects an almost immediate response.
- Asynchronous: The callout expects HTTP code `202` after you place a request. The callout moves to the In Progress state while it waits for a response.

See [Create an Integration Definition](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_integration_definitions.htm&language=en_US).

Use the provider adaptors to generate request payloads from step sources. You can also customize the adaptors. See [Callouts in Dynamic Revenue Orchestrator](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/dynamic_revenue_orchestrator_callouts_overview.htm).

To prevent a fatal failure in a callout step when an associated external system is under maintenance deactivate the associated integration definition to put the step is on hold.

- Turn on the Future Dated Steps setting.
- Use the Off-hold Callout Limit setting to define the maximum number of callout steps that can transition from an on-hold state to a ready or scheduled state per minute. This setting controls the batch size when held steps are released after the external system becomes available.

DRO puts the callout step on hold if the associated integration definition is inactive. Callout steps on hold appear on the fulfillment plan so that fulfillment operators and reps can track and act on them. When the integration definition becomes active, the callout steps are released in batches based on the Off-hold Callout Limit setting.