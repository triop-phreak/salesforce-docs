---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d3ca8b4ceb7c0ca152e91ca35ac4a91e96f72f9a1266ff582bbd2a4b4135c6c
title: OutboundEngmtContentRsrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/referral-api-objects-outboundengmtcontentrsrc.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-api-objects-outboundengmtcontentrsrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f7cb3ce687447989f8c082e7da111e418d740b25ec7164783a316aa03677256
products:
  - Marketing
---

# OutboundEngmtContentRsrc

Represents the details of an outbound engagement. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Description`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of the outbound engagement item.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### `Name`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the outbound engagement item.

### `OutboundEngagementTmplViewId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The ID of the outbound engagement template view that's used by the outbound engagement item.

This field is a relationship field.

**Relationship Name:** OutboundEngagementTmplView

**Refers To:** OutboundEngagementTmplView

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner of the record.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Refers To:** Group, User

### `ResourceReferenceRecordId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The engagement resource for which the outbound engagement item is created.

This field is a relationship field.

**Relationship Name:** ResourceReferenceRecord

**Refers To:** Campaign

### `Status`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The lifecycle status of the outbound engagement item.

Possible values are:

-   `Completed`
-   `Failed`
-   `InProgress`
-   `PartialSuccess`
-   `Send`

### `StatusReason`

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the reason for failure of the outbound engagement item.

### `TargetReferenceRecordId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the record for which the outbound engagement item is created.

This field is a polymorphic relationship field.

**Relationship Name:** TargetReferenceRecord

**Refers To:** Promotion

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[OutboundEngmtContentRsrcShare](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/sforce_api_associated_objects_share.htm): Sharing is available for the object.

