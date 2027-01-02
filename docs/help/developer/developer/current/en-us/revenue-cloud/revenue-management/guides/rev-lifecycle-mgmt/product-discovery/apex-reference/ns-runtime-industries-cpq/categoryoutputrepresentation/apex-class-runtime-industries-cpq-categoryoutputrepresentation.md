---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f174790413c790bf475e34818d6b23dc74f06f64d7d53581aec77d1020893c0
title: CategoryOutputRepresentation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/apex-reference/ns-runtime-industries-cpq/categoryoutputrepresentation/apex-class-runtime-industries-cpq-categoryoutputrepresentation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-runtime-industries-cpq-categoryoutputrepresentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1db19a35270ea39128ca64503d040bd29117deff2c46d364d5b04b44af8040a6
products:
  - Revenue Cloud
---

# CategoryOutputRepresentation Class

Contains properties to store details of a category.

## Namespace

[runtime_industries_cpq](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-runtime-industries-cpq.md)

-   **[CategoryOutputRepresentation Properties](#categoryoutputrepresentation-properties)**  


    Learn more about the properties available with the CategoryOutputRepresentation class.


## CategoryOutputRepresentation Properties

Learn more about the properties available with the CategoryOutputRepresentation class.

The `CategoryOutputRepresentation` class includes these properties.

-   **[catalogId](#catalogid)**  


    Get the ID of the catalog that the category is associated with.

-   **[description](#description)**  


    Get the description of a catalog.

-   **[hasSubCategories](#hassubcategories)**  


    Indicates whether the subcategories are available (true) or not (false).

-   **[id](#id)**  


    Get the ID of the category.

-   **[isNavigational](#isnavigational)**  


    Indicates whether the category node is navigational (true) or not (false).

-   **[name](#name)**  


    Get the name of the category. If data translation is set up and specified in the org, the translated name is available.

-   **[parentCategoryId](#parentcategoryid)**  


    Get the ID of the parent category.

-   **[qualificationContext](#qualificationcontext)**  


    Get the context details of a user, which are used for qualification rules.

-   **[sortOrder](#sortorder)**  


    Get the display order of the product category relative to the siblings with the same parent category.

-   **[childCategories](#childcategories)**  


    Get the list of childcategorie.


### `catalogId`

Get the ID of the catalog that the category is associated with.

#### Signature

`public String catalogId {get; set;}`



#### Property Value

Type: String

### `description`

Get the description of a catalog.

#### Signature

`public String description {get; set;}`



#### Property Value

Type: String

### `hasSubCategories`

Indicates whether the subcategories are available (true) or not (false).

#### Signature

`public Boolean hasSubCategories {get; set;}`



#### Property Value

Type: Boolean

### `id`

Get the ID of the category.

#### Signature

`public String id {get; set;}`



#### Property Value

Type: String

### `isNavigational`

Indicates whether the category node is navigational (true) or not (false).

#### Signature

`public Boolean isNavigational {get; set;}`



#### Property Value

Type: Boolean

### `name`

Get the name of the category. If data translation is set up and specified in the org, the translated name is available.

#### Signature

`public String name {get; set;}`



#### Property Value

Type: String

### `parentCategoryId`

Get the ID of the parent category.

#### Signature

`public String parentCategoryId {get; set;}`



#### Property Value

Type: String

### `qualificationContext`

Get the context details of a user, which are used for qualification rules.

#### Signature

`public runtime_industries_cpq.QualificationContextOutputRepresentation qualificationContext {get; set;}`



#### Property Value

Type: [runtime_industries_cpq.QualificationContextOutputRepresentation](https://developer.salesforce.com/docs/revenue/revenue-management/qualificationcontextoutputrepresentation/apex-class-runtime-industries-cpq-qualificationcontextoutputrepresentation.md#qualificationcontextoutputrepresentation-class)

### `sortOrder`

Get the display order of the product category relative to the siblings with the same parent category.

#### Signature

`public Integer sortOrder {get; set;}`



#### Property Value

Type: Integer

### `childCategories`

Get the list of childcategorie.

#### Signature

`public List<runtime_industries_cpq.CategoryOutputRepresentation> childCategories {get; set;}`



#### Property Value

Type: List\<[runtime_industries_cpq.CategoryOutputRepresentation](#categoryoutputrepresentation-class)>

