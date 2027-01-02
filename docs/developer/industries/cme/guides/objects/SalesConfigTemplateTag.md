---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cdb5b67fc9a3b9978782ac4884833532ededefcb4e2787086ca189d14321f7fa
title: vlocity_cmt__SalesConfigTemplateTag__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/objects/SalesConfigTemplateTag.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/SalesConfigTemplateTag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0e71daf8e3a83b45a66008223cebaaa541aa62effc19b1251bc09e4fe2788e5
products:
  - Industry Solutions
---
# vlocity_cmt\_\_SalesConfigTemplateTag\_\_c

## Summary

Represents a tag used to categorize and filter sales configuration templates.

**API Version:** 66.0 and later

**Metadata:**

- **App Area:** REST_API, SOAP_API, Developer_Guide_Reference
- **Role:** Developer
- **Topic Type:** Reference

## Supported Calls

- `create()`
- `delete()`
- `describeLayout()`
- `describeSObjects()`
- `getDeleted()`
- `getUpdated()`
- `query()`
- `retrieve()`
- `undelete()`
- `update()`
- `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Create, Defaulted on create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the sales config template tag.

### vlocity_cmt\_\_Description\_\_c

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the sales config template tag.

### vlocity_cmt\_\_IsActive\_\_c

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the sales configuration template is active (true) or not (false).
- **Default Value:** `true`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- **vlocity_cmt\_\_SalesConfigTemplateTag\_\_cChangeEvent** - Change events are available for the object.
- **vlocity_cmt\_\_SalesConfigTemplateTag\_\_cFeed** - Feed tracking is available for the object.
- **vlocity_cmt\_\_SalesConfigTemplateTag\_\_cHistory** - History is available for tracked fields of the object.
- **vlocity_cmt\_\_SalesConfigTemplateTag\_\_cOwnerSharingRule** - Sharing rules are available for the object.
- **vlocity_cmt\_\_SalesConfigTemplateTag\_\_cShare** - Sharing is available for the object.
