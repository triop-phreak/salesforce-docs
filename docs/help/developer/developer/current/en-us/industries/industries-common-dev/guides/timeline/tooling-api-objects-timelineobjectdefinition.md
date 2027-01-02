---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82763eb70356a458b095b8561b112b946d9827b43727eb9788449f337620ee31
title: TimelineObjectDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/timeline/tooling-api-objects-timelineobjectdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-timelineobjectdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc5dc22e4e675e3197e012904c5ff0bd49fe9dcad60e5ed762f85f2bf030f40c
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

- **Details**:

      <!-- reuse-break schema="reuse-break/v1" intent="dev_guides/resource/api_field_descriptions.xml#misc_api_obj/tooling_manageablestate_entry" partial="api-field-descriptions-misc-api-obj-tooling-manageablestate-entry" element="dl" canonical_repo="platform" reason="conref target crossed repo boundary; content duplicated instead of transcluded" -->

      - Type

        - :     ManageableState enumerated list

    - Properties

        - :     Filter, Group, Nillable, Restricted picklist, Sort

    - Description

        - :     Indicates the manageable state of the specified component that is contained in a package:

          -   `beta`
          -   `deleted`
          -   `deprecated`
          -   `deprecatedEditable`
          -   `installed`
          -   `installedEditable`
          -   `released`
          -   `unmanaged`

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

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [TimelineObjectDefinitionChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md) (API version 60.0)

  - : Change events are available for the object.
