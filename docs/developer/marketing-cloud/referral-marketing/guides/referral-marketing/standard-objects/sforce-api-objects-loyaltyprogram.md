---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af7d69e075b8c4c741a25ea957328ae778f59fae7b873edfc346b7305c75c8b6
title: LoyaltyProgram
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogram.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-loyaltyprogram.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9297c681d8fa7533e8882368b7e23d603b26f546c4a6a822b32c2336084e067
products:
  - Marketing
---

# LoyaltyProgram

Represents the referral program. All records related to the referral program’s promotions, rewards, advocates, and referrals are associated with the referral program. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Description`

**Type:** string

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description or the business value of the referral program.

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

**Description:** The name of the referral program.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner of the referral program.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### `Status`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Specifies the status of the referral program.

Possible values are:

-   `Active`
-   `Inactive`

The default value is `Active`.

### `SubType`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Required. Specifies the type of referral program.

Possible values are:

-   For B2B referral programs: `B2B — Business to Business`
-   For B2C referral programs: `B2C — Business to Customer`

### `Type`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Specifies the type of program.

Possible values are:

-   `REFERRAL_PROGRAM`
-   `LOYALTY_PROGRAM`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this value to customize or extend your implementation.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[LoyaltyProgramFeed](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-feed.md): Feed tracking is available for the object.

[LoyaltyProgramHistory](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

[LoyaltyProgramOwnerSharingRule](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-ownersharingrule.md): Sharing rules are available for the object.

[LoyaltyProgramShare](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-share.md): Sharing is available for the object.

