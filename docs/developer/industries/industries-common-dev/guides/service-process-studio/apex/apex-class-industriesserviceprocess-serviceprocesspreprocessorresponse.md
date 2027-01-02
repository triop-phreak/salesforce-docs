---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c3d0914eb15526f9ca730b48ce1fd584ad210fcc34938d699330b77835d06d8
title: ServiceProcessPreProcessorResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-class-industriesserviceprocess-serviceprocesspreprocessorresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-industriesserviceprocess-serviceprocesspreprocessorresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67ff50accac71d515b3a62df7ff10f73a73d4d13e28f061876fcd43f0f551ada
products:
  - Industry Solutions
---

# ServiceProcessPreProcessorResponse Class

The ServiceProcessPreProcessorResponse class defines the response type of the processServiceProcessRequest method in the ServiceProcessRequestPreProcessor interface.

## Namespace

[industriesserviceprocess](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-industriesserviceprocess.md)

- **[ServiceProcessPreProcessorResponse Methods](#serviceprocesspreprocessorresponse-methods)**

## ServiceProcessPreProcessorResponse Methods

The following are constructors for `ServiceProcessRequestPreProcessor`.

- **[ServiceProcessPreProcessorResponse(errorMessage, isSuccessful, errorType)](#serviceprocesspreprocessorresponseerrormessage-issuccessful-errortype)**

  The return type of the processServiceProcessRequest method in the ServiceProcessRequestPreProcessor interface, which can set a custom error message.

- **[ServiceProcessPreProcessorResponse(isSuccessful)](#serviceprocesspreprocessorresponseissuccessful)**

  The return type of the processServiceProcessRequest method in the ServiceProcessRequestPreProcessor interface if there are no error messages.

### `ServiceProcessPreProcessorResponse(errorMessage, isSuccessful, errorType)`

The return type of the processServiceProcessRequest method in the ServiceProcessRequestPreProcessor interface, which can set a custom error message.

#### Signature

`global ServiceProcessPreProcessorResponse(String errorMessage, boolean isSuccessful, industriesserviceprocess.ServiceProcessPreProcessorErrorTypes errorType)`

#### Parameters

- _errorMessage_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    Represents a custom error message in case invocation of the ServiceProcessRequestPreProcessor.processServiceProcessRequest() method results in an error or exception.

- _isSuccessful_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    Indicates whether the ServiceProcessRequestPreProcessor.processServiceProcessRequest() method is successful. Set this parameter to false if the custom validation fails.

- _errorType_

  - : Type: ServiceProcessPreProcessorErrorTypes

    ServiceProcessPreProcessorErrorTypes is an enum with attributes NO_ERROR, GENERIC_ERROR, or VALIDATION_ERROR.

#### Return Value

Type: ServiceProcessPreProcessorResponse object

### `ServiceProcessPreProcessorResponse(isSuccessful)`

The return type of the processServiceProcessRequest method in the ServiceProcessRequestPreProcessor interface if there are no error messages.

#### Signature

`global ServiceProcessPreProcessorResponse(boolean isSuccessful)`

#### Parameters

- _isSuccessful_

  - : Type: [Boolean](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_boolean.htm#apex_methods_system_boolean)

    Indicates whether the ServiceProcessRequestPreProcessor.processServiceProcessRequest() method is successful. Set this parameter to true if the custom validation succeeds.

#### Return Value

Type: ServiceProcessPreProcessorResponse object
