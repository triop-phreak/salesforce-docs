---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6c2918513caf8b3df72087351fafe67ed8433146f210b33f2a502a261486111
title: ConnectApi.ServiceRequestInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-service-request.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-service-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88d227e0044f2eccfed7d3a404ea5635ccc41336db756a3c793437d187b4e9f0
products:
  - Industry Solutions
---

# ConnectApi.ServiceRequestInputRepresentation

Input details to manage a service catalog request.

| Property            | Type                                                                                                                                                                                                                                                      | Description                                                                    | Required or Optional | Available Version |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `productId`         | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                              | ID of the catalog product being requested.                                     | Required             | 63.0              |
| `attributes`        | [Object](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_class_System_Object.htm#apex_class_System_Object)                                                                                                                  | Intake attribute values submitted with the service catalog request.            | Optional             | 63.0              |
| `context`           | [Object](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_class_System_Object.htm#apex_class_System_Object)                                                                                                                  | Contextual data associated with the request.                                   | Optional             | 63.0              |
| `businessObjectId`  | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                              | ID of the related business object.                                             | Optional             | 63.0              |
| `productAttributes` | [List](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_list.htm#apex_methods_system_list)\<[`ConnectApi.ServiceAutomationProductAttribute​InputRepresentation`](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-product-attribute.md)> | List of product attributes stored on the request and created as related items. | Optional             | 64.0              |
| `createdFromRecord` | [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)                                                                                                              | ID of the originating record, such as a Case or an Incident.                   | Optional             | 66.0              |

**See Also**

- [createServiceRequest(ServiceRequestInput)](https://developer.salesforce.com/docs/industries/industries-common-dev/serviceautomation/apex-connectapi-serviceautomationfamily-createservicerequest-1.md)
