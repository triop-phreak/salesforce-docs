---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 726ce5f435ca5c185c49d25ad7a14b4763209cb38337990c5fbc9acd5fa51bdb
title: AccountPlanStkhldrProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-accountplanstkhldrproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-accountplanstkhldrproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9951dcd9415f5eecc32d1d6f45d476cd64a8f526fdba66d92a449671611f9c58
products:
  - Life Sciences
---

# AccountPlanStkhldrProduct

Represents a junction between an account plan stakeholder and a product. Stores information about the products associated with a stakeholder for an account plan. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountPlanStakeholderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The account plan stakeholder associated with the account plan.

  This field is a relationship field.

- **Relationship Name**: AccountPlanStakeholder
- **Relationship Type**: Master-detail
- **Refers To**: AccountPlanStakeholder (the master object)

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional description about the relationship between the account plan, account plan stakeholder, and the associated products.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the account plan stakeholder product record.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The product associated with the account plan stakeholder.

  This field is a polymorphic relationship field.

- **Relationship Name**: Product
- **Refers To**: LifeSciMarketableProduct, Product2

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into this object.

### StakeholderName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the referenced stakeholder, defined as an account or contact.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [AccountPlanStkhldrProductChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [AccountPlanStkhldrProductFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [AccountPlanStkhldrProductHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.
