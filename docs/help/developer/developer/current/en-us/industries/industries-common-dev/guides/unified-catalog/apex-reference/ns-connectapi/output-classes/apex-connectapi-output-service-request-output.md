---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8040a125794f098e5d0a8ecaddbbefa7b060525195b17b44cbb25a42224ecdbb
title: ConnectApi.ServiceRequestOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-service-request-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-request-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f97549696f7d90555f2192da4427c95cfdd5c714adec5ed1ba08c5ab84525e3
products:
  - Industry Solutions
---

# ConnectApi.ServiceRequestOutputRepresentation

Contains the output returned after a service catalog request is created.

| Property Name        | Type                                                                                                                                         | Description                                                                  | Available Version |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------- |
| `status`             | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Status of the operation. Returns `Success` when the request is created.      | 63.0              |
| `serviceRequestId`   | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | ID of the created service catalog request.                                   | 63.0              |
| `anchorEntityId`     | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | ID of the anchor record associated with the request.                         | 63.0              |
| `anchorEntityNumber` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Record number of the anchor record.                                          | 63.0              |
| `anchorObjectType`   | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string) | Object type of the anchor record, such as Case, Incident, or ServiceRequest. | 63.0              |

**See Also**

- [createServiceRequest(ServiceRequestInput)](https://developer.salesforce.com/docs/industries/industries-common-dev/serviceautomation/apex-connectapi-serviceautomationfamily-createservicerequest-1.md)
