---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0a95fba0aafb86f9c6a562f611bafa47ed569b0b86d5b31938fec42cab8a4d5
title: createServiceRequest(ServiceRequestInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/unified-catalog/apex-reference/ns-connectapi/serviceautomation/apex-connectapi-serviceautomationfamily-createservicerequest-1.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-serviceautomationfamily-createservicerequest-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 988f366a1c5fd3af3f3596e145bb97eaf6d0c0fcfebd08208da62c8fd3347405
products:
  - Industry Solutions
---

# `createServiceRequest(ServiceRequestInput)`

Create a service catalog request for a Unified Catalog product.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.ServiceRequestOutput createServiceRequest(ConnectApi.ServiceRequestInput ServiceRequestInput)`


## Parameters

- _ServiceRequestInput_

  - : Type: [`ConnectApi.ServiceRequestInputRepresentation`](https://developer.salesforce.com/docs/industries/industries-common-dev/input-classes/apex-connectapi-input-service-request.md)

    Input details for the service catalog request, including product, attributes, and optional context.

## Return Value

Type: [`ConnectApi.ServiceRequestOutputRepresentation`](https://developer.salesforce.com/docs/industries/industries-common-dev/output-classes/apex-connectapi-output-service-request-output.md)

Output containing details of the created service catalog request and anchor record information.

## Usage

This method persists the submitted attributes, executes the product's configured intake and preprocessor logic, starts the associated fulfillment flow, creates the service catalog request, and returns the created request with its anchor record details.

## Example

Here's an example of how to create the service catalog request from Apex code.



````apex
### Create a Service Catalog Request

The following example demonstrates how to create a Service Catalog Request using Apex. It shows how to provide custom attributes, context attributes, the originating record, and product attributes.

```apex
// Create the Service Catalog Request input
ConnectApi.ServiceRequestInput input = new ConnectApi.ServiceRequestInput();

// Specify the Service Catalog Product
input.productId = '01tXXXXXXXXXXXXXXX';

// Specify custom attribute values
input.attributes = new Map<String, Object>{
    'priority' => 'High'
};

// Specify the originating record.
// Supported record types include Case, Incident, and ServiceRequest.
input.createdFromRecord = '500XXXXXXXXXXXXXXX';

// Optional: Specify Context Definition attribute values.
// Context attributes can contain nested maps and lists.
Map<String, Object> context = new Map<String, Object>{
    'contextDefinition_Case' => new Map<String, Object>{
        'contextDefinition_Detail' => new List<Object>{
            new Map<String, Object>{
                'detailName' => 'Example data',
                'contextDefinition_SubDetail' => new List<Object>{
                    new Map<String, Object>{
                        'subDetailName' => 'Example sub-detail'
                    }
                }
            }
        },
        'caseSubType' => 'Example'
    },
    'contextDefinition_Account' => new Map<String, Object>{
        'accountName' => 'Example Account'
    }
};

input.context = context;

// Optional: Specify product attributes.
// Available starting with API version 64.0.
ConnectApi.ServiceAutomationProductAttributeInputRepresentation productAttribute =
    new ConnectApi.ServiceAutomationProductAttributeInputRepresentation();

productAttribute.id = '01tXXXXXXXXXXXXXXX';
productAttribute.quantity = 2;

input.productAttributes =
    new List<ConnectApi.ServiceAutomationProductAttributeInputRepresentation>{
        productAttribute
    };

// Create the Service Catalog Request
ConnectApi.ServiceRequestOutput output =
    ConnectApi.ServiceAutomationFamily.createServiceRequest(input);

// Read the response
System.debug(output.status);
System.debug(output.serviceRequestId);
System.debug(output.anchorObjectType);
```

**Notes:**

* Replace the sample `productId` with the ID of the Service Catalog Product.
* Replace `createdFromRecord` with the ID of the originating Case, Incident, or ServiceRequest.
* The `attributes` map is used to provide custom attribute values.
* The `context` map is used to provide Context Definition attribute values and supports nested maps and lists.
* `productAttributes` is optional and is available starting with API version 64.0.
* The returned `serviceRequestId` identifies the created Service Catalog Request.
````
