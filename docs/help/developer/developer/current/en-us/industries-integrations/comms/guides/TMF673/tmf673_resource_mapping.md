---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae90fabb057c5987a2315b5e85bf0ae3b740d6dbbc7bfc6e79388fe42d90cde8
title: TMF673 v4 Resource Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF673/tmf673_resource_mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/tmf673_resource_mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbb0401b80d4c9fa4b30a8bdeb2f368d17d7dee780d6ca38da4e45eabd37e5b4
products:
  - Communications
---
# TMF673 v4 Resource Mappings

These default mappings support the TMF673 v4 Geographic Address Management outbound API. Use them when you validate geographic address data against a real-world address.

## Assumptions

- The initiation of a request from Salesforce to the Mule application is implemented by the user.
- Address validation requests and responses follow the TMF673 Geographic Address Management specification.
- Processing the response from the external system is implemented by the user.
- The authentication mechanism used to connect to the Salesforce org is OAuth.
- Install the TMF673 Data Pack before you use the integration. See [TMF673 v4 Geographic Address Management](https://developer.salesforce.com/docs/industries/communications/guide/tmf673.md).

## Geographic Address Resource

The Geographic Address resource represents a structured address used for validation. Validated addresses can be used with related site and location APIs such as TMF674 Geographic Site and TMF675 Geographic Location.

For the full payload schema and operation details, see the [Communications Cloud TM Forum API reference for TMF673](https://developer.salesforce.com/docs/industries/communications/references/tmf673?meta=Summary) and the [TMF673 integration asset on MuleSoft Exchange](https://anypoint.mulesoft.com/exchange/org.mule.examples/tmf673-addres-validation-impl/minor/1.0/).
