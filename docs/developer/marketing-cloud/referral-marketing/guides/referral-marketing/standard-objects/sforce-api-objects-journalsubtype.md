---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b4d7a1c984550fa35a782cd86129d417793bfbbf94cff869c6b5ca3365491f6
title: JournalSubType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-journalsubtype.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-journalsubtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c694ac62389e9ff6d2e213b9eb57b3c103e039c102680ff1715b4bf8772f6f43
products:
  - Marketing
---

# JournalSubType

Represents a subcategory of transaction journals. Journal subtypes identify the type of advocate or referred party activity for which transaction journals are created. This object is available in API version 59.0 and later.

Referral Marketing provides journal subtypes that you can use to create custom processes for referral promotion based on your company’s requirements.

These subtypes are provided by default for B2C referral programs:

-   Advocate Enrollment—Used for transaction journals that are created when an existing customer joins as an advocate of the referral program.
-   Advocate Reward—Used for transaction journals that are created to reward advocates after their referrals sign up.
-   Referral Purchase—Used for transaction journals that are created when a referral completes a purchase.
-   Referral Signup—Used for transaction journals that are created when a referral signs up as a new customer.
-   Member Purchase—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this journal subtype to customize or extend your implementation.

These subtypes are provided by default for B2B referral programs:

-   Advocate Enrollment—Used for transaction journals that are created when an existing partner joins as an advocate of the referral program.
-   Advocate Reward—Used for transaction journals that are created to reward advocates.
-   Referral Lead Creation—Used for transaction journals that are created when a lead record is created for a referred party.
-   Referral Qualification—Used for transaction journals that are created when a referral lead qualifies.
-   Referred Party Reward—Used for transaction journals that are created to reward a referred party.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Description`

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description or the use of the journal subtype.

### `JournalTypeId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the journal type associated with the journal subtype. In Referral Marketing, journal subtypes are always associated with the Referral journal type.

This field is a relationship field.

**Relationship Name:** JournalType

**Relationship Type:** Lookup

**Refers To:** JournalType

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

**Description:** The name of the journal subtype.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[JournalSubTypeHistory](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

