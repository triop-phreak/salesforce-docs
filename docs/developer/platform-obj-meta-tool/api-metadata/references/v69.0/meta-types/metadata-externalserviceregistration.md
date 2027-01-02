---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f0f17a576e7683ab9c6b3d75214b229a9974a95d068e92e391b803d8c279ed6
title: ExternalServiceRegistration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-externalserviceregistration.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-externalserviceregistration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23af2f53e58ee95bfa1d814721ac1b5b5e7f61776381c713f427adade8753ba1
products:
  - Salesforce Platform
---

# ExternalServiceRegistration

Represents the external service configuration for an org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExternalServiceRegistration components have the suffix `.externalServiceRegistration` and are stored in the `externalServiceRegistrations` folder.

## Version

Introduced in API version 39.0.

## Fields

### catalogedApiVersion

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** A version of an API brought into API Catalog from an external source and managed for consumption in Salesforce.

### description

- **Type:** string
- **Required:** No
- **Description:** The external service description defined when the service is created.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The service name as it appears on the External Services wizard.

### namedCredential

- **Type:** string
- **Required:** No
- **Description:** The reference by name to be used for the service.

### namedCredentialReference

- **Type:** string
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** The reference by ID to be used for the named credential. When used, supersedes `namedCredential`.

### operations

- **Type:** [ExternalServiceOperation[]](#externalserviceoperation-type)
- **Required:** No
- **Description:** Items defined for this operation.

### providerAssetEndpoint

- **Type:** string
- **Required:** No

### registrationProvider

- **Type:** string
- **Required:** No
- **Description:** A reference to the registration provider.

- If the registrationProviderType is `ExternalConnector`, this field contains the external connector name.
- If the registrationProviderType is `Heroku`, this field contains the HerokuAppLink ID.
- For any other registrationProviderType value, this field is blank and reserved for future use.

### registrationProviderAsset

- **Type:** string
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** A polymorphic foreign key field that contains the name of the asset related to the external service registration.

- For an external service registration created for a named query, this field contains the named query API name.
- For an external service registration created for an Apex class that has methods exposed as REST resources or methods that are Aura-enabled. This field contains the Apex class name.

### registrationProviderType

- **Type:** ExternalServiceRegistrationProviderType (enumeration of type string)
- **Required:** No
- **Introduced:** API version 66.0
- **Description:** Indicates the source of the API specification registered with the External Services wizard. Valid values include:
- **Possible values:**
  - **AgentActionOutputs** — Reserved for internal use.
  - **AgentToAgent** — The API specification represents the external service schemas that enable communication between AI agents. Available in API version 66.0 and later.
  - **Anypoint** — The API specification is managed in the MuleSoft Anypoint Platform. Available in API version 63.0 and later.
  - **AnypointPublic** — Reserved for internal use.
  - **ApexRest** — The API specification was created from an Apex REST class. Available in API version 63.0 and later.
  - **AuraEnabled** — The API specification was created from an Apex class that has AuraEnabled methods. Available in API version 65.0 and later.
  - **CodeExtension** — Reserved for internal use.
  - **Commerce** — The API specification was configured for custom Salesforce Commerce APIs. Available in API version 67.0 and later.
  - **ContextDef** — The API specification used to create dynamic Apex classes for the related context definition structure. Available in API version 66.0 and later.
  - **Custom** — The API specification was manually configured.
  - **CustomExternalConnector** — The API specification represents a custom partner-created version of an external connection. Available in API version 66.0 and later.
  - **DocumentProcessing** — Reserved for internal use.
  - **ExternalConnector** — The API specification represents an external connection.
  - **Heroku** — The API specification represents a Heroku app.
  - **MuleSoft** — The API specification was selected from MuleSoft. Use Anypoint for MuleSoft for Agentforce: API Catalog MuleSoft sources.
  - **NamedQuery** — The API specification represents a named query REST endpoint. Available in API version 64.0 and later.
  - **SchemaInferred** — The API specification was provided during the HTTP Callout configuration process. Available in API version 57.0 and later.
  - **Standard** — The API specification was defined when an external service was created.

### schema

- **Type:** string
- **Required:** No
- **Description:** The content of the OpenAPI 2.0.x or OpenAPI 3.0.x schema in JSON or YAML format. Nillable.

### schemaAbsoluteUrl

- **Type:** string
- **Required:** No
- **Description:** The full, absolute URL to the schema. Populated when a user selects **Absolute URL** during registration.

### schemaType

- **Type:** string
- **Required:** No
- **Description:** The schema format. OpenAPI for OpenAPI 2.0.x or OpenAPI 3.0.x. If not specified, the schema type is derived based on the schema content. Nillable.

### schemaUploadFileExtension

- **Type:** string
- **Required:** No
- **Description:** The file’s extension. Populated when a user selects **Upload from local** during registration.

### schemaUploadFileName

- **Type:** string
- **Required:** No
- **Description:** The file’s name without the file extension. Populated when a user selects **Upload from local** during registration.

### schemaUrl

- **Type:** string
- **Required:** No
- **Description:** The path must begin with "/" and be relative to the named credential endpoint.

### serviceBinding

- **Type:** string
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Used to map non-supported media types for this external service registration to supported media types. Nillable.

### serviceDescriptor

- **Type:** string
- **Required:** No

### serviceName

- **Type:** string
- **Required:** No
- **Introduced:** API version 63.0
- **Version:** This field was removed in API version 65.0.
- **Description:** The name of the cataloged API service that this external service registration belongs to.

### status

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Indicates service registration status. Valid values include:
- **Possible values:**
  - **complete** — The API spec is valid and the registration is ready to use.
  - **incomplete** — The service registration hasn’t completed.

### systemVersion

- **Type:** int (enumeration of type string)
- **Required:** No
- **Introduced:** API version 55.0
- **Description:** The internal version of External Services that is used to register the API specification. The system versions are independent of API versions. This field is read-only. You can’t upgrade an external service to a newer system version. To take advantage of functionality in a newer system version, you must create an external service by using the same OpenAPI spec and then replace any references to the old external service. See [Register an External Service](https://help.salesforce.com/s/articleView?id=platform.external_services_register.htm) in Salesforce Help.
- **Possible values:**
  - **1** — Retired legacy External Services.
  - **2** — External Services with limitations on object and operation name length.
  - **3** — External Services automatically derives developer names fitting within 80 characters.
  - **4** — Removed the default character set when making a callout to an external service. To specify a character set, include it in the OpenAPI specification, for example: `contentType: application/xml; charset=utf-8`.
  - **5** — Introduced asynchronous callouts with callbacks from Apex.
  - **6** — Added support for OpenAPI Specification (OAS) discriminator mapping.
  - **7** — Added support for property names that begin with a number.

For input parameters on invocable actions, encodes the keyword `connection` as `reconnection`.
  - **8** — Internal changes.
  - **9** — Current version. Added support for enums in the OpenAPI spec.

## ExternalServiceOperation Type

### Fields

#### active

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the operation is active (`true`), or inactive (`false`).

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The operation’s name.

## Declarative Metadata Sample Definition

The following is an example of an ExternalServiceRegistration component that references an external credit service.

```
<?xml version="1.0" encoding="UTF-8"?>
<ExternalServiceRegistration xmlns="http://soap.sforce.com/2006/04/metadata">
  <label>BankService</label>
  <namedCredential>Bank</namedCredential>
  <schema>{
  "swagger": "2.0",
  "basePath": "/",
  "info": {
    "version": "1.0",
    "title": "External Service for demo bank",
    "description": "### External Service for demo bank",
    "x-vcap-service-name": "DemoBankRestServices"
  },
  ...
  "paths": {
  "/accounts/{accountName}": {
      ...
    }
  },
  "definitions": {
    "accountDetails": {
      ...
    },
    "errorModel": {
      ...
    }
  }
}</schema>
  <schemaType>OpenApi</schemaType>
  <schemaUrl>/accounts/schema</schemaUrl>
  <status>Complete</status>
</ExternalServiceRegistration>
```

## Service Binding Example

The following JSON-encoded string defines the mapping of a non-supported media type to a supported media type for external service request and response body serialization.

```
{"compatibleMediaTypes":{
 "application/x-acme-json":"application/json"
}}
```

The non-supported media type `application/x-acme-json` is mapped to the supported media type `application/json` for this External Services registration. The External Services runtime considers the non-supported media type for request and response header processing. It serializes the request and response content by the mapped supported media type.

