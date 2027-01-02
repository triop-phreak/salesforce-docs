---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0da793ad15b25e5e341bb5758257da95a6903e2d90194af87ae9dc4385874411
title: OwnedContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-ownedcontentdocument.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ownedcontentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4799e9c1669e5c19d23a7213fd0b34be9aced0d133cc9e6495d89bc20dab74b0
products:
  - Salesforce Platform
---
# OwnedContentDocument

Represents a file owned by a user. This object is available in version 30.0 and later.

## Version

Introduced in API version 30.0.

## Supported Calls

`describeSObjects()`

## Fields

### ContentDocumentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the document.

This is a relationship field.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### ContentSize

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The size of the document in bytes for documents smaller than 2 GB.

In API version 66.0 and later, we recommend that you use the `ContentSizeLong` field even for documents smaller than 2 GB.

### ContentSizeLong

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The size of the document in bytes up to 10 GB.

### ContentUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** URL for links and Google Docs. This field is set only for links and Google Docs, and is one of the fields that determine the `FileType`.

### ExternalDataSourceName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** The name of the external data source in which the document is stored. This field is set only for external documents that are connected to Salesforce.

### ExternalDataSourceType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 35.0
- **Description:** Type of external data source in which the document is stored. This field is set only for external documents that are connected to Salesforce.

### FileExtension

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** File extension of the document.

### FileType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Type of document, which is determined by the file extension.

### Title

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Title of the document.

