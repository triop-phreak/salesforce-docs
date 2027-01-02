---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 186a67bdde7f02b555c7bc6fc234c13c2afb43532e4f8aabc43f65028b869c4c
title: QuoteLineRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-quotelinerelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelinerelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56d83b29d71213b5cbf1c7a4cbddc34c85055d8187694fd3938e46412dc909c9
products:
  - Salesforce Platform
---
# QuoteLineRelationship

Describes the relationship between quote line items, such as items in a bundle.

## Version

Introduced in API version 57.0.

This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Subscription Management or Revenue Cloud is enabled.

## Fields

### AssociatedQuantScaleMethod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** How to scale the quantity of the associated quote line, relative to the main quote line. If this field has a non-null value, you can't edit the associated quote line's quantity.

The default value is `Proportional`.
- **Possible values:**
  - **Constant** — Constant — The associated quote’s line quantity remains the same in relation to the main quote line’s quantity. For example, the main quote line has a quantity of one and the associated quote line has a quantity of one. If you increase the quantity of the main quote line to two, the associated quote line’s quantity remains at one.
  - **Proportional** — Proportional (default) — The associated order’s item quantity increases or decreases based on the main quote line’s quantity. For example, the main quote line has a quantity of one and the associated quote line has a quantity of two. If you increase the quantity of the main quote line to two, the associated quote line’s quantity increases to four.
- **Default value:** Proportional

### AssociatedQuoteLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique identifier of the associated quote line item.

This field is a relationship field. In a bundle relationship, this quote line is the bundle component.
- **Relationship name:** AssociatedQuoteLine
- **Relationship type:** relationship
- **Refers to:** [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

### AssociatedQuoteLinePricing

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates how the associated quote line item is priced relative to the main quote line item.
- **Possible values:**
  - **IncludedInBundlePrice** — IncludedInBundlePrice — The associated quote line’s cost is $0 because it’s included in the bundle’s price.
  - **NotIncludedInBundlePrice** — NotIncludedInBundlePrice — The associated quote line has a cost because it’s not included in the bundle’s price.

### AssociatedQuoteLineRole

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Describes the position of the associated quote line item in the relationship.
- **Possible values:**
  - **BundleComponent** — BundleComponent — The associated quote line item is part of a bundle.
  - **SetComponent** — SetComponent — The associated quote line item is part of a set.
  - **ClassificationComponent** — ClassificationComponent — The associated quote line item is a product classification component.

### IsPriceInclusive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 66.0
- **Description:** Indicates whether child products are included in the root bundle price. If set to `true`, the price of each child product is zero.

The default value is `false`.
- **Default value:** false

### MainQuoteLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique identifier of the main quote line item.

This field is a relationship field. In a bundle relationship, this quote line is the bundle parent.
- **Relationship name:** MainQuoteLine
- **Relationship type:** masterdetail
- **Refers to:** [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

### MainQuoteLineRole

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Indicates the position of the main quote line item in the relationship.
- **Possible values:**
  - **Bundle** — Bundle — The main quote line item is the bundle parent.
  - **Set** — Set — The main quote line item is the set parent.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the quote line relationship.

### ProductRelatedComponentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 59.0
- **Description:** The ID of the product related component.

This field is a relationship field.
- **Relationship name:** ProductRelatedComponent
- **Relationship type:** relationship
- **Refers to:** [ProductRelatedComponent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelatedcomponent.html)

### ProductRelationshipTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The unique identifier of record that describes the relationship between the main and associated quote lines.

This field is a relationship field.
- **Relationship name:** ProductRelationshipType
- **Relationship type:** relationship
- **Refers to:** [ProductRelationshipType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelationshiptype.html)

### QuoteId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier of the quote to which the main and associated quote lines belong.

This field is a relationship field.
- **Relationship name:** Quote
- **Relationship type:** relationship
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### RootQuoteLineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The root quote line for the quote line relationship. In a bundle relationship, the root quote line is the root bundle.

This field is a relationship field.
- **Relationship name:** RootQuoteLine
- **Relationship type:** relationship
- **Refers to:** [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [QuoteLineRelationshipFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [QuoteLineRelationshipHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

