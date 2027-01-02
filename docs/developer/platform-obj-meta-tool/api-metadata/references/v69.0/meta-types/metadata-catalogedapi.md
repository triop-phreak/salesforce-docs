---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2dd79715544103d23acce44226e5c8daf8f9907a3567d63ffe3f91022f4c547
title: CatalogedApi
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-catalogedapi.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-catalogedapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47418e8dc16e14d93c197ac70f1c022e76a980e6642a5f9c0994b77a859a86bf
products:
  - Salesforce Platform
---

# CatalogedApi

Represents an API brought into API Catalog for Salesforce from an external source.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CatalogedApi components have the suffix `.catalogedApi` and are stored in the `catalogedApis` folder.

## Version

Introduced in API version 65.0.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The description defined when the API is cataloged.

### descriptor

- **Type:** string
- **Required:** No
- **Description:** The content of the API schema in JSON format.

### externalSourceIdentifier

- **Type:** string
- **Required:** No
- **Description:** The ID of the API in the external source that it's imported from.

### instances

- **Type:** [CatalogedApiInstance[]](#catalogedapiinstance-type)
- **Required:** No
- **Description:** Reference to the cataloged API that this instance is specific to.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name as it appears in API Catalog.

### providerType

- **Type:** ExternalServiceRegistrationProviderType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates the source of the API specification registered with API Catalog.

API Catalog supports the value `Anypoint` for deployment and supports other values for enumeration. See information about the values in [the registrationProviderType field](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externalserviceregistration.md).

### type

- **Type:** APIType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the API type. If not specified, the API type is derived based on the descriptor content. Nillable.

Values are:
- **Possible values:**
  - **GraphQL**
  - **gRPC**
  - **REST**

## CatalogedApiInstance Type

Represents a MuleSoft API instance brought into API Catalog for Salesforce from Anypoint Platform.

### Fields

#### accessStatus

- **Type:** APIInstanceAccessStatus (enumeration of type string)
- **Required:** No
- **Description:** Required. The access status for the API instance.

Values are:
- **Possible values:**
  - **Approved**
  - **Deleted**
  - **NoStatus**
  - **NotAccessible**
  - **Pending**
  - **Rejected**
  - **Revoked**

#### apiInstanceDescriptor

- **Type:** string
- **Required:** No
- **Description:** The content of the API schema in JSON format.

#### approvalType

- **Type:** APIInstanceApprovalType (enumeration of type string)
- **Required:** No
- **Description:** Required. The approval type for access in Anypoint Platform.

Values are:
- **Possible values:**
  - **AutoApproval**
  - **ManualApproval**
  - **NoApproval**

#### endpointType

- **Type:** APIInstanceEndpointType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** The endpoint type to invoke the instance. Values are:
- **Possible values:**
  - **Callout**
  - **Discovery**

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The instance name as it appears in API Catalog.

#### serviceRegistration

- **Type:** string
- **Required:** Yes
- **Description:** Required. The service registration in external services related to this API instance.

#### uri

- **Type:** string
- **Required:** Yes
- **Description:** Required. The uniform resource identifier (URI) for the instance.

## Declarative Metadata Sample Definition

This XML is an example of a CatalogedApi component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CatalogedApi xmlns="http://soap.sforce.com/2006/04/metadata">
    <externalSourceIdentifier>urn:ms:03ff2c74-d0ea-4eba-a536-36dfd2d0fdbb:api-project::petstore-engineering</externalSourceIdentifier>
    <instances>
        <accessStatus>NoStatus</accessStatus>
        <apiInstanceDescriptor>{&quot;@type&quot;:&quot;anypointAPIInstanceDescriptor&quot;,&quot;environmentType&quot;:&quot;SANDBOX&quot;,&quot;environmentName&quot;:&quot;Sandbox&quot;,&quot;environmentId&quot;:&quot;79305d19-1d89-413f-88ec-d7a8dbd1e29d&quot;,&quot;instanceId&quot;:&quot;4051358&quot;,&quot;authenticationMethod&quot;:&quot;NO_AUTH&quot;,&quot;componentType&quot;:&quot;apiInstance&quot;,&quot;instanceOrigin&quot;:&quot;MANUAL&quot;}</apiInstanceDescriptor>
        <approvalType>NoApproval</approvalType>
        <label>petstore-engineering</label>
        <serviceRegistration>PetstoreEngineeringv109C60C7C</serviceRegistration>
        <uri>https://google.com</uri>
    </instances>
    <label>petstore-engineering</label>
    <providerType>Anypoint</providerType>
    <type>REST</type>
</CatalogedApi>
```

