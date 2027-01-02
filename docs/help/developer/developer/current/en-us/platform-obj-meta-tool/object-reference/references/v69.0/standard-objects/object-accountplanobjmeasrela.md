---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f467dca10f646b3327459b7df4e21fa4ea0a3af35d33c948f87d18375724d85
title: AccountPlanObjMeasRela
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountplanobjmeasrela.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjmeasrela.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0852d5a04eb45e20ed24b256185c07a642ce82588d481260c3e89c57f7933c54
products:
  - Salesforce Platform
---

# AccountPlanObjMeasRela

Represents a junction between an account plan objective measure and the related objects.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### AccountPlanObjectiveMeasureId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The account plan objective measure associated with the record.

This field is a relationship field.
- **Relationship name:** AccountPlanObjectiveMeasure
- **Relationship type:** masterdetail
- **Refers to:** [AccountPlanObjectiveMeasure](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjectivemeasure.html)

### LinkStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the account plan objective measure relation record.

### ReferenceRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The record of the object associated with the account plan objective measure.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceRecord
- **Relationship type:** polymorphic
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), FinancialDeal, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [PartnerMarketingBudget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnermarketingbudget.html), [PartnerFundAllocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundallocation.html), [PartnerFundClaim](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundclaim.html), [PartnerFundRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-partnerfundrequest.html), EnablementPgmAccountSummary, [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AccountPlanObjMeasRelaChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AccountPlanObjMeasRelaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

