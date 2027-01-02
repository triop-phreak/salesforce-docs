---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4c7f21366214c37a898e7fef0dcfb8345fdc098821f64402ac9a32053e0d201
title: Chart Data Format
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/charting/pages-charting-overview-providing-data-format.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-charting-overview-providing-data-format.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f3f91501c0316b810f866264d59d3165eb92e8d442998786ae2bd442fea22fa
products:
  - Salesforce Platform
---

# Chart Data Format

Data provided to a Visualforce chart must meet some specific requirements. Every element in the data collection must contain all fields referenced in the `<apex:chart>` component hierarchy that is bound to that data source. If all fields aren’t provided, a client-side JavaScript error is thrown, which you can view in a JavaScript console such as Firebug.

Chart data provided by an Apex method should be a List of uniform objects. These objects can be simple wrappers, sObjects, or `AggregateResult` objects. Data fields can be made accessible as public member variables or properties.

Chart data provided by JavaScript methods should be a JavaScript array of arrays. Each inner array represents a record or data point. Data fields are made accessible as name: value pairs. See [Providing Chart Data via a JavaScript Array](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-charting-overview-providing-data-javascript-array.md) for an example.

**See Also**  


-   [Providing Chart Data via a JavaScript Array](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-charting-overview-providing-data-javascript-array.md)

