---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 042ee65111eb8f152632df6ad5a20870430726621c41c865668578872224207c
title: StaticResource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-staticresource.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-staticresource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23e13c4e41aa53a46794fb21724374c9c1f3c34d4aa90e63c3aedf7c74607c6b
products:
  - Salesforce Platform
---
# StaticResource

Represents a static resource that can be used in Visualforce markup.

## Version

Introduced in API version 11.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### Body

- **Type:** base64
- **Properties:** Create, Nillable, Update
- **Description:** Required. Encoded file data.

### BodyLength

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Size of the file (in bytes).

### CacheControl

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 14.0
- **Description:** The sharing policy for the static resource when cached. The cache control can have one of these values:
- **Possible values:**
  - **Private** — Private
  - **Public** — Public

### ContentType

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Type of content. Label is **Mime Type**. Limit: 120 characters.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Text description of the static resource. Limit: 255 characters.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Name of the static resource.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 13.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

This field can’t be accessed unless the logged-in user has the Customize Application permission.

## Usage

Use static resources to upload content that you can reference in Visualforce markup, including archives (such as .zip and .jar files), images, stylesheets, JavaScript, and other files. Using a static resource is preferable to uploading a file to the Documents tab because:

- You can package a collection of related files into a directory hierarchy and upload that hierarchy as a .zip or .jar archive.
- You can reference a static resource in page markup by name using the `$Resource` global variable instead of hard-coding document IDs.

## Encoded Data

The API sends and receives the binary file data encoded as a base64 data type. Prior to creating a record, clients must encode the binary file data as base64. Upon receiving an API response, clients must decode the base64 data to binary. The SOAP client usually handles this conversion.

## Maximum Static Resource Size

You can create or update static resources to a maximum size of 5 MB. An organization can have up to 250 MB of static resources, total.

