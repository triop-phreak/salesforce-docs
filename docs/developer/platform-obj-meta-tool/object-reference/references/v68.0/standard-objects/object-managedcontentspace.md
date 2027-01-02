---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c328b6cfd6bdc510a827c6611e34a837df2d10fd3978f05dd71311703bdb3469
title: ManagedContentSpace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-managedcontentspace.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontentspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e99fc96a86726bc4e5c0774c940f1b92a106ed27ff48f918d2de57d77bd90ea
products:
  - Salesforce Platform
---
# ManagedContentSpace

Represents the complete instance of a Salesforce CMS workspace that stores managed content. Users and groups with designated permissions can access and manage the content in a CMS workspace.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- ManagedContentSpace is available when the Digital Experiences app is enabled.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique API name of an enhanced Salesforce CMS workspace. Name requirements:

- must be 40 characters or fewer
- must begin with a letter
- can contain only underscores and alphanumeric characters
- can't include spaces
- can’t end with an underscore
- can’t contain two consecutive underscores

### DefaultLanguage

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Default language for the Salesforce CMS workspace.
- **Possible values:**
  - **da** — Danish
  - **de** — German
  - **en_US** — English
  - **es** — Spanish
  - **es_MX** — Spanish (Mexico)
  - **fi** — Finnish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **ko** — Korean
  - **nl_NL** — Dutch
  - **no** — Norwegian
  - **pt_BR** — Portuguese (Brazil)
  - **ru** — Russian
  - **sv** — Swedish
  - **th** — Thai
  - **zh_CN** — Chinese (Simplified)
  - **zh_TW** — Chinese (Traditional)

### Description

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the Salesforce CMS workspace.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the Salesforce CMS workspace.

