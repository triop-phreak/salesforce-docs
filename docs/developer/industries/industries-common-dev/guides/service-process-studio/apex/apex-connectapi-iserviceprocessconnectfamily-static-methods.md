---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ba151a6de6db8ee3b04e0812f3a2ecf3410dd00f99af0f8298e81f0b4922b07
title: IServiceProcessConnectFamily Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-connectapi-iserviceprocessconnectfamily-static-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-iserviceprocessconnectfamily-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d439ac2d61414407f8eb909d6067a4c6a329f2d0ef74a1fd072fb2e7231dead
products:
  - Industry Solutions
---

# IServiceProcessConnectFamily Class

Create, update, or retrieve a service process.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_connect_api.htm#apex_classes_connect_api)

## IServiceProcessConnectFamily Methods

The following are methods for `IServiceProcessConnectFamily`. All methods are static.

- **[createCaseServiceProcess(serviceProcessRequestData)](#createcaseserviceprocessserviceprocessrequestdata)**

  Create a service process.

- **[getCaseServiceProcess(svcCatalogRequestId)](#getcaseserviceprocesssvccatalogrequestid)**

  Retrieve a service process.

- **[updateCaseServiceProcesses(serviceProcessRequestData, svcCatalogRequestId)](#updatecaseserviceprocessesserviceprocessrequestdata-svccatalogrequestid)**

  Update a service process.

### `createCaseServiceProcess(serviceProcessRequestData)`

Create a service process.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ServiceProcessRepresentation createCaseServiceProcess(ConnectApi.ServiceProcessRequestInputRepresentation serviceProcessRequestData)`


#### Parameters

- _serviceProcessRequestData_

  - : Type: [ConnectApi.ServiceProcessRequestInputRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-service-process-request.md)

    Input for creating or updating a service process.

#### Return Value

Type: [ConnectApi.ServiceProcessRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-process.md)

### `getCaseServiceProcess(svcCatalogRequestId)`

Retrieve a service process.

#### API Version

57.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ServiceProcessRecordRepresentation getCaseServiceProcess(String svcCatalogRequestId)`


#### Parameters

- _svcCatalogRequestId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the related Service Catalog Request. See [SvcCatalogRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogrequest.htm).

#### Return Value

Type: [ConnectApi.ServiceProcessRecordRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-process-record.md)

### `updateCaseServiceProcesses(serviceProcessRequestData, svcCatalogRequestId)`

Update a service process.

#### API Version

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ServiceProcessRepresentation updateCaseServiceProcesses(ConnectApi.ServiceProcessRequestInputRepresentation serviceProcessRequestData, String svcCatalogRequestId)`


#### Parameters

- _serviceProcessRequestData_

  - : Type: [ConnectApi.ServiceProcessRequestInputRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-input-service-process-request.md)

    Input for creating or updating a service process.

- _svcCatalogRequestId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)

    ID of the related Service Catalog Request. See [SvcCatalogRequest](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogrequest.htm).

#### Return Value

Type: [ConnectApi.ServiceProcessRepresentation](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-connectapi-output-service-process.md)
