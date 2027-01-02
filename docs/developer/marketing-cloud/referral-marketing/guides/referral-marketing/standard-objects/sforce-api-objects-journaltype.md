---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a17708c9bcaf80096b18af70314ef55135e8fbbd4277f992515fd4c0e5f831cc
title: JournalType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-journaltype.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-journaltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a85060c1ce178c4598b599bf256d844a59dd81cf72ff72ee8fa88b88b29e67cb
products:
  - Marketing
---

# JournalType

Represents a category of transaction journal. Journal types identify the reason for which transaction journals are created. This object is available in API version 59.0 and later.

Referral Marketing provides the following journal types by default:

-   Referral—This journal type is used to identify all transaction journals that are created for your referral programs.
-   Manual Points Adjustment—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this journal type to customize or extend your implementation.
-   Qualifying Points Reset—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this journal type to customize or extend your implementation.

**tip:** Transaction Journals are automatically created for referral events like referral signup, referral purchase, and member reward. The transaction journals are associated with the Referral journal type. For your custom processes, we recommend creating journal subtypes associated with the Referral journal type instead of creating journal types.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Description`

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description or the use of the journal type.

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

**Description:** The name of the journal type.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner ID of the journal type.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### `ProcessType`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. The type of business process for which you want to use the journal type. For business processes related to Referral Marketing, enter Referral.

Possible values are:

-   `Loyalty`
-   `Referral`

The default value is `Loyalty`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[JournalTypeHistory](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

[JournalTypeOwnerSharingRule](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-ownersharingrule.md): Sharing rules are available for the object.

[JournalTypeShare](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-share.md): Sharing is available for the object.

