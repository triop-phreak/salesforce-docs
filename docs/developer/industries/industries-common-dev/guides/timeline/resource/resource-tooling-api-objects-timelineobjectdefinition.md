---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff32791d50627df8d0d2c4f26703a74fc7b89a161ec0f46a08cb7ea7416eaca4
title: TimelineObjectDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/timeline/resource/resource-tooling-api-objects-timelineobjectdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/resource-tooling-api-objects-timelineobjectdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecb4c1d8b0d4879921e182d3e94fc30b1ef4328e6f9103fdb4115a4b60599c13
products:
  - Industry Solutions
---

# TimelineObjectDefinition

Represents the timeline configurations. This object is available in API version 55.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### BaseObject

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The object on which a timeline is based. Information displayed in a timeline comes from objects that are related to the base object. The base object can be any Salesforce object, standard or custom.

### Definition

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: The timeline definition stored in JSON format.

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The developer name of the timeline.

### FullName

- **Type**: string
- **Properties**: Create, Group, Nillable
- **Description**:

### IsActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the timeline is active.
- **Default value**: `false`

### Language

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The language of the timeline object definition.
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

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**:
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### MasterLabel

- **Type**: ManageableState enumerated list
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package:

  - `beta`
  - `deleted`
  - `deprecated`
  - `deprecatedEditable`
  - `installed`
  - `installedEditable`
  - `released`
  - `unmanaged`

### Metadata

- **Type**: [TimelineObjectDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_timelineobjectdefinition.htm)
- **Properties**: Create, Nillable, Update
- **Description**: The timeline object definition's metadata.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation. The namespace prefix can have one of the following values:

  - In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
  - In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.
