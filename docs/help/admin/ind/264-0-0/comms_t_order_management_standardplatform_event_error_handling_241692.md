---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b7d7e602ec0ccbbf649b9d3c729530e1a3a716974d3df9a9eca8930a724263f
title: "Order Management Standard: Platform Event Error Handling"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_management_standardplatform_event_error_handling_241692.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_standardplatform_event_error_handling_241692.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e2f182f780987293cd2bd772c9b55a829df30e819b5c55b8aa42e2b671da3b4
description: In Platform Event mode, when items are throttled, or ready without being in the Event Queue, Order Management takes the actions described here.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Management Standard: Platform Event Error Handling

In Platform Event mode, when items are throttled, or ready without being in the Event Queue, Order Management takes the actions described here.

- Throttled: This happens when resources aren't available, or when Salesforce allowances are exceeded. One, or both, of the following errors is returned.
    
    - **LIMIT\_EXCEEDED**: The number of published platform event messages exceeded the hourly publishing limit or the test limit for event messages published from an Apex test context.
    - **PLATFORM\_EVENT\_PUBLISHING\_UNAVAILABLE**: Publishing of platform event messages failed due to a service being temporarily unavailable. Try again later.
    
    Throttled items are held without being processed for a set time. You can change this set time in XOMSetup > OrchestrationRecoveryWaitPeriodMins.
- READY but not in Event Queue: EventBus.publish (Ready items) succeeded but the internal engine in Salesforce failed to place a message in the queue. This can happen if Kafka (which is used to store messages) is down.
    
    OM retries the operation