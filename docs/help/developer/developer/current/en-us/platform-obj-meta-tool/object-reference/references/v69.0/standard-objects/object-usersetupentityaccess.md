---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cbe6c74240fd042ffafc29a856e52eae5f4677edcde0e18c9727d38e25ea8a5
title: UserSetupEntityAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-usersetupentityaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usersetupentityaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38dee626b11ee371e3fd0c1af6f6531d4329695a8aca9e8949e816e471f26b07
products:
  - Salesforce Platform
---
# UserSetupEntityAccess

Represents the enabled custom permissions of the running user.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `query()`

## Fields

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique name of the custom permission in the API.

In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

### DurableId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** This field isn't used.

### KeyPrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The first 3 characters of the `SetupEntityId`.

### LastCacheUpdate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The last modified date and time of the running user's info.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix that’s associated with the custom permission. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### SetupEntityId

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the custom permission assigned to the user.

## Usage

API users without the View Setup and Configuration permission can use this object to check their assigned custom permissions.

