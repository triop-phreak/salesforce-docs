---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cdd820ffae3cf4166366454e2c2ab68ba3616fb08b55bb2e3db653cc57bb540
title: LoyaltyMembershipLifecycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltymembershiplifecycle.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltymembershiplifecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0774ed76152bccd81718729b102c0deb911700c4ede2a2bb6995429f2e25ab3d
products:
  - Loyalty Management
---

# LoyaltyMembershipLifecycle

Represents information about a member's lifecycle in the loyalty program. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comment

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The comments for the member's lifecycle event.

### EffectiveEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date till when the member's lifecycle event is effective.

### EffectiveEndDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The start date and time of the lifecycle event.

### EffectiveStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date from when the member's lifecycle event is effective.

### EffectiveStartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The start date and time of the lifecycle event.

### ExternalIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The external identifier of the member's lifecycle event.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyMemberTierId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the loyalty member tier associated with the loyalty membership lifecycle.

This field is a relationship field.

**Relationship Name:** LoyaltyMemberTier

**Refers To:** LoyaltyMemberTier

### LoyaltyProgramMemberId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The loyalty program member whose lifecycle is tracked.

This field is a relationship field.

**Relationship Name:** LoyaltyProgramMember

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

### MembershipStatus

**Type:** picklist

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. Specifies the status of the member's lifecycle event.

### MembershipType

**Type:** picklist

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. Specifies the type of lifecycle event of the member.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Name of the lifecycle event.

### OrderItemId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The order associated with the lifecycle event.

This field is a relationship field.

**Relationship Name:** OrderItem

**Relationship Type:** Lookup

**Refers To:** OrderItem

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyMembershipLifecycleHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

