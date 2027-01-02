---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04fa91a970a882a354a55305164c0fc5e82bf6a0cdd9841f127194f6f4ffa818
title: TMF645 v4 Resource Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF645/tmf645_resource_mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/tmf645_resource_mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5a7b11fd295966d4d133db52ca328d8fb9be8589477b46fc500331a7cbfd16d
products:
  - Communications
---
# TMF645 v4 Resource Mappings

These default mappings support the TMF645 v4 Service Qualification outbound API. Use them when you check whether a configured service, or a list of services, is available at a customer location.

## Assumptions

- The initiation of a request from Salesforce to the Mule application is implemented by the user.
- Service qualification requests and responses follow the TMF645 Service Qualification specification.
- Processing the response from the external system is implemented by the user.
- The authentication mechanism used to connect to the Salesforce org is OAuth.
- Install the TMF645 Data Pack before you use the integration. See [TMF645 v4 Service Qualification](https://developer.salesforce.com/docs/industries/communications/guide/tmf645.md).

## Service Qualification Resource

The Service Qualification resource represents a check for service availability at a location. Results indicate whether the requested service can be offered.

For the full payload schema and operation details, see the [Communications Cloud TM Forum API reference for TMF645](https://developer.salesforce.com/docs/industries/communications/references/tmf645?meta=Summary) and the [TMF645 integration asset on MuleSoft Exchange](https://anypoint.mulesoft.com/exchange/org.mule.examples/tmf645-impl/minor/1.0/).
