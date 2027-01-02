---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14fa1a43124743796434d733333b9057edb0dba22c35bb98d7bfd4b8e75807ab
title: Data Mappers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF622/DR/tmf622_data_mappers.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/tmf622_data_mappers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ad930be7f27fc11096a35ea3f7ebb3dcce8281ce00abf678d1f5521e7216ecf
products:
  - Communications
---
# Data Mappers

Integration Procedures use Data Mapper transformations to convert the TMF format to specific mappings that can be extended.
You can use Data Mappers on the GET method of the Product Order resource:

In case of additional mappings, you can configure the IPs without modifying the code.  
**Note:** You can extend only the root resources and not the sub-resources.

To create additional mappings, extend the following Data Mappers:

- [TMFTMForumGetProductOrderOutputTransform](https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumGetProductOrderOutputTransform.md)
- [TMFTMForumTransformProductOrderRequest](https://developer.salesforce.com/docs/industries/communications/guide/TMFTMForumTransformProductOrderRequest.md)
