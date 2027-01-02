---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3ef32d152033612fe33d57f4ce8c73c0a3f055a2f168a299701e830ee6db5fb
title: LoyaltyPartnerProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltypartnerproduct.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypartnerproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 225155f043121e13755aa22d82f5af0122bf6a2d951396279a2996dd75d4b12c
products:
  - Loyalty Management
---

# LoyaltyPartnerProduct

Represents products and product categories offered by loyalty partners. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date on which a partner ends the offering of a product for accrual or redemption.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyPartnerId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the loyalty program partner.

This is a relationship field.

**Relationship Name:** LoyaltyPartner

**Relationship Type:** Master-detail

**Refers To:** LoyaltyProgramPartner

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the loyalty partner product.

### PartnerCategoryDerivedFieldId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** A lookup field to show product category in Partner Product.

This is a relationship field.

**Relationship Name:** PartnerCategoryDerivedField

**Relationship Type:** Lookup

**Refers To:** ProductCategory

### PartnerProductCost

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The cost incurred by the partner when members redeem the product during the promotion. This field is available in API version 55.0 and later.

### ProductDerivedFieldId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** A lookup field to show product in Partner Product.

This is a relationship field.

**Relationship Name:** ProductDerivedField

**Relationship Type:** Lookup

**Refers To:** Product2

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. ID of the partner product.

This is a polymorphic relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2, ProductCategory

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The date on which a partner starts the offering of a product for accrual or redemption.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyPartnerProductChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 52.0):** Change events are available for the object.

**[LoyaltyPartnerProductHistory (API version 52.0)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.
