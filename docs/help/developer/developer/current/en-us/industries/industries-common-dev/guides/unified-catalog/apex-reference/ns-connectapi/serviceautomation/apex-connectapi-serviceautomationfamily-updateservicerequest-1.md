---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b60f28cd1b210bc22ea84d2767145a8b1cbcbb4fbfb7a1536568d2a4fb4ede55
title: updateServiceRequest(serviceRequestId, serviceRequestInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/apex-reference/ns-connectapi/serviceautomation/apex-connectapi-serviceautomationfamily-updateservicerequest-1.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-serviceautomationfamily-updateservicerequest-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b7fcdc36e4204074848f619df9822faf2211b896ff0d9ef5a958ecab5c8336f
products:
  - Industry Solutions
---

# `updateServiceRequest(serviceRequestId, serviceRequestInputRepresentation)`

Update an existing service catalog request with the specified request values.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ServiceRequestOutput updateServiceRequest(String serviceRequestId, ConnectApi.ServiceRequestInput serviceRequestInputRepresentation)`


## Parameters

- _serviceRequestId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the service catalog request to update.

- _serviceRequestInputRepresentation_

  - : Type: [`ConnectApi.ServiceRequestInputRepresentation`](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-service-request.md)

    Input values to apply to the service catalog request.

## Return Value

Type: [`ConnectApi.ServiceRequestOutputRepresentation`](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-service-request-output.md)

Returns the updated service catalog request and its status details.

## Usage

To use the ServiceAutomationFamily methods, enable Unified Catalog in your org.

## Example

Here's an example that demonstrates how to update a service catalog request using Apex.



```apex
// ID of the service catalog request to update
String serviceRequestId = '1aTxx0000000001EAA';

// Build the update input
ConnectApi.ServiceRequestInput input =
    new ConnectApi.ServiceRequestInput();

input.attributes = new Map<String, Object>{
    'priority' => 'High'
};

// Update the service catalog request
ConnectApi.ServiceRequestOutput output =
    ConnectApi.ServiceAutomationFamily.updateServiceRequest(
        serviceRequestId,
        input
    );

// Read the response
System.debug(output.status);
System.debug(output.serviceRequestId);
System.debug(output.anchorObjectType);
```
