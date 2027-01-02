---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b455559d08a339e25b8b9504e8c689cb032f9f54230f025c2e8b0022690fe257
title: CareProviderSearchConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/tooling-api-objects-careprovidersearchconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/tooling-api-objects-careprovidersearchconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb072b9d8eb7394b0ccc4f6a6e7ace528c89d96031117458828d4e81633b08e5
products:
  - Life Sciences
---

# CareProviderSearchConfig

Represents fields that can appear in provider search results. Use this object to specify fields in arbitrary objects (source) that are made available in the search object (target). This object is available in API version 48.0 and later.

{% include "../../../shared/partials/resource-disclaimers-apis.md" %}

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

{% include "../../../shared/partials/resource-set-unique-developername.md" %}

### FullName

- **Type**: string
- **Properties**: Create, Group, Nillable
- **Description**: The full name of the associated CareProviderSearchConfig type in Metadata API. The full name can include a namespace prefix.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether this configuration is active.
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The language of the CareProviderSearchConfig.
- **Possible values**:

  - `da`—Danish
  - `de`—German
  - `en_US`—English
  - `es`—Spanish
  - `es_MX`—Spanish (Mexico)
  - `fi`—Finnish
  - `fr`—French
  - `it`—Italian
  - `ja`—Japanese
  - `ko`—Korean
  - `nl_NL`—Dutch
  - `no`—Norwegian
  - `pt_BR`—Portuguese (Brazil)
  - `ru`—Russian
  - `sv`—Swedish
  - `th`—Thai
  - `zh_CN`—Chinese (Simplified)
  - `zh_TW`—Chinese (Traditional)

### MappedObject

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the mapped objects where searches for providers are run.
- **Default value**: `HealthcareProvider`
- **Possible values**:

  - `HealthcarePractitionerFacility`
  - `HealthcareProvider`

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Label that identifies the CareProviderSearchConfig throughout the Salesforce user interface.

### Metadata

- **Type**: complexvalue
- **Properties**: Create, Nillable, Update
- **Description**: The CareProviderSearchConfig’s metadata.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### SourceField

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The API name of the field that is copied to the target object.

### TargetField

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The API name of the field in the target object where data copied from SourceField is pasted.
