---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a43116f815e5ed628121aab62418e5398f83e70223c28d673770a0ab1c465810
title: getServiceRequestWithSerializedLists(serviceRequestId, serializeListValues)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/apex-reference/ns-connectapi/serviceautomation/apex-connectapi-serviceautomationfamily-getservicerequestwithserializedlists.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-serviceautomationfamily-getservicerequestwithserializedlists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa7f820bbb64940cf2965a4f55a614731ada1486e36fb309199d154fdf0c550e
products:
  - Industry Solutions
---

# `getServiceRequestWithSerializedLists(serviceRequestId, serializeListValues)`

Retrieve a service request and include serialized list-style field values in the response payload.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ServiceRequestGetOutput getServiceRequestWithSerializedLists(String serviceRequestId, Boolean serializeListValues)`


## Parameters

- _serviceRequestId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the service request to retrieve.

- _serializeListValues_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    Set to `true` to return list-style values in serialized form.

## Return Value

Type: [`ConnectApi.ServiceRequestGetOutputRepresentation`](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-service-request-get-output.md)

Returns the requested service request details, including anchor and attribute values.


