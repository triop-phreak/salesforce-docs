---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c09748d4d702fd03f76bfe393ed0e1c9b2d8ae5960cf6ad0cef62e9cabe9054d
title: ManagedContentVariant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-managedcontentvariant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontentvariant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1ef2e79a44b83f54c0535a835c0b1f1a1c2153e5ef2517869658887ffd15a2a
products:
  - Salesforce Platform
---
# ManagedContentVariant

Represents a variant of a managed content item. 

Managed content variants are associated with a `ManagedContent` object. The managed content and variants are counted as one content record in your Salesforce org.

For example, say you have a managed content item of content type News and a default language of English. When you translate the News content into other languages such as Spanish, Japanese, and French, a managed content variant for each language is created.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- `ManagedContentVariant` is available when the Digital Experiences app is enabled.

## Fields

### ContentTypeFullyQualifiedName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0
- **Description:** The fully qualified name of the content type of this CMS content. In an enhanced CMS workspace, the `ContentTypeFullyQualifiedName` for each standard content type is:

- News: `sfdc_cms__news`
- Image: `sfdc_cms__image`
- Document: `sfdc_cms__document`

The `ContentTypeFullyQualifiedName` for a custom content type is the same as the developer name of the custom content type.

### IsPublished

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the managed content variant is published to a channel.

This field is calculated.
- **Default value:** false

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Language of the variant.

### ManagedContentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Globally unique identifier for the managed content item.

This field is a relationship field.
- **Relationship name:** ManagedContent
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### ManagedContentKey

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Globally unique identifier for managed content that associates with the managed content variant.

### ManagedContentVariantStatus

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Publication status of the managed content.
- **Possible values:**
  - **Draft**
  - **Published**
  - **Revised**

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Name of the managed content variant.

### UrlName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** URL name of the managed content variant.

### VariantType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Type of variant.
- **Possible values:**
  - **Content**

## Usage

Managed content variants are associated with a `ManagedContent` object. The managed content and managed content variants are counted as one content record in your Salesforce org.

`ManagedContentVariant` can be queried through the public sObject API. Use this object to retrieve information for a specific content in a certain language and format of a managed content.

