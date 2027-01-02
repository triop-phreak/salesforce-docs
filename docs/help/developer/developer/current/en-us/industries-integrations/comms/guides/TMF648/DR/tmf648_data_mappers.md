---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22c76f63534028126956f3dda19a8e60b0f0cd39617075025af55f1da6add9cd
title: Data Raptors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF648/DR/tmf648_data_mappers.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/tmf648_data_mappers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d433907425033647008c7219bf562749c0f7c1d24cf49fc740e7987bb8934ecd
products:
  - Communications
---
# Data Raptors

Integration Procedures use Data Raptor transformations to convert the TMF format to specific mappings that can be extended.
You can use Data Raptors on the GET and POST methods of the Quote resource:

In case of additional mappings, you can configure the IPs without modifying the code.  
**Note:** You can extend only the root resources and not the sub-resources.

To create additional mappings, extend the following Data Raptors:

- [TMFTMForumTransformQuoteRequest](https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformQuoteRequest.md)
- [TMFTMForumTransformQuoteResponse](https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformQuoteResponse.md)
- [TMFTMForumTransformCreateQuoteRequest](https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformCreateQuoteRequest.md)
