---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c72ba5e51a1b628687224feb9fd7bea8ab1036a2b6f3e8cb74d62b56d324aff0
title: PromotionTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-promotiontemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-promotiontemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cc92d06a99e25291ccdf28dbe58d825f997a6f7e09c5e4b8079f204457a5886
products:
  - Marketing
---

# PromotionTemplate

Represents the JSON configuration and details of a referral promotion template. This object is available in API version 61.0 and later.

You can create a promotion template and use the template to create promotions. After you create a promotion template, these PromotionStageTemplate records are automatically created and associated with the promotion template.

For B2C referral programs:

-   Promotion Launched
-   Advocate Joins Promotion
-   Advocate Refers Friend
-   Friend Signs Up
-   Friend Completes First Purchase

The Refer a Friend promotion template and its related PromotionStageTemplate records are provided by default for B2C referral programs.

For B2B referral programs:

-   Promotion Launched
-   Advocate Joins Promotion
-   Advocate Submits Referral
-   Referral Qualifies
-   Referral Closure/Converts

The Refer a Lead promotion template and its related PromotionStageTemplate records are provided by default for B2B referral programs.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Description`

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the referral promotion template.

### `DeveloperName`

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The developer name of the referral promotion template.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### `LoyaltyProgramId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the referral program that the referral promotion template is a part of.

This field is a relationship field.

**Relationship Name:** LoyaltyProgram

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgram

### `Name`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the referral promotion template.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner of the record.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### `Status`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the status of the referral promotion template.

Possible values are:

-   `Active`
-   `Draft`
-   `Inactive`

The default value is `Draft`.

### `TemplateCategory`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of referral promotion template.

Possible values are:

-   `Loyalty`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this value to customize or extend your implementation.
-   `Referral`

The default value is `Referral`.

### `TemplateVersion`

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The version number of the referral promotion template.

### `TemplateCategory`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of promotion template based on target markets.

Possible values are:

-   `B2B - Business to Business`
-   `B2C - Business to Customer`

The default value is `B2C - Business to Customer`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[PromotionTemplateShare](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-share.md): Sharing is available for the object.

