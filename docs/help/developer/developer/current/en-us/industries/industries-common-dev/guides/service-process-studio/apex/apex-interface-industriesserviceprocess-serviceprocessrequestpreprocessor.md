---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc73652415c4b7fad9cfa4b7dcc5c513eeb4c2f455f3629ffd41c5eac3a79fe7
title: ServiceProcessRequestPreProcessor Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-interface-industriesserviceprocess-serviceprocessrequestpreprocessor.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-interface-industriesserviceprocess-serviceprocessrequestpreprocessor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc0e41e1520a6c7f45795b845adcb370e8a3e7c3ad5334a248a4f8edc4403eb6
products:
  - Industry Solutions
---

# ServiceProcessRequestPreProcessor Interface

Implement the ServiceProcessRequestPreProcessor interface to create a preprocessor class that transforms and validates data for custom attributes in the Service Catalog Connect REST API. Using a preprocessor is optional.

## Namespace

[industriesserviceprocess](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-industriesserviceprocess.md)

- **[ServiceProcessRequestPreProcessor Methods](#serviceprocessrequestpreprocessor-methods)**

- **[ServiceProcessRequestPreProcessor Example Implementation](#serviceprocessrequestpreprocessor-example-implementation)**

  This is an example implementation of the `industriesserviceprocess.ServiceProcessRequestPreProcessor` interface.

## ServiceProcessRequestPreProcessor Methods

The following are methods for `ServiceProcessRequestPreProcessor`.

- **[processServiceProcessRequest(serviceProcessDefId, caseInfo, serviceProcessAttrs)](#processserviceprocessrequestserviceprocessdefid-caseinfo-serviceprocessattrs)**

  Transforms and validates Case attributes or service request attributes. The processServiceProcessRequest is an abstract method.

### `processServiceProcessRequest(serviceProcessDefId, caseInfo, serviceProcessAttrs)`

Transforms and validates Case attributes or service request attributes. The processServiceProcessRequest is an abstract method.

#### Signature

`ServiceProcessPreProcessorResponse processServiceProcessRequest(String serviceProcessDefId, Map<String, Object> caseInfo, Map<String, Object> serviceProcessAttrs)`

#### Parameters

- _serviceProcessDefId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Represents the Developer Name of the service request.

- _caseInfo_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string),Object>

    Represents Case attributes in the input payload in key-value pair format.

- _serviceProcessAttrs_

  - : Type: Map\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string),Object>

    Represents service request attributes in the input payload in key-value pair format.

#### Return Value

Type: ServiceProcessPreProcessorResponse object

## ServiceProcessRequestPreProcessor Example Implementation

This is an example implementation of the `industriesserviceprocess.ServiceProcessRequestPreProcessor` interface.



```apex

public class StopCheckPayment implements industriesserviceprocess.ServiceProcessRequestPreProcessor {
  public industriesserviceprocess.ServiceProcessPreProcessorResponse processServiceProcessRequest
        (String serviceProcessDefId, Map<String, Object> caseInfo, Map<String, Object> serviceProcessAttrs) {
            industriesserviceprocess.ServiceProcessPreProcessorResponse response = null;    
            Date paymentDate = (Date) serviceProcessAttrs.get('paymentDate');
            if(paymentDate < Date.today()) {
                response = 
                new industriesserviceprocess.ServiceProcessPreProcessorResponse('Payment Date cannot be before the current date',
                          false, industriesserviceprocess.ServiceProcessPreProcessorErrorTypes.VALIDATION_ERROR);
            } else {
                response = 
                new industriesserviceprocess.ServiceProcessPreProcessorResponse(true);
            }
            return response;
        }
}
```
