---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65585cd0a50c1cbc70b95731262c1347cb30132d2fa6003a2b4e6ff5cadcaeab
title: WorkPlanSelectionRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workplanselectionrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplanselectionrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61a57b04a1b40e32031ac7d8ddfa16cb593688fcf1b7a9f5c6c8d29f52e53f3e
products:
  - Salesforce Platform
---
# WorkPlanSelectionRule

Represents a rule that selects a work plan for a work order or work order line item.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the asset.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the selection rule.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Controls whether this selection rule is active (`true`) or not (`false`). Default is `false`. Label is Active.

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the location.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the product. Label is Product.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ServiceContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ServiceContract
- **Relationship type:** relationship
- **Refers to:** [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html)

### ServiceTerritoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the service territory.
- **Relationship name:** ServiceTerritory
- **Relationship type:** relationship
- **Refers to:** [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html)

### WorkPlanSelectionRuleNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated number of the work plan selection rule, for example, WPSR-0001.

### WorkPlanTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The ID of the work plan template.
- **Relationship name:** WorkPlanTemplate
- **Relationship type:** relationship
- **Refers to:** [WorkPlanTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workplantemplate.html)

### WorkTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the work type.
- **Relationship name:** WorkType
- **Relationship type:** relationship
- **Refers to:** [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkPlanSelectionRuleChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [WorkPlanSelectionRuleFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkPlanSelectionRuleHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [WorkPlanSelectionRuleOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkPlanSelectionRuleShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

