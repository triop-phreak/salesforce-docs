---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a802fef9909a631759ddb438bca813e332d9a556a61cb4bf590a31769d760c07
title: Class ProductSearchHit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductSearchHit.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72af7b5c76e85b82028b54114e02aa3231d70f7772255b889db56bea636a0878
products:
  - B2C Commerce
---

# Class ProductSearchHit

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md)

ProductSearchHit is the result of a executed search query and wraps the actual product found by the search.

The method [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) returns the actual products that is conforming the query and is represented by the search hit.
Depending on the hit typ, [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) returns:
 
- [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
- [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation product
- [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product part of set
- [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product part of a bundle
- [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt; a variation product


The ProductSearchHit type can be retrieved by method [getHitType()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#gethittype) and contains the following types:

- [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)
- [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)
- [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)
- [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)
- [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)


The method [getProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getproduct) returns the presentation product corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.

- [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
- [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation master product
- [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product set
- [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product bundle
- [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation group


Example:

Given a product master P1 called "Sweater" with attributes color and size that has the following variants:

- V1 - color: red, size: small
- V2 - color: red, size: large
- V3 - color: blue, size: small
- V4 - color: blue, size: large
- V5 - color: yellow, size: small
- V6 - color: yellow, size: large


A search for "red sweater" should hit the first two variants, V1 and V2
that are both red. The ProductSearchHit for this result encompass the master and the red variants but not the other
non-relevant variants.

The variants hit by the query can be retrieved by [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts), returning a list that contains the two red sweater variants.

The master product "Sweater" is returned by [getProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getproduct).

Furthermore, to get the first or last of that list of variants hit by the query we can call
[getFirstRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproduct) or [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct). The product with the highest
sort rank is returned first, and the product with the lowest sort rank is
returned last. The product sort rank depends on the sorting conditions
used for the search query.



## Constant Summary

| Constant                                                                                                | Description                                                                                 |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [HIT_TYPE_PRODUCT_BUNDLE](#hit_type_product_bundle): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bundle"            | Constant representing a product search hit type based on the presentation product of a hit. |
| [HIT_TYPE_PRODUCT_MASTER](#hit_type_product_master): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "master"            | Constant representing a product search hit type based on the presentation product of a hit. |
| [HIT_TYPE_PRODUCT_SET](#hit_type_product_set): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "set"                     | Constant representing a product search hit type based on the presentation product of a hit. |
| [HIT_TYPE_SIMPLE](#hit_type_simple): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "product"                           | Constant representing a product search hit type based on the presentation product of a hit. |
| ~~[HIT_TYPE_SLICING_GROUP](#hit_type_slicing_group): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "slicing_group"~~   | Constant representing a product search hit type based on the presentation product of a hit. |
| [HIT_TYPE_VARIATION_GROUP](#hit_type_variation_group): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "variation_group" | Constant representing a product search hit type based on the presentation product of a hit. |

## Property Summary

| Property                                                                                            | Description                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [firstRepresentedProduct](#firstrepresentedproduct): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)` | Returns the product that is actually hit by the search and has the highest  sort rank according to the sorting conditions used for the search query.                                                         |
| [firstRepresentedProductID](#firstrepresentedproductid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the product that is actually hit by the search and has the highest  sort rank according to the sorting conditions used for the search query.                                               |
| [hitType](#hittype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                     | Returns the type of the product wrapped by this search hit.                                                                                                                                                  |
| [lastRepresentedProduct](#lastrepresentedproduct): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)`   | Returns the product that is actually hit by the search and has the lowest  sort rank according to the sorting conditions used for the search query.                                                          |
| [lastRepresentedProductID](#lastrepresentedproductid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`   | Returns the ID of the product that is actually hit by the search and has the lowest  sort rank according to the sorting conditions used for the search query.                                                |
| [maxPrice](#maxprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                     | Returns the maximum price of all products represented by the  product hit.                                                                                                                                   |
| [maxPricePerUnit](#maxpriceperunit): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                       | Returns the maximum price per unit of all products represented by the  product hit.                                                                                                                          |
| [minPrice](#minprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                     | Returns the minimum price of all products represented by the  product hit.                                                                                                                                   |
| [minPricePerUnit](#minpriceperunit): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                       | Returns the minimum price per unit of all products represented by the  product hit.                                                                                                                          |
| [priceRange](#pricerange): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                             | Convenience method to check whether this ProductSearchHit represents  multiple products (see [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)) that have  different prices. |
| [product](#product): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)`                                 | Returns the presentation product of this ProductSearchHit corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.                                                                      |
| [productID](#productid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`                                 | Returns the ID of the presentation product of this ProductSearchHit corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.                                                            |
| [representedProductIDs](#representedproductids): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`              | The method returns the actual ID of the product that is conforming the query and is represented by the search hit.                                                                                           |
| [representedProducts](#representedproducts): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`                  | The method returns the actual product that is conforming the query and is represented by the search hit.                                                                                                     |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                            | Description                                                                                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [getFirstRepresentedProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproduct)()                                         | Returns the product that is actually hit by the search and has the highest  sort rank according to the sorting conditions used for the search query.                                                         |
| [getFirstRepresentedProductID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproductid)()                                     | Returns the ID of the product that is actually hit by the search and has the highest  sort rank according to the sorting conditions used for the search query.                                               |
| [getHitType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#gethittype)()                                                                         | Returns the type of the product wrapped by this search hit.                                                                                                                                                  |
| [getLastRepresentedProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)()                                           | Returns the product that is actually hit by the search and has the lowest  sort rank according to the sorting conditions used for the search query.                                                          |
| [getLastRepresentedProductID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproductid)()                                       | Returns the ID of the product that is actually hit by the search and has the lowest  sort rank according to the sorting conditions used for the search query.                                                |
| [getMaxPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getmaxprice)()                                                                       | Returns the maximum price of all products represented by the  product hit.                                                                                                                                   |
| [getMaxPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getmaxpriceperunit)()                                                         | Returns the maximum price per unit of all products represented by the  product hit.                                                                                                                          |
| [getMinPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getminprice)()                                                                       | Returns the minimum price of all products represented by the  product hit.                                                                                                                                   |
| [getMinPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getminpriceperunit)()                                                         | Returns the minimum price per unit of all products represented by the  product hit.                                                                                                                          |
| [getProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getproduct)()                                                                         | Returns the presentation product of this ProductSearchHit corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.                                                                      |
| [getProductID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getproductid)()                                                                     | Returns the ID of the presentation product of this ProductSearchHit corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.                                                            |
| [getRepresentedProductIDs](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproductids)()                                             | The method returns the actual ID of the product that is conforming the query and is represented by the search hit.                                                                                           |
| [getRepresentedProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)()                                                 | The method returns the actual product that is conforming the query and is represented by the search hit.                                                                                                     |
| [getRepresentedVariationValues](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedvariationvaluesobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | This method is only applicable if this ProductSearchHit represents a  product variation (see [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)).                             |
| [isPriceRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#ispricerange)()                                                                     | Convenience method to check whether this ProductSearchHit represents  multiple products (see [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)) that have  different prices. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### HIT_TYPE_PRODUCT_BUNDLE

- HIT_TYPE_PRODUCT_BUNDLE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "bundle"
  - : Constant representing a product search hit type based on the presentation product of a hit. This hit type is used with product bundles.


---

### HIT_TYPE_PRODUCT_MASTER

- HIT_TYPE_PRODUCT_MASTER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "master"
  - : Constant representing a product search hit type based on the presentation product of a hit. This hit type is used with master products.


---

### HIT_TYPE_PRODUCT_SET

- HIT_TYPE_PRODUCT_SET: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "set"
  - : Constant representing a product search hit type based on the presentation product of a hit. This hit type is used with product sets.


---

### HIT_TYPE_SIMPLE

- HIT_TYPE_SIMPLE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "product"
  - : Constant representing a product search hit type based on the presentation product of a hit. This hit type is used with single, non-complex products, including product variants that
      are assigned to a category and are returned as the presentation product.



---

### HIT_TYPE_SLICING_GROUP

- ~~HIT_TYPE_SLICING_GROUP: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "slicing_group"~~
  - : Constant representing a product search hit type based on the presentation product of a hit. This hit type is used with slicing groups.

    **Deprecated:**
**warning:** Please use [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group) instead.

---

### HIT_TYPE_VARIATION_GROUP

- HIT_TYPE_VARIATION_GROUP: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "variation_group"
  - : Constant representing a product search hit type based on the presentation product of a hit. This hit type is used with variation groups.


---

## Property Details

### firstRepresentedProduct
- firstRepresentedProduct: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)`
  - : Returns the product that is actually hit by the search and has the highest
      sort rank according to the sorting conditions used for the search query.


    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### firstRepresentedProductID
- firstRepresentedProductID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the product that is actually hit by the search and has the highest
      sort rank according to the sorting conditions used for the search query.


    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### hitType
- hitType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the type of the product wrapped by this search hit. The product type returned will be one of the hit types: 
      
      
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)  - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)    - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)        - [HIT_TYPE_SLICING_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_slicing_group)          - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)



---

### lastRepresentedProduct
- lastRepresentedProduct: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)`
  - : Returns the product that is actually hit by the search and has the lowest
      sort rank according to the sorting conditions used for the search query.


    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### lastRepresentedProductID
- lastRepresentedProductID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the product that is actually hit by the search and has the lowest
      sort rank according to the sorting conditions used for the search query.


    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### maxPrice
- maxPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the maximum price of all products represented by the
      product hit. See [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) for details on
      the set of products used for finding the maximum. The method returns
      `N/A` in case no price information can be found.
      
      
      Note: The method uses price information of the search index and therefore
      might return different prices than the ProductPriceModel.



---

### maxPricePerUnit
- maxPricePerUnit: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the maximum price per unit of all products represented by the
      product hit. See [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) for details on
      the set of products used for finding the maximum. The method returns
      `N/A` in case no price information can be found.
      
      
      Note: The method uses price information of the search index and therefore
      might return different prices than the ProductPriceModel.



---

### minPrice
- minPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the minimum price of all products represented by the
      product hit. See [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) for details on
      the set of products used for finding the minimum. The method returns
      `N/A` in case no price information can be found.
      
      
      Note: the method uses price information of the search index and therefore
      might return different prices than the ProductPriceModel.



---

### minPricePerUnit
- minPricePerUnit: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the minimum price per unit of all products represented by the
      product hit. See [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) for details on
      the set of products used for finding the minimum. The method returns
      `N/A` in case no price information can be found.
      
      
      Note: the method uses price information of the search index and therefore
      might return different prices than the ProductPriceModel.



---

### priceRange
- priceRange: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Convenience method to check whether this ProductSearchHit represents
      multiple products (see [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)) that have
      different prices.



---

### product
- product: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)`
  - : Returns the presentation product of this ProductSearchHit corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.
      
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
      - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation master product
      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product set
      - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product bundle
      - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation group
      
      
      To retrieve the product(s) actually hit by the search use [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts).


    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)


---

### productID
- productID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the presentation product of this ProductSearchHit corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.
      
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
      - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation master product
      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product set
      - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product bundle
      - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation group
      
      
      To retrieve the ID of the product actually hit by the search use [getFirstRepresentedProductID()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproductid) or [getLastRepresentedProductID()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproductid).


    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)


---

### representedProductIDs
- representedProductIDs: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : The method returns the actual ID of the product that is conforming the query and is represented by the search hit.
      Depending on the hit typ, it returns the ID of:
       
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
      - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation product
      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product part of set
      - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product part of a bundle
      - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation product
      
      
      If the method returns multiple products, the product with the highest
      sort rank is returned first, and the product with the lowest sort rank is
      returned last. The product sort rank depends on the sorting conditions
      used for the search query.


    **See Also:**
    - [getFirstRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproduct)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### representedProducts
- representedProducts: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) `(read-only)`
  - : The method returns the actual product that is conforming the query and is represented by the search hit.
      Depending on the hit typ, [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) returns:
       
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
      - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation product
      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product part of set
      - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product part of a bundle
      - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation product
      
      
      If the method returns multiple products, the product with the highest
      sort rank is returned first, and the product with the lowest sort rank is
      returned last. The product sort rank depends on the sorting conditions
      used for the search query.


    **See Also:**
    - [getFirstRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproduct)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

## Method Details

### getFirstRepresentedProduct()
- getFirstRepresentedProduct(): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
  - : Returns the product that is actually hit by the search and has the highest
      sort rank according to the sorting conditions used for the search query.


    **Returns:**
    - the first product that is actually hit by the search

    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### getFirstRepresentedProductID()
- getFirstRepresentedProductID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the product that is actually hit by the search and has the highest
      sort rank according to the sorting conditions used for the search query.


    **Returns:**
    - the ID of the first product that is actually hit by the search

    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### getHitType()
- getHitType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the type of the product wrapped by this search hit. The product type returned will be one of the hit types: 
      
      
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)  - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)    - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)        - [HIT_TYPE_SLICING_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_slicing_group)          - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)


    **Returns:**
    - search hit type


---

### getLastRepresentedProduct()
- getLastRepresentedProduct(): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
  - : Returns the product that is actually hit by the search and has the lowest
      sort rank according to the sorting conditions used for the search query.


    **Returns:**
    - the last product that is actually hit by the search

    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### getLastRepresentedProductID()
- getLastRepresentedProductID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the product that is actually hit by the search and has the lowest
      sort rank according to the sorting conditions used for the search query.


    **Returns:**
    - the ID of the last product that is actually hit by the search

    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### getMaxPrice()
- getMaxPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the maximum price of all products represented by the
      product hit. See [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) for details on
      the set of products used for finding the maximum. The method returns
      `N/A` in case no price information can be found.
      
      
      Note: The method uses price information of the search index and therefore
      might return different prices than the ProductPriceModel.


    **Returns:**
    - the maximum price of all products represented by the product hit.


---

### getMaxPricePerUnit()
- getMaxPricePerUnit(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the maximum price per unit of all products represented by the
      product hit. See [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) for details on
      the set of products used for finding the maximum. The method returns
      `N/A` in case no price information can be found.
      
      
      Note: The method uses price information of the search index and therefore
      might return different prices than the ProductPriceModel.


    **Returns:**
    - the maximum price per unit of all products represented by the product hit.


---

### getMinPrice()
- getMinPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the minimum price of all products represented by the
      product hit. See [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) for details on
      the set of products used for finding the minimum. The method returns
      `N/A` in case no price information can be found.
      
      
      Note: the method uses price information of the search index and therefore
      might return different prices than the ProductPriceModel.


    **Returns:**
    - the minimum price of all products represented by the product hit.


---

### getMinPricePerUnit()
- getMinPricePerUnit(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the minimum price per unit of all products represented by the
      product hit. See [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) for details on
      the set of products used for finding the minimum. The method returns
      `N/A` in case no price information can be found.
      
      
      Note: the method uses price information of the search index and therefore
      might return different prices than the ProductPriceModel.


    **Returns:**
    - the minimum price per unit of all products represented by the product hit.


---

### getProduct()
- getProduct(): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
  - : Returns the presentation product of this ProductSearchHit corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.
      
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
      - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation master product
      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product set
      - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product bundle
      - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation group
      
      
      To retrieve the product(s) actually hit by the search use [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts).


    **Returns:**
    - the presentation product of this ProductSearchHit, which is possibly a
              representative of other related products actually hit by the
              search.


    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)


---

### getProductID()
- getProductID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the presentation product of this ProductSearchHit corresponding to the [ProductSearchHit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md) type.
      
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
      - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation master product
      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product set
      - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product bundle
      - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation group
      
      
      To retrieve the ID of the product actually hit by the search use [getFirstRepresentedProductID()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproductid) or [getLastRepresentedProductID()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproductid).


    **Returns:**
    - the ID of the presentation product of this ProductSearchHit, that possibly represents
              a set of related products actually hit by the search.


    **See Also:**
    - [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)


---

### getRepresentedProductIDs()
- getRepresentedProductIDs(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : The method returns the actual ID of the product that is conforming the query and is represented by the search hit.
      Depending on the hit typ, it returns the ID of:
       
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
      - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation product
      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product part of set
      - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product part of a bundle
      - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation product
      
      
      If the method returns multiple products, the product with the highest
      sort rank is returned first, and the product with the lowest sort rank is
      returned last. The product sort rank depends on the sorting conditions
      used for the search query.


    **Returns:**
    - a sorted list of products represented by the wrapped product.

    **See Also:**
    - [getFirstRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproduct)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### getRepresentedProducts()
- getRepresentedProducts(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : The method returns the actual product that is conforming the query and is represented by the search hit.
      Depending on the hit typ, [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts) returns:
       
      - [HIT_TYPE_SIMPLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_simple)-&gt; a simple product 
      - [HIT_TYPE_PRODUCT_MASTER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_master)-&gt; a variation product
      - [HIT_TYPE_PRODUCT_SET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_set)-&gt; a product part of set
      - [HIT_TYPE_PRODUCT_BUNDLE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_product_bundle)-&gt; a product part of a bundle
      - [HIT_TYPE_VARIATION_GROUP](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#hit_type_variation_group)-&gt;a variation product
      
      
      If the method returns multiple products, the product with the highest
      sort rank is returned first, and the product with the lowest sort rank is
      returned last. The product sort rank depends on the sorting conditions
      used for the search query.


    **Returns:**
    - a sorted list of products represented by the wrapped product.

    **See Also:**
    - [getFirstRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getfirstrepresentedproduct)
    - [getLastRepresentedProduct()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getlastrepresentedproduct)


---

### getRepresentedVariationValues(Object)
- getRepresentedVariationValues(va: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : This method is only applicable if this ProductSearchHit represents a
      product variation (see [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)). It returns the
      distinct value set for the specified variation attribute for all variants
      represented by this ProductSearchHit. The values are returned in the same
      order as they are defined for the variation.
      
      
      This method will accept a ProductVariationAttribute parameter or a String
      which is the ID of a variation attribute. If any other object type is
      passed, or null is passed, an exception will be thrown. If this
      ProductSearchHit does not represent a product variation, or the passed
      variation attribute is not associated with this product, the method
      returns an empty list.


    **Parameters:**
    - va - the product variation attribute, specified as either a             ProductVariationAttribute or a String which is the ID of a             variation attribute associated with this product.

    **Returns:**
    - a list containing all distinct ProductVariationAttributeValues.


---

### isPriceRange()
- isPriceRange(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Convenience method to check whether this ProductSearchHit represents
      multiple products (see [getRepresentedProducts()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductSearchHit.md#getrepresentedproducts)) that have
      different prices.


    **Returns:**
    - `true` if the represented products form a price range
              `false` otherwise.



---


