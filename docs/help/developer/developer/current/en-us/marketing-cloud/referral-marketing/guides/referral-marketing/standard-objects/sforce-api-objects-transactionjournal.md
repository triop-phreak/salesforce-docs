---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b044791633adb3aa30b68e4eb9e1cafc609b0b34f87a52472822a7a7b0a803d9
title: TransactionJournal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-transactionjournal.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-transactionjournal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab4e3f6bc97f0363d23a1258e1b56c2b97aec500d97db7f4d03a3757473c7954
products:
  - Marketing
---

# TransactionJournal

Represents the details of an advocate or their referred party's activity. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `ActivityDate`

**Type:** dateTime

**Properties:** Create, Filter, Sort, Update

**Description:** Required. The date of the event.

### `ExternalTransactionNumber`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The reference number of event from an external system.

### `JournalSubTypeId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the journal subtype associated with the transaction journal. The associated journal subtype specifies the type of event for which the transaction journal is created.

This field is a relationship field.

**Relationship Name:** JournalSubType

**Relationship Type:** Lookup

**Refers To:** JournalSubType

### `JournalTypeId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the journal type associated with the transaction journal. In Referral Marketing, the journal type is always Referral.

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

### `LoyaltyProgramId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the referral program for which the transaction journal was created.

This field is a relationship field.

**Relationship Name:** LoyaltyProgram

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgram

### `MemberId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the advocate’s Loyalty Program Member record that’s associated with the transaction journal.

This field is a polymorphic relationship field.

**Relationship Name:** Member

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

### `Name`

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The unique number of the transaction journal.

### `PromotionId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the promotion for which the transaction journal was created.

This field is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### `ReferralCode`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The referral code that was used by a referred party to sign up as a new customer.

### `ReferralId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the Referral record associated with the referred party.

This field is a relationship field.

**Relationship Name:** Referral

**Relationship Type:** Lookup

**Refers To:** Referral

### `ReferredMemberId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

This field is a relationship field.

**Relationship Name:** ReferredMember

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

### `ReferredPartyId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the Contact or Person Account associated with the referred friend for a B2C referral program.

The ID of the Lead or Business Account associated with the referred party for a B2B referral program.

This field is a polymorphic relationship field.

**Relationship Name:** ReferredParty

**Relationship Type:** Lookup

**Refers To:** Account, Contact, Lead

### `Status`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. The status of the transaction journal.

Possible values are:

-   `Cancelled`—Canceled
-   `Error`
-   `Pending`
-   `Processed`
-   `Approved`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.
-   `ProcessingError`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.
-   `SystemApproved`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.
-   `SystemRejected`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

The default value is `Pending`.

### `TransactionAmount`

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

### `UsageType`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** Specifies which Salesforce product created the record.

Possible values are:

-   `Loyalty`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this value to customize or extend your implementation.
-   `Rebates`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this value to customize or extend your implementation.
-   `Referral`—Use this value for Referral Marketing activities.
-   `UnifiedPromotions`—Unified Promotions. Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this value to customize or extend your implementation. This value is available in API version 60.0 and later.

