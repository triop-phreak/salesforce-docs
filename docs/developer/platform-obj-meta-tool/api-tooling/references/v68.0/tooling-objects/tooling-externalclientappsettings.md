---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba5bd389559456508a5ebad015e529ac73e9e2254a7e3a8bc929d9edf92f58fc
title: ExternalClientAppSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-externalclientappsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-externalclientappsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5aae205331fcaf8f7e72a454b4741ed8c9461d91a2eef4f51838c4017b25033b
products:
  - Salesforce Platform
---
# ExternalClientAppSettings

For internal use only.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### DurableId

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Description:** The internal name of the object. White spaces and special characters are escaped for validity. The name must:
- Contain characters, letters, or the underscore (_) character
- Must start with a letter
- Can't end with an underscore
- Can't contain two consecutive underscore characters.
Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsClientSecretInRestApiAccessEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsConsumerSecretApiAccessEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IsMigratedPackagedEcaDeleteEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

### IsPackageEcaOauthFromDevOrgEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Description:** Entity metadata. Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

