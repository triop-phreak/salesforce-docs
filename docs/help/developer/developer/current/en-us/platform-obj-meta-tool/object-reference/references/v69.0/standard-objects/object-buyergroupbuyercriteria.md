---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 573d1bb9ec7da74278d914d3096241830146715b3b7fdc066efd47007a9b0486
title: BuyerGroupBuyerCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyergroupbuyercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergroupbuyercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4266761a4521b90d10b939801fcf293b95adcf58b1ad15d791bb607ddd18c9bb
products:
  - Salesforce Platform
---

# BuyerGroupBuyerCriteria

Associates a buyer group that is enabled for webstores supporting multiple languages and currencies with BuyerCriteria that define those languages and currencies.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyerCriteriaId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. ID of the buyer criteria this record is associated with.

This field is a relationship field.
- **Relationship name:** BuyerCriteria
- **Relationship type:** relationship
- **Refers to:** [BuyerCriteria](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyercriteria.html)

### BuyerGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the buyer group this record is associated with.

This field is a relationship field.
- **Relationship name:** BuyerGroup
- **Relationship type:** masterdetail
- **Refers to:** [BuyerGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergroup.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of this record.

## Usage

BuyerGroupBuyerCriteria is related to objects that enable a localized buyer experience. Together, these objects provide buyers with dynamic access to the qualifiers (entitlements, price books, and promotions) associated with their buyer group when they browse and shop in webstores with localized languages and currencies. The related objects are as follows:

- BuyerGroup - stores keys that link member entitlements, price books, promotions, and shipping methods to either a single currency and language or to multiple currencies and languages.
- BuyerCriteria - represents locales (languages and currencies) that are enabled for BuyerGroup members when they shop in webstores with localized currencies and languages.
- BuyerGroupBuyerCriteria - associates a buyer group that is enabled for webstores with multiple languages and currencies with BuyerCriteria that define those languages and currencies.
- BuyerGroupRelatedObject - allows BuyerGroup qualifiers (entitlements, price books, and promotions) to be available in multiple languages and currencies without duplicating the qualifiers for each language and currency.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BuyerGroupBuyerCriteriaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BuyerGroupBuyerCriteriaChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 59.0.

