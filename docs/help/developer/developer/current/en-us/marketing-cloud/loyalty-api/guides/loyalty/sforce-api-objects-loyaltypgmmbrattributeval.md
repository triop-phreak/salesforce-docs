---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0777b315aeb6b58aa8d536b8ec274251f232c67446c7957de54b1fe10e9faeb0
title: LoyaltyPgmMbrAttributeVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltypgmmbrattributeval.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmmbrattributeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 146844f96d83d793a5acdb99e8db86a0b33520b74566b2aee86b4839726fdaa6
products:
  - Loyalty Management
---

# LoyaltyPgmMbrAttributeVal

Represents information about the value reached by a loyalty program member for an engagement attribute. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`

## Fields

### CumulativeValue

**Type:** double

**Properties:** Create, Filter, Nillable, Sort

**Description:** The cumulative value achieved by a loyalty program member for the related loyalty program engagement attribute across all the periods.

### CurrentValue

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The value achieved by a loyalty program member for the related loyalty program member engagement attribute in during a specific period.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The end date of the period for which the member's progress towards achieving the related engagement attribute target is tracked.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastResetDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The date on which the related loyalty program member's current value was last reset.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyPgmEngmtAttributeId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The loyalty program engagement attribute that’s related to the loyalty program member engagement attribute value.

This is a relationship field.

**Relationship Name:** LoyaltyPgmEngmtAttribute

**Relationship Type:** Lookup

**Refers To:** LoyaltyPgmEngmtAttribute

### LoyaltyProgramMemberId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The loyalty program member that’s related to the loyalty program member engagement attribute value.

This is a relationship field.

**Relationship Name:** LoyaltyProgramMember

**Relationship Type:** Master-detail

**Refers To:** LoyaltyProgramMember

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the loyalty program engagements attribute related to the loyalty program member engagement attribute value.

### ResetCount

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The number of times the current value of the engagement attribute is reset.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The start date of the period for which the member's progress towards achieving the related engagement attribute target is tracked.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyPgmMbrAttributeValChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.
