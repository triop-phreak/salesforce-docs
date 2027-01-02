---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02c03fe38852eca98ed03f3006e396a4365deed819d21b418dacaaecfd82aeba
title: vlocity_cmt__SalesConfigTemplateTagLink__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/objects/SalesConfigTemplateTagLink.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/SalesConfigTemplateTagLink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f73c258428c7ac2569ad36d67fb3c6b7d94747e7d7ad3fb8f70a48183397153c
products:
  - Industry Solutions
---
# vlocity_cmt\_\_SalesConfigTemplateTagLink\_\_c

## Summary

Represents the junction record that links a sales configuration template to a sales configuration template tag.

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

### vlocity_cmt\_\_SalesConfigTemplateId\_\_c

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The sales config template associated with the sales config template tag link. This field is a relationship field.
- **Relationship Name:** vlocity_cmt\_\_SalesConfigTemplateId\_\_r
- **Relationship Type:** Master-detail
- **Refers To:** vlocity_cmt\_\_SalesConfigTemplate\_\_c (the master object)

### vlocity_cmt\_\_SalesConfigTemplateTagId\_\_c

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The sales config template tag associated with the sales config template tag link. This field is a relationship field.
- **Relationship Name:** vlocity_cmt\_\_SalesConfigTemplateTagId\_\_r
- **Relationship Type:** Master-detail
- **Refers To:** vlocity_cmt\_\_SalesConfigTemplateTag\_\_c (the detail object)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- **vlocity_cmt\_\_SalesConfigTemplateTagLink\_\_cChangeEvent** - Change events are available for the object.
- **vlocity_cmt\_\_SalesConfigTemplateTagLink\_\_cFeed** - Feed tracking is available for the object.
- **vlocity_cmt\_\_SalesConfigTemplateTagLink\_\_cHistory** - History is available for tracked fields of the object.
- **vlocity_cmt\_\_SalesConfigTemplateTagLink\_\_cOwnerSharingRule** - Sharing rules are available for the object.
- **vlocity_cmt\_\_SalesConfigTemplateTagLink\_\_cShare** - Sharing is available for the object.
