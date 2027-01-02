---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 477bfcb82cf30564e24c362f2a9b64e8515b2082df93ca311e197658be91c263
title: LoyaltyProgramProcessRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogramprocessrule.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-loyaltyprogramprocessrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 271336a41ce5ff07e2944c2956b51057af3d029b9de701ae0a077b9771730231
products:
  - Marketing
---

# LoyaltyProgramProcessRule

Represents the details of a rule in a loyalty program process. This object is available in API version 59.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### `IsProcessEligibilityRule`

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the rule is used to decide transaction journals’ eligibility for a process (`true`) or not (`false`).

The default value is `false`.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### `LoyaltyProgramProcessId`

**Type:** reference

**Properties:** Filter, Group, Sort

**Description:** The ID of the loyalty program process that the rule is a part of.

This field is a relationship field.

**Relationship Name:** LoyaltyProgramProcess

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramProcess

### `Name`

**Type:** string

**Properties:** Filter, Group, idLookup, Sort

**Description:** The name of the rule.

### `PromotionId`

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The ID of the promotion associated with the rule.

This field is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### `Status`

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The status of the rule.

Possible values are:

-   `Active`
-   `Draft`
-   `Inactive`

The default value is `Draft`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[LoyaltyProgramProcessRuleHistory](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

