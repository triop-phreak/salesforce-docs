---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ef1fbf5b545c61a3c846fd78cf4afe72912eda78b04116bae1f03844c2285c9
title: BuyerCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyercriteria.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8e6cbb6d119c78ebf12d3d2c8d7ee72638fa37d238524c9b60a889f6bb30e31
products:
  - Salesforce Platform
---

# BuyerCriteria

Represents the buyer context qualifier of locale for any buyer groups of type Market

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CriteriaKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The label displayed to list supported markets with associated languages and currencies.
- **Possible values:**
  - **Locale** — Locale
  - **DataCloudSegment** — DataCloudSegment

### CriteriaKeyType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Defines the type of key.
- **Possible values:**
  - **SessionAttributes** — SessionAttributes
  - **DataCloudObjects** — DataCloudObjects

### CriteriaReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Relationship name:** CriteriaReference
- **Relationship type:** relationship
- **Refers to:** MarketSegment

### CriteriaValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** Required. The value of a `Locale`. For example, `fr-FR.`

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The supported criteria in this record.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the buyer group the criteria apply to.

## Usage

BuyerCriteria is related to objects that enable a localized buyer experience. Together, these objects provide buyers with dynamic access to the qualifiers (entitlements, price books, and promotions) associated with their buyer group when they browse and shop in webstores with localized languages and currencies. The related objects are as follows:

- BuyerGroup - stores keys that link member entitlements, price books, promotions, and shipping methods to either a single currency and language or to multiple currencies and languages.
- BuyerCriteria - represents locales (languages and currencies) that are enabled for BuyerGroup members when they shop in webstores with localized currencies and languages.
- BuyerGroupBuyerCriteria - associates a buyer group that is enabled for webstores with multiple languages and currencies with BuyerCriteria that define those languages and currencies.
- BuyerGroupRelatedObject - allows BuyerGroup qualifiers (entitlements, price books, and promotions) to be available in multiple languages and currencies without duplicating the qualifiers for each language and currency.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BuyerCriteriaFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [BuyerCriteriaHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BuyerCriteriaOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [BuyerCriteriaShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

