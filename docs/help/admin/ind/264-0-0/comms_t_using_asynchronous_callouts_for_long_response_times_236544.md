---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1f106a8774500ca645761e3e970f33711f17f0018bf1accc34fe9c7f2242e42
title: Using Asynchronous Callouts for Long Response Times
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_using_asynchronous_callouts_for_long_response_times_236544.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_using_asynchronous_callouts_for_long_response_times_236544.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7857a3e6256a974314fa9ec8636c0778afd64248c79876f33f245d8b5efb6c5
description: Asynchronous callouts are used when an external fulfillment system isn't expected to respond immediately.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Using Asynchronous Callouts for Long Response Times

Asynchronous callouts are used when an external fulfillment system isn't expected to respond immediately.

When the fulfillment system can't respond fast enough, or when the response arrives after long periods of time, it means that the standard synchronous callout mechanism cannot be used. You can implement the asynchronous callout with a sequence of two orchestration items - a callout followed by a push event. However, Order Management also has built-in support for asynchronous callouts.

The following describes how to configure asynchronous callouts in your Orchestration Plan Definition.

## Defining the Asynchronous Interface

To use the asynchronous callouts, configure a system interface that uses the correct implementation:

1. Go to Systems and select the system to use the asynchronous callout.
2. Create a new system interface and configure it to use the _XOMAsyncSystemInterface_ implementation. In the following example, Async System Interface is created within the Callout Mocker system.
    
    ![An example of an async system interface using the Callout Mocker system.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_async_system_interface.png)

## Processing the Response Asynchronously

One of the benefits of using asynchronous callouts is that you also get the opportunity to process the response, which is received asynchronously, through DataRaptor. To process the response, make sure you are adding the Async Vlocity DataRaptor Bundle field to the layout because the field is not displayed out of the box, and use the field to configure the DataRaptor that will process the response.

Once the response has been posted, Order Management marks the item complete and continues the orchestration.

- **[Defining the Callout](https://help.salesforce.com/s/articleView?id=ind.comms_t_defining_the_callout_236565.htm&release=264.0.0&type=5)**  
    Now, you are ready to use the new implementation in your orchestration item.