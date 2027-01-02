---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fa5740f125f6ec6df30e3e54c969f26ac2608ca393ffc01b2d2d3e1801d8e58
title: Product2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_product2.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_product2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a5ee9e357991eafcf50c30ec17ede610b671d2c0f7e37a4058d69dddb1b870c
products:
  - Consumer Goods
---
# Product2

Represents a product that your company sells.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** A text description of this record. Label is Product Description .

### DisplayUrl

**Type:** url

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** URL leading to a specific version of a record in the linked external data source.

### ExternalDataSourceId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the related external data source.

This is a relationship field.

**Refers To:** ExternalDataSource

### ExternalId

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The unique identifier of a record in the linked external data source. For example, ID #123 .

### Family

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Name of the product family associated with this record. Possible values are: None

### GlobalTradeItemNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The primary barcode identifier for the product that enables accurate product recognition during mobile barcode scanning processes.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this record is active ( true ) or not ( false ). Inactive Product2 records are hidden in many areas in the user interface. You can change the IsActive flag on a Product2 object as often as necessary. Label is Active . The default value is false .

### IsArchived

**Type:** boolean

**Properties:** Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the product is archived. The default value is false .

### IsCompetitiveProduct

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates the ownership status of a product to distinguish between competitor offerings and the internal product portfolio. This attribute determines the product's eligibility for inclusion in business transactions, such as orders and retail surveys.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this object.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this object.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Required. Default name of this record. Label is Product Name .

### ProductCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Default product code for this record. Your org defines the product code naming pattern.

### ProductShortCode

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The secondary and shortened product identifier that appears in the mobile app. This is used in addition to the standard product code and the global trade item number for quick reference or internal tracking.

### QuantityUnitOfMeasure

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Unit of the product; for example, kilograms, liters, or cases. This field comes with only one value ( Each ) so consider creating your own. The QuantityUnitOfMeasure field on ProductItem inherits this field’s values. Possible values are: Each

### ShortDescription

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The short description of the product that appears in the mobile app.

### StockKeepingUnit

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The SKU for the product. Use in tandem with or instead of the ProductCode field. For example, you can track the manufacturer’s identifying code in the Product Code field and assign the product a SKU when you resell it.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[Product2History](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
