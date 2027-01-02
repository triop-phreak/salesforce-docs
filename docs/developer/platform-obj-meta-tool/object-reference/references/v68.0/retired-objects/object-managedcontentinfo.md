---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3df7ffea809432af4325b54b5e4dafcd7cb6fa0cee29c2927fc56eedffd6ad4d
title: ManagedContentInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-managedcontentinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-managedcontentinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0f71e46bd5429aca5c308f624d59d40ed7da1fd8045b025b511669b013ebe39
products:
  - Salesforce Platform
---

# ManagedContentInfo

Allows the creation of relationship to Product using ProductMedia. This object is available in API version 49.0 to 57.0. In API version 58.0 and later, use the [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.md) object.

## Supported Calls

`describeSObjects()`

## Special Access Rules

You must have the B2B Commerce license and a CMS workspace to access a web store.

## Usage

The CMS content import process returns a ManageContentInfo ID for each piece of content. The ManagedContentInfo entity has a 1:1 relationship with ProductMedia. To create this relationship, ProductMedia must be associated with a Product entity, for example, Product > ProductMedia > ManagedContentInfo. Use the ID to associate content uploaded through the API with the ProductMedia entity
