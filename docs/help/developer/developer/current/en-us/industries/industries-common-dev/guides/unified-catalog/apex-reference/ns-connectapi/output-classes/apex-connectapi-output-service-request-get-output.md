---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df62513a64c4ed52cb5daa792e8eabc8e718276ecef336bbbd6416e679a64be7
title: ConnectApi.ServiceRequestGetOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-service-request-get-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-request-get-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b65e0d6d48b14be01d229d2d3a109490e87c0ef233d67873dff30f904753ceeb
products:
  - Industry Solutions
---

# ConnectApi.ServiceRequestGetOutputRepresentation

Contains serialized service request values returned when you retrieve a service request record.

| Property Name       | Type                                                                                                                                | Description                                                                    | Available Version |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------- |
| `anchor`            | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map) | Includes anchor record details for the retrieved service request.              | 64.0              |
| `customAttributes`  | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map) | Returns custom attribute values captured for the service request.              | 64.0              |
| `productAttributes` | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map) | Returns product attribute values associated with the selected service process. | 64.0              |

**See Also**

- [getServiceRequest(serviceRequestId)](https://developer.salesforce.com/docs/industries/industries-common-dev/serviceautomation/apex-connectapi-serviceautomationfamily-getservicerequest-1.md)
