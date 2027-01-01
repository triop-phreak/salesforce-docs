---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8336b8afc50d61fbfd73ac76c32b987ca8a3da7935cad83f8675f4570a15ae4b
title: Alert Salesforce to Potential High Usage Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/availability_alert_salesforce_to_potential_high_usage_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.availability_alert_salesforce_to_potential_high_usage_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35c8ff825d047853ee6eb623c9e219a0cf2f9df4e90da306ff3465196fca7be1
description: Communicate and work with Salesforce to prepare for increased use in your org.
products:
  - Cross Cloud
release: "264"
---
# Alert Salesforce to Potential High Usage Events

Communicate and work with Salesforce to prepare for increased use in your org.

Salesforce uses a multi-tenant architecture, which means that multiple customers are supported on a database instance. Customers of all sizes have access to a shared pool of processing capacity, data storage, and product features. To protect these shared resources, Salesforce enforces limitations, such as governor limits, to prevent overuse while providing flexibility if a customer needs additional capacity during one-off usage spikes. However, unexpected surges in processing capacity can impact not only your own org’s performance, but also the performance of other tenants sharing your instance.

- Contact Salesforce as soon as possible if you anticipate a significant usage increase.
    
    Common examples include rolling out a Salesforce implementation to a significant number of users or during a holiday campaign and promotional event. Salesforce can help estimate the server capacity and resourcing needs and then determine if any additional action is required. For example, temporarily adjusting governor limits or migrating your org to an instance with additional capacity are common solutions.
- If you have the [Signature Success Plan](https://www.salesforce.com/services/success-plans/overview/signature-success-plans/), work with the Salesforce Signature team to prepare for high usage events as part of the Key Events Management offering.

#### See Also

- [_Salesforce Architects_: Platform Multitenant Architecture](https://architect.salesforce.com/fundamentals/platform-multitenant-architecture/blogs/2020/09/performance-testing-on-the-lightning-platform)
- [_Knowledge Article_: Prepare for a Key Event with a Salesforce Signature Success Plan](https://help.salesforce.com/s/articleView?id=000393054&type=1&language=en_US)