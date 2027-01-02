---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb78b1200c72e5b7b40fde027a5089a476d39d27752196893392be562748c023
title: User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-user.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ec1903db0bda5c9bc28d1a50ecc8467f6a3fb96c33224d764ed956074b04d60
products:
  - Salesforce Platform
---
# User

Represents a user. You can retrieve standard fields on User with the Tooling API, but custom fields can’t be retrieved.

**note:** User fields are exposed in SOAP API version 45.0 and later. You can use Tooling API to query for User fields in guest user mode in API version 44.0 and earlier. In API version 45.0 and later, use SOAP API to get this data in guest user mode. User is still exposed in Tooling API to User Profiles with the ViewSetup permission.

## Version

Introduced in API version 25.0.

## Supported SOAP API Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`

## Supported REST API Methods

`GET`, `HEAD`, `PATCH`, `Query`

## Fields

### FirstName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The user’s first name.

### LastName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort, Update
- **Description:** The user’s last name.

### MiddleName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 33.0
- **Description:** Concatenation of `FirstName` and `LastName`. Limited to 121 characters.

### Suffix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update

### Username

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** The name of the user in your organization.

### WorkspaceId

- **Type:** reference
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 25.0
- **Description:** The ID of the last open Developer Console workspace.
- **Relationship name:** WorkspaceId
- **Relationship type:** relationship
- **Refers to:** IDEWorkspace

