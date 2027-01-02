---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58ab121e9ed958b8995696804f3373873ba3c95b60dfea479cd8182c17dfb0a5
title: vlocity_cmt__SalesConfigTemplate__c
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/objects/SalesConfigTemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/SalesConfigTemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c04ab2de61e745e32e48433d2eb7c6c390227289d59515ec7b6d6e174694044e
products:
  - Industry Solutions
---
# vlocity_cmt\_\_SalesConfigTemplate\_\_c

## Summary

Represents the sales configuration template used to reference a template quote or order.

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
- **Description:** Stores the name of the sales config template.

### vlocity_cmt\_\_Category\_\_c

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the category of the sales config template.

### vlocity_cmt\_\_Description\_\_c

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the sales config template.

### vlocity_cmt\_\_Status\_\_c

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the status of the sales config template, such as Draft, In Review, Approved, or Obsolete.
- **Possible Values:**
  - `Approved`
  - `Draft`
  - `In Review`
  - `Obsolete`
- **Default Value:** `Draft`

### vlocity_cmt\_\_TemplateOrderId\_\_c

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order record associated with the sales config template. This field is a relationship field.
- **Relationship Name:** vlocity_cmt\_\_TemplateOrderId\_\_r
- **Refers To:** Order

### vlocity_cmt\_\_TemplateQuoteId\_\_c

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The quote record associated with the sales config template. This field is a relationship field.
- **Relationship Name:** vlocity_cmt\_\_TemplateQuoteId\_\_r
- **Refers To:** Quote

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- **vlocity_cmt\_\_SalesConfigTemplate\_\_cChangeEvent** - Change events are available for the object.
- **vlocity_cmt\_\_SalesConfigTemplate\_\_cFeed** - Feed tracking is available for the object.
- **vlocity_cmt\_\_SalesConfigTemplate\_\_cHistory** - History is available for tracked fields of the object.
- **vlocity_cmt\_\_SalesConfigTemplate\_\_cOwnerSharingRule** - Sharing rules are available for the object.
- **vlocity_cmt\_\_SalesConfigTemplate\_\_cShare** - Sharing is available for the object.
