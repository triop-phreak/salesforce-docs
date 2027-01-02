---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb79c1880d917db9e2a3dc7456c0d24e2262819cd7e0958a42bc12a8c47914cf
title: LoyaltyPgmPtnrPrepaidPack
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltypgmptnrprepaidpack.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmptnrprepaidpack.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb1fde17a43e2eaa4f7b9930a3def1a06d6e0c9ad79776521c8ac2ee7a087595
products:
  - Loyalty Management
---

# LoyaltyPgmPtnrPrepaidPack

Represents information about a prepaid set of points purchased by a loyalty program partner. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date until when the loyalty program partner prepaid pack is effective.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramPartnerId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The loyalty program partner associated with the loyalty program partner prepaid pack.

This is a relationship field.

**Relationship Name:** LoyaltyProgramPartner

**Relationship Type:** Master-detail

**Refers To:** LoyaltyProgramPartner

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the prepaid points pack.

### OrderId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The order associated with the loyalty program partner prepaid pack.

This is a relationship field.

**Relationship Name:** Order

**Relationship Type:** Lookup

**Refers To:** Order

### PurchaseDate

**Type:** date

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The date when the prepaid pack was purchased by the loyalty program partner.

### PurchasedPoints

**Type:** double

**Properties:** Create, Filter, Sort

**Description:** Required. The number of points credited to the associated loyalty program partner when a prepaid pack of points is purchased.

### RemainingPoints

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The number of points remaining in the loyalty program partner's prepaid pack.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyPgmPtnrPrepaidPackHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

