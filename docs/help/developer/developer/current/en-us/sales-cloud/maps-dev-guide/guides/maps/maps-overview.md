---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45cb65e969186d10f9db0e01beb1416aa7a2c110d2b69126e7f8a16dbf4918f1
title: Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/maps-dev-guide/guides/maps/maps-overview.md
canonical_url: https://developer.salesforce.com/docs/sales/maps-dev-guide/guide/maps-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1d6b88f4e5c5d6a10985118ad9aef476ef7d55984ff34f80b801e37e99babb9
products:
  - Salesforce Maps
---

# Overview

Get your sales and service teams to spend more time building customer relationships and less time on the road when you fine-tune your Salesforce Maps implementation using Apex. For example, return estimated travel distances and times between locations, get geographical coordinates for addresses, and retrieve geometric data for areas and perimeters.

## API Performance Considerations and Guidelines

If your processes rely heavily on the API, you can experience decreased performance and server errors. Apex methods don’t count against org API limits.

|Server Error|Potential Resolution|
|------------|--------------------|
|(5xx) or throttling|Retry your requests.<br/>For better flow control, you can implement an exponential back-off algorithm. Such algorithms use progressively longer wait times between retries for consecutive error responses. Implement a maximum delay interval and a maximum number of retries.<br/>You can base those maximums on performed operations and other local factors, such as throughput capacities or request throttling.|
|(4xx)|Revise your requests to correct any problems before trying again.|

**See Also**  


-   [*Salesforce Help:* Salesforce Maps](https://help.salesforce.com/articleView?id=sales.salesforce_maps_intro.htm&type=5)
-   [*Apex Developer Guide*](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_dev_guide.htm)

