---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7789f69d44725c3ff94fb35b4ae0410a0fdad8d713008a66ca5df00188de22e9
title: ProviderVisitProdDiscussion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-providervisitproddiscussion.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-providervisitproddiscussion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c7d960b86403aec3aeec17f2aa828272ba3bcdba3ad34df4c8f3e90c45e2cb3
products:
  - Life Sciences
---

# ProviderVisitProdDiscussion

Represents any additional notes or information regarding the products discussed during a visit to a health care provider. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Information captured on signature capture or provider visit submission for auditability.

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO currency code associated with the currency values allowed by the Salesforce org. Available only for Salesforce orgs with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `USD`—U.S. Dollar

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the provider visit product discussion.

### Note

- **Type**: textarea
- **Properties**: Create, Update
- **Description**: Required. Notes associated with the product discussion.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner or creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProviderVisitId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The provider visit associated with the product discussion.

  This field is a relationship field.

- **Relationship Name**: ProviderVisit
- **Refers To**: ProviderVisit

### ProviderVisitProductDtlId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The detailing product associated with the product discussion.

  This field is a relationship field.

- **Relationship Name**: ProviderVisitProductDtl
- **Relationship Type**: Master-detail
- **Refers To**: ProviderVisitProdDetailing (the master object)

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.

### VisitId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Required. Associated visit record.

  This field is a relationship field.

- **Relationship Name**: Visit
- **Refers To**: Visit

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderVisitProdDiscussionFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ProviderVisitProdDiscussionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ProviderVisitProdDiscussionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
