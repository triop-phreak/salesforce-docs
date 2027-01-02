---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 811f52890323c33fb0cbd7c728fffd8f93a74a94ceb3393ef409a4940eacb35d
title: getServiceRequest(serviceRequestId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/apex-reference/ns-connectapi/serviceautomation/apex-connectapi-serviceautomationfamily-getservicerequest-1.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-serviceautomationfamily-getservicerequest-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bd003276457ed043d4241353fddc998d3054bfa22ca68c3ff2c28c93319632e
products:
  - Industry Solutions
---

# `getServiceRequest(serviceRequestId)`

Retrieve a persisted service request aggregate, including the anchor, custom attributes, and product attributes, by its catalog request ID or anchor record ID. Map values are returned as raw collections.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ServiceRequestGetOutput getServiceRequest(String serviceRequestId)`


## Parameters

- _serviceRequestId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the service request to fetch.

## Return Value

Type: [`ConnectApi.ServiceRequestGetOutputRepresentation`](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-service-request-get-output.md)

Returns the current details of the specified service request.

## Usage

To use the ServiceAutomationFamily methods, enable Unified Catalog in your org.

## Example

Here's an example that demonstrates how to retrieve a service catalog request using Apex.



```apex
// ID of the service catalog request to retrieve
String serviceRequestId = '946SB0000009QTAYA2';

ConnectApi.ServiceRequestGetOutput result =
    ConnectApi.ServiceAutomationFamily.getServiceRequest(serviceRequestId);

// anchor and custom attributes defined for the catalog item
Map<String, Object> customAttributes = result.customAttributes;
System.debug('Custom Attributes: ' + customAttributes);

// context record tree
Map<String, Object> anchor = result.anchor;
System.debug('Anchor: ' + anchor);

// Product attributes
Map<String, String> productAttributes = result.productAttributes;
System.debug('Product Attributes: ' + productAttributes);
```
