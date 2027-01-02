---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52286f2554ac5c3b6dcfaf1bc92ae80a94883ed097a5875bef085740972b9885
title: TMF641 v4 Resource Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF641/tmf641_resource_mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/tmf641_resource_mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f7125a86e09b6264c891cdc1f2fb3f10d623fdac57ae23545e10a2667b81e70
products:
  - Communications
---
# TMF641 v4 Resource Mappings

These default mappings support the TMF641 v4 Service Order Management outbound API. Use them when you place, update, or retrieve service orders through the MuleSoft Direct integration.

## Assumptions

- The initiation of a request from Salesforce to the Mule application is implemented by the user.
- Create, update, and retrieve operations follow the TMF641 Service Order Management specification.
- A service order includes one or more service order items that describe the requested services.
- Processing the response from the external system is implemented by the user.
- The authentication mechanism used to connect to the Salesforce org is OAuth.

## Service Order Resource

The Service Order resource represents a request to fulfill one or more services. Related notifications can be managed for status changes on the order.

For the full payload schema and operation details, see the [Communications Cloud TM Forum API reference for TMF641](https://developer.salesforce.com/docs/industries/communications/references/tmf641?meta=Summary) and the [TMF641 integration asset on MuleSoft Exchange](https://anypoint.mulesoft.com/exchange/org.mule.examples/tmf641-service-order-impl/minor/1.0/).
