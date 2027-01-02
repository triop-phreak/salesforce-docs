---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c1a86f3b650536d851658170cb135e9e876f265c66877e7eb35d7a4eb7cf276
title: PromTmplExtdRewardDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-promtmplextdrewarddef.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-promtmplextdrewarddef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6605dc8feba55bac692fc5feaa0bcf716168de2d9a3e1a611c1ffb280a3e7813
products:
  - Marketing
---

# PromTmplExtdRewardDef

Represents a junction between promotion template and extended reward definition. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AudienceType`

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Indicates the reward type for the Advocate or Friend.

Possible values are:

-   `Advocate`
-   `Friend`—For B2B referral programs friend represents referred party

The default value is `Advocate`.

### `ExtendedRewardDefinitionId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The ID of the reward definition associated with the promotion template.

This field is a relationship field.

**Relationship Name:** ExtendedRewardDefinition

**Refers To:** ExtendedRewardDefinition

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

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The unique number of the promotion template extended reward definition.

### `PromotionTemplateId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the parent promotion template record.

This field is a relationship field.

**Relationship Name:** PromotionTemplate

**Relationship Type:** Master-detail

**Refers To:** PromotionTemplate (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[PromTmplExtdRewardDefChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/referral_associated_objects_change_event.htm): Change events are available for the object.

[PromTmplExtdRewardDefHistory](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/sforce_api_associated_objects_history.htm): History is available for tracked fields of the object.

