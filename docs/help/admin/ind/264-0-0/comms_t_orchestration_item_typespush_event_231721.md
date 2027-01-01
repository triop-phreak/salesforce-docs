---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 206431bf0f0e9e117d4daadd4ddedb6625a6b82f120db4af1fd8c4a30937bd83
title: "Orchestration Item Types: Push Event"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_orchestration_item_typespush_event_231721.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_typespush_event_231721.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79667bc8aed807149accca45b1220949d72959421a5e9e83517df6a78b866bac
description: A push event is an orchestration item that temporarily stops the fulfillment process when an external system or Salesforce user makes a specific change to an associated OLI (Order Line item) or FRL (Fulfillment Request Line).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Orchestration Item Types: Push Event

A push event is an orchestration item that temporarily stops the fulfillment process when an external system or Salesforce user makes a specific change to an associated OLI (Order Line item) or FRL (Fulfillment Request Line).

See [Orchestration Item Associations to Fulfillment Request Lines and Order Items](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_associations_to_fulfillment_request_lines_and_orderitems_231900.htm&release=264.0.0&type=5 "If an orchestration plan definition is associated with a technical product, its orchestration items are associated with a fulfillment request line. If an orchestration plan definition is associated with a commercial product, its orchestration items are associated with an order line item.").

When the OLI or FRL change is made, a trigger checks associated push events, and compares the change with the event condition configuration. If the event condition evaluates to TRUE, the push event completes and the fulfillment process resumes.

## Push Event Timeouts

Timeouts for Push Events are supported in OM Plus, but not OM Standard.

Push Event orchestration item definitions provide a maximum timeout, given in milliseconds. The maximum allowable timeout value is 999,999,999,999 milliseconds.

## Postpone Push Event Evaluation

To postpone the push event evaluation from trigger execution, go to **Custom Settings** > **XOM Setup** and set OrchestrationPushEventTransaction to true. The push event is published in a new platform event (OrchestrationEvent) and is evaluated as part of a separate process.