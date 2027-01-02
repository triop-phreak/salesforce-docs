---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52e89d84ecc67643eab3dbaa3258dc8a116a1be8e1e79018a15e7608ee5220e1
title: Document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-document.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3874f2a0d44f66b95b4f8ca331fd62ff5a879188202e16a33d36b437806a9cf
products:
  - Salesforce Platform
---

# Document

Represents a file that a user has uploaded. Unlike Attachment records, documents are not attached to a parent object.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must have the “Edit” permission on documents and the appropriate access to the Folder that contains a document in order to create or update a document in that Folder.

## Fields

### AuthorId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the User who is responsible for the Document.

This is a relationship field.
- **Relationship name:** Author
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Body

- **Type:** base64
- **Properties:** Create, Nillable, Update
- **Description:** Required. Encoded file data. If specified, then do not specify a URL.

### BodyLength

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Size of the file (in bytes).

### ContentType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 6.0
- **Description:** Type of content. Label is **Mime Type**. Limit: 120 characters.

If the `Don't allow HTML uploads as attachments or document records` security setting is enabled for your organization, you cannot upload files with the following file extensions: `.htm`, `.html`, `.htt`, `.htx`, `.mhtm`, `.mhtml`, `.shtm`, `.shtml`, `.acgi`, `.svg`.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Text description of the Document. Limit: 255 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 14.0
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Document Unique Name**.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### FolderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. ID of the Folder that contains the document.

This is a relationship field.
- **Relationship name:** Folder
- **Relationship type:** polymorphic
- **Refers to:** [Folder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-folder.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### IsBodySearchable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 15.0
- **Description:** Indicates whether the contents of the object can be searched using a SOSL `FIND` call. The `ALL FIELDS` search group includes the content as a searchable field.
- **Default value:** false

### IsInternalUseOnly

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the object is only available for internal use (`true`) or not (`false`). Label is **Internal Use Only**.
- **Default value:** false

### IsPublic

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 7.0
- **Description:** Indicates whether the object is available for external use (`true`) or not (`false`). Label is **Externally Available**.
- **Default value:** false

### Keywords

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Keywords. Limit: 255 characters.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of the document. Label is **Document Name**.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 14.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### Type

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** File type of the Document. In general, the values match the file extension for the type of Document (such as pdf or jpg). Label is **File Extension**.

### Url

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** URL reference to the file (instead of storing it in the database). If specified, do not specify the `Body` or `BodyLength`.

## Usage

When creating or updating a document, you can specify a value in either the `Body` or `Url` fields, but not both.

## Encoded Data

The API sends and receives the binary file data encoded as a base64 data type. Prior to creating a record, clients must encode the binary file data as base64. Upon receiving an API response, clients must decode the base64 data to binary (this conversion is usually handled for you by the SOAP client).

## Maximum Document Size

You can only create or update documents to a maximum size of 5 MB.

