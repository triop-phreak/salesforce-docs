---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4dee89f8d92c3a655c95e82d953ea373ae7a1d59157790f702ffaed53263f2a
title: LoyaltyPgmPartnerCurrency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltypgmpartnercurrency.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmpartnercurrency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc5e09d75fbe1c56cfd447bdce15e0b7312c6302ab651ed30974da01d42cfb26
products:
  - Loyalty Management
---

# LoyaltyPgmPartnerCurrency

Represents a junction between a loyalty program partner and a loyalty program currency. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccrualConversionFactor

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The factor by which points earned by a loyalty program member for an accrual-type transaction are converted to determine the number of points to be debited from the associated loyalty program partner's points balance or balance amount.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramCurrencyId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The loyalty program currency associated with the loyalty program partner currency record.

This is a relationship field.

**Relationship Name:** LoyaltyProgramCurrency

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramCurrency

### LoyaltyProgramPartnerId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The loyalty program partner associated with the loyalty program partner currency record.

This is a relationship field.

**Relationship Name:** LoyaltyProgramPartner

**Relationship Type:** Master-detail

**Refers To:** LoyaltyProgramPartner

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the loyalty program partner currency.

### RedemptionConversionFactor

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The factor by which points redeemed by a loyalty program member for a redemption-type transaction are converted to determine the number of points or amount to be credited to the associated loyalty program partner's points balance or balance amount.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyPgmPartnerCurrencyHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

