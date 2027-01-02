---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87371c00b1c60d4031bd5424af19742cde0731b4baaacc748731f110f0dd95e2
title: Class ProductPriceModel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductPriceModel.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63ce1bc06907af84116323061a29d0560d80385fea7cda968c13615575a11d49
products:
  - B2C Commerce
---

# Class ProductPriceModel

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.catalog.ProductPriceModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md)

ProductPriceModel provides methods to access all the
[PriceBook](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.PriceBook.md) information of a product. A ProductPriceModel
instance is retrieved by calling [Product.getPriceModel()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpricemodel)
or [Product.getPriceModel(ProductOptionModel)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpricemodelproductoptionmodel) for a
specific product. The latter method will return a model which also includes
the additional option prices of an option product.


When the current price of a product is accessed in the storefront via its
price model, a price lookup is performed. The high-level steps of this price
lookup are:


- Get all price books applicable in the context of the current site, time,  session, customer, source code.
- Identify all prices in the applicable price books and for a requested  quantity.
- Calculate the best-price of all identified prices. The best-price is the  lowest price.


In more detail:



**Identify applicable price books**


- If any price books are explicitly registered in the session (see pipelet  SetApplicablePriceBooks), use these price books and their direct parents for  price lookup. Ignore all inactive price books, price books not valid at the  current time, and price books with a currency other than the session currency.


**Otherwise:**


- If a valid source code is registered with the current session, get all  price books assigned to the source code and their parent price books. Ignore  all inactive price books, price books not valid at the current time, and  price books with a currency other than the session currency.
- Get all price books assigned to site and their parent price books. Ignore  all inactive price books, price books not valid at the current time, and  price books with a currency other than the session currency.


**Identify all prices:**


- Get all price definitions for the product from all applicable price  books. Ignore price definitions not valid at the current time.
- Convert any percentage price definition into a monetary amount. As the  base price for this calculation, the minimum product price for the minimum  order quantity of the product, including product options, is used.
- Compare all prices and identify the lowest (= best) price.
- Calculate best price for each defined price cut in the price table and  return price table.


**Variation Price Fallback:**


- If no applicable pricebooks for a variant is found, the price lookup gets  the price books from the variant's master product
- A price books is also not applicable of the price definition for the  variant in the price book is not valid at the current time.





Typically, in order to do a standard price lookup, it is only necessary to
call `Product.getPriceModel().getPrice()`. However, Commerce Cloud
Digital also supports tiered prices, meaning that higher quantities receive
a lower price. In this case, the merchant typically wants to display a table
of price points on product detail pages. Therefore, the ProductPriceModel
provides the method [getPriceTable()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricetable) to retrieve a table of these prices.




If a merchant wants to know not only what the price of a given product is,
but what price book the price was derived from, this class provides the
method [getPriceInfo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceinfo). This class also provides methods to lookup
product prices in specific price books by name and quantity. See
[getPriceBookPrice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring).



## Property Summary

| Property                                                                                      | Description                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [basePriceQuantity](#basepricequantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`       | Returns the quantity for which the base price is defined.                                                                                                                       |
| [maxPrice](#maxprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                               | Calculates and returns the maximum price-book price of all variants (for  master products) or set-products (for product sets) for base quantity  1.00.                          |
| [maxPricePerUnit](#maxpriceperunit): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                 | Calculates and returns the maximum price-book price per unit of all variants (for  master products) or set-products (for product sets) for base quantity  1.00.                 |
| [minPrice](#minprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                               | Calculates and returns the minimum price-book price of all variants (for  master products) or set-products (for product sets) for base quantity  1.00.                          |
| [minPricePerUnit](#minpriceperunit): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                 | Calculates and returns the minimum price-book price per unit of all variants (for  master products) or set-products (for product sets) for base quantity  1.00.                 |
| [price](#price): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                                     | Returns the active price of a product, calculated based on base price quantity  1.00.                                                                                           |
| [priceInfo](#priceinfo): [ProductPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceInfo.md) `(read-only)`     | Returns the active price info of a product, calculated based on base price  quantity 1.00.                                                                                      |
| [priceInfos](#priceinfos): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`                  | Returns all the eligible `</>ProductPriceInfo`&lt;/&gt;(s), calculated based  on base price quantity 1.00.                                                                      |
| [pricePerUnit](#priceperunit): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`                       | Returns the sales price per unit of a product, calculated based on base price  quantity 1.00.                                                                                   |
| [priceRange](#pricerange): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`                       | Returns true if this product is a master product (or product set) and the  collection of online variants (or set products respectively) contains  products of different prices. |
| [priceTable](#pricetable): [ProductPriceTable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceTable.md) `(read-only)` | Returns the product price table object.                                                                                                                                         |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                                              | Description                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [getBasePriceQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getbasepricequantity)()                                                                                      | Returns the quantity for which the base price is defined.                                                                                                                                                                             |
| [getMaxPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getmaxprice)()                                                                                                        | Calculates and returns the maximum price-book price of all variants (for  master products) or set-products (for product sets) for base quantity  1.00.                                                                                |
| [getMaxPriceBookPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getmaxpricebookpricestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                    | Calculates and returns the maximum price in a given price book of all  variants (for master products) or set-products (for product sets) for  base quantity 1.00.                                                                     |
| [getMaxPriceBookPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getmaxpricebookpriceperunitstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                      | Calculates and returns the maximum price per unit in a given price book of all  variants (for master products) or set-products (for product sets) for  base quantity 1.00.                                                            |
| [getMaxPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getmaxpriceperunit)()                                                                                          | Calculates and returns the maximum price-book price per unit of all variants (for  master products) or set-products (for product sets) for base quantity  1.00.                                                                       |
| [getMinPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getminprice)()                                                                                                        | Calculates and returns the minimum price-book price of all variants (for  master products) or set-products (for product sets) for base quantity  1.00.                                                                                |
| [getMinPriceBookPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getminpricebookpricestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                    | Calculates and returns the minimum price in a given price book of all  variants (for master products) or set-products (for product sets) for  base quantity 1.00.                                                                     |
| [getMinPriceBookPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getminpricebookpriceperunitstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                      | Calculates and returns the minimum price per unit in a given price book of all  variants (for master products) or set-products (for product sets) for  base quantity 1.00.                                                            |
| [getMinPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getminpriceperunit)()                                                                                          | Calculates and returns the minimum price-book price per unit of all variants (for  master products) or set-products (for product sets) for base quantity  1.00.                                                                       |
| [getPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getprice)()                                                                                                              | Returns the active price of a product, calculated based on base price quantity  1.00.                                                                                                                                                 |
| [getPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricequantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md))                                                                      | Returns the active price of a product, calculated based on the passed order  quantity.                                                                                                                                                |
| [getPriceBookPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                          | Returns the active price of the product in the specified price book for  quantity 1.00.                                                                                                                                               |
| [getPriceBookPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring-quantity)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md))               | Returns the active price of the product in the specified price book for  the specified quantity.                                                                                                                                      |
| [getPriceBookPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpriceinfostring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                  | This method acts similarly to [getPriceBookPrice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring) but  returns a ProductPriceInfo object wrapping the actual price with  additional information.                     |
| [getPriceBookPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpriceinfostring-quantity)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md))       | This method acts similarly to  [getPriceBookPrice(String, Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring-quantity) but returns a  ProductPriceInfo object wrapping the actual price with additional  information. |
| [getPriceBookPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpriceperunitstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                            | Returns the active price per unit of the product in the specified price book for  quantity 1.00.                                                                                                                                      |
| [getPriceBookPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpriceperunitstring-quantity)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)) | Returns the active price per unit of the product in the specified price book for  the specified quantity.                                                                                                                             |
| [getPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceinfo)()                                                                                                      | Returns the active price info of a product, calculated based on base price  quantity 1.00.                                                                                                                                            |
| [getPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceinfoquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md))                                                              | Returns the active price info of a product, calculated based on the passed order  quantity.                                                                                                                                           |
| [getPriceInfos](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceinfos)()                                                                                                    | Returns all the eligible `</>ProductPriceInfo`&lt;/&gt;(s), calculated based  on base price quantity 1.00.                                                                                                                            |
| [getPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceperunit)()                                                                                                | Returns the sales price per unit of a product, calculated based on base price  quantity 1.00.                                                                                                                                         |
| [getPricePerUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceperunitquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md))                                                        | Returns the sales price per unit of a product, calculated based on the passed  order quantity.                                                                                                                                        |
| ~~[getPricePercentage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricepercentagemoney-money)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md))~~                     | Calculates and returns the percentage off amount of the passed  comparePrice to the passed basePrice.                                                                                                                                 |
| [getPriceTable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricetable)()                                                                                                    | Returns the product price table object.                                                                                                                                                                                               |
| [isPriceRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#ispricerange)()                                                                                                      | Returns true if this product is a master product (or product set) and the  collection of online variants (or set products respectively) contains  products of different prices.                                                       |
| [isPriceRange](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#ispricerangestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                    | Returns true if this product is a master product (or product set) and the  collection of online variants (or set products respectively) contains  products of different prices in the specified price book.                           |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### basePriceQuantity
- basePriceQuantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`
  - : Returns the quantity for which the base price is defined. This
      is typically 1.0.



---

### maxPrice
- maxPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Calculates and returns the maximum price-book price of all variants (for
      master products) or set-products (for product sets) for base quantity
      1.00. This value can be used to display a range of prices in storefront.
      If the product represented by this model is not a master product or
      product set, then this method behaves the same as [getPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getprice).
      Only online products are considered. If the "orderable products only"
      search preference is enabled for the current site, then only orderable
      products are considered. For master products, only variants with all
      variation attributes configured are considered.
      
      
      **Warning:**  If the product represented by this model is a master
      product with numerous variants, this method can be very expensive and
      should be avoided.



---

### maxPricePerUnit
- maxPricePerUnit: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Calculates and returns the maximum price-book price per unit of all variants (for
      master products) or set-products (for product sets) for base quantity
      1.00. This value can be used to display a range of prices in storefront.
      If the product represented by this model is not a master product or
      product set, then this method behaves the same as [getPricePerUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceperunit).
      Only online products are considered. If the "orderable products only"
      search preference is enabled for the current site, then only orderable
      products are considered. For master products, only variants with all
      variation attributes configured are considered.
      
      e.g.
      suppose one master product mp (price = $6, unitQuantity = 2), it has 2 variants:
      v1(price = $5, unitQuantity = 5), v2(price = $10, unitQuantity = 20).
      The max price per unit of mp will be max($6/2, $5/5, $10/20) = $3



---

### minPrice
- minPrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Calculates and returns the minimum price-book price of all variants (for
      master products) or set-products (for product sets) for base quantity
      1.00. This value can be used to display a range of prices in storefront.
      If the product represented by this model is not a master product or
      product set, then this method behaves the same as [getPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getprice).
      Only online products are considered. If the "orderable products only"
      search preference is enabled for the current site, then only orderable
      products are considered. For master products, only variants with all
      variation attributes configured are considered.
      
      
      **Warning:**  If the product represented by this model is a master
      product with numerous variants, this method can be very expensive and
      should be avoided.



---

### minPricePerUnit
- minPricePerUnit: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Calculates and returns the minimum price-book price per unit of all variants (for
      master products) or set-products (for product sets) for base quantity
      1.00. This value can be used to display a range of prices in storefront.
      If the product represented by this model is not a master product or
      product set, then this method behaves the same as [getPricePerUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceperunit).
      Only online products are considered. If the "orderable products only"
      search preference is enabled for the current site, then only orderable
      products are considered. For master products, only variants with all
      variation attributes configured are considered.
      
      e.g.
      suppose one master product mp (price = $6, unitQuantity = 2), it has 2 variants:
      v1(price = $5, unitQuantity = 5), v2(price = $10, unitQuantity = 20).
      The min price per unit of mp will be min($6/2, $5/5, $10/20) = $0.5



---

### price
- price: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the active price of a product, calculated based on base price quantity
      1.00. The price is returned for the currency of the current session.
      
      
      The price lookup is based on the configuration of price books. It depends
      on various settings, such as which price books are active, or explicitly
      set as applicable in the current session.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      If no price could be found, MONEY.NOT\_AVAILABLE is returned.



---

### priceInfo
- priceInfo: [ProductPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceInfo.md) `(read-only)`
  - : Returns the active price info of a product, calculated based on base price
      quantity 1.00. The price is returned for the currency of the current
      session.
      
      
      This method is similar to `getPrice()` but instead of just
      returning the price value, it returns a `ProductPriceInfo`
      which contains additional information such as the PriceBook which defined
      the price and the percentage discount this price point represents.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      If no price info could be found, null is returned.


    **See Also:**
    - [getPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getprice)
    - [getPriceInfo(Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceinfoquantity)


---

### priceInfos
- priceInfos: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all the eligible `</>ProductPriceInfo`&lt;/&gt;(s), calculated based
      on base price quantity 1.00. This will return an empty list if getPriceInfo() would return null, and if there is
      only one price info in the collection it will be the same price info as getPriceInfo(). Two or more price infos
      indicate that there are that many price books that meet the criteria for returning the price shown in the
      storefront.


    **See Also:**
    - [getPriceInfo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceinfo)


---

### pricePerUnit
- pricePerUnit: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) `(read-only)`
  - : Returns the sales price per unit of a product, calculated based on base price
      quantity 1.00.
      
      
      The product sales price per unit is returned for the current session currency.
      Hence, the using this method is only useful in storefront processes.
      
      
      The price lookup is based on the configuration of price books. It depends
      on various settings, such as which price books are active, or explicitly
      set as applicable in the current session.
      
      
      If no price could be found, MONEY.N\_A is returned.



---

### priceRange
- priceRange: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if this product is a master product (or product set) and the
      collection of online variants (or set products respectively) contains
      products of different prices.
      
      
      **Warning:**  If the product represented by this model is a master
      product with numerous variants, this method can be very expensive and
      should be avoided.



---

### priceTable
- priceTable: [ProductPriceTable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceTable.md) `(read-only)`
  - : Returns the product price table object. The price table represents a map
      between order quantities and prices, and also provides % off information
      to be shown to storefront customers. The price is returned for the
      currency of the current session.
      
      
      Usually, the product price table is printed on product detail pages in
      the storefront.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      All other methods of this class are based on the information in the
      product price table.



---

## Method Details

### getBasePriceQuantity()
- getBasePriceQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the quantity for which the base price is defined. This
      is typically 1.0.


    **Returns:**
    - the quantity for which the base price is defined.


---

### getMaxPrice()
- getMaxPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Calculates and returns the maximum price-book price of all variants (for
      master products) or set-products (for product sets) for base quantity
      1.00. This value can be used to display a range of prices in storefront.
      If the product represented by this model is not a master product or
      product set, then this method behaves the same as [getPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getprice).
      Only online products are considered. If the "orderable products only"
      search preference is enabled for the current site, then only orderable
      products are considered. For master products, only variants with all
      variation attributes configured are considered.
      
      
      **Warning:**  If the product represented by this model is a master
      product with numerous variants, this method can be very expensive and
      should be avoided.


    **Returns:**
    - Maximum price of all online variants or set-products.


---

### getMaxPriceBookPrice(String)
- getMaxPriceBookPrice(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Calculates and returns the maximum price in a given price book of all
      variants (for master products) or set-products (for product sets) for
      base quantity 1.00. This value can be used to display a range of prices
      in storefront.
      
      This method follows the same rules as
      [getPriceBookPrice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring) in determining the price book
      price for each variant or set-product. If the product represented by this
      model is not a master product or product set, then this method behaves
      the same as [getPriceBookPrice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring).


    **Parameters:**
    - priceBookID - ID of price book the price is requested for, must not             be null.

    **Returns:**
    - The maximum price across all subproducts in the specified price
              book.



---

### getMaxPriceBookPricePerUnit(String)
- getMaxPriceBookPricePerUnit(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Calculates and returns the maximum price per unit in a given price book of all
      variants (for master products) or set-products (for product sets) for
      base quantity 1.00. This value can be used to display a range of price per units
      in storefront.
      
      This method follows the same rules as
      [getPriceBookPricePerUnit(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpriceperunitstring) in determining the price book
      price for each variant or set-product. If the product represented by this
      model is not a master product or product set, then this method behaves
      the same as [getPriceBookPricePerUnit(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpriceperunitstring).


    **Parameters:**
    - priceBookID - ID of price book the price is requested for, must not             be null.

    **Returns:**
    - The maximum price per unit across all sub-products in the specified price
              book.



---

### getMaxPricePerUnit()
- getMaxPricePerUnit(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Calculates and returns the maximum price-book price per unit of all variants (for
      master products) or set-products (for product sets) for base quantity
      1.00. This value can be used to display a range of prices in storefront.
      If the product represented by this model is not a master product or
      product set, then this method behaves the same as [getPricePerUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceperunit).
      Only online products are considered. If the "orderable products only"
      search preference is enabled for the current site, then only orderable
      products are considered. For master products, only variants with all
      variation attributes configured are considered.
      
      e.g.
      suppose one master product mp (price = $6, unitQuantity = 2), it has 2 variants:
      v1(price = $5, unitQuantity = 5), v2(price = $10, unitQuantity = 20).
      The max price per unit of mp will be max($6/2, $5/5, $10/20) = $3


    **Returns:**
    - Maximum price per unit of all online variants or set-products.


---

### getMinPrice()
- getMinPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Calculates and returns the minimum price-book price of all variants (for
      master products) or set-products (for product sets) for base quantity
      1.00. This value can be used to display a range of prices in storefront.
      If the product represented by this model is not a master product or
      product set, then this method behaves the same as [getPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getprice).
      Only online products are considered. If the "orderable products only"
      search preference is enabled for the current site, then only orderable
      products are considered. For master products, only variants with all
      variation attributes configured are considered.
      
      
      **Warning:**  If the product represented by this model is a master
      product with numerous variants, this method can be very expensive and
      should be avoided.


    **Returns:**
    - Minimum price of all online variants or set-products.


---

### getMinPriceBookPrice(String)
- getMinPriceBookPrice(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Calculates and returns the minimum price in a given price book of all
      variants (for master products) or set-products (for product sets) for
      base quantity 1.00. This value can be used to display a range of prices
      in storefront.
      
      This method follows the same rules as
      [getPriceBookPrice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring) in determining the price book
      price for each variant or set-product. If the product represented by this
      model is not a master product or product set, then this method behaves
      the same as [getPriceBookPrice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring).


    **Parameters:**
    - priceBookID - ID of price book the price is requested for, must not             be null.

    **Returns:**
    - The minimum price across all subproducts in the specified price
              book.



---

### getMinPriceBookPricePerUnit(String)
- getMinPriceBookPricePerUnit(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Calculates and returns the minimum price per unit in a given price book of all
      variants (for master products) or set-products (for product sets) for
      base quantity 1.00. This value can be used to display a range of price per units
      in storefront.
      
      This method follows the same rules as
      [getPriceBookPricePerUnit(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpriceperunitstring) in determining the price book
      price for each variant or set-product. If the product represented by this
      model is not a master product or product set, then this method behaves
      the same as [getPriceBookPricePerUnit(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpriceperunitstring).


    **Parameters:**
    - priceBookID - ID of price book the price is requested for, must not             be null.

    **Returns:**
    - The minimum price per unit across all sub-products in the specified price
              book.



---

### getMinPricePerUnit()
- getMinPricePerUnit(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Calculates and returns the minimum price-book price per unit of all variants (for
      master products) or set-products (for product sets) for base quantity
      1.00. This value can be used to display a range of prices in storefront.
      If the product represented by this model is not a master product or
      product set, then this method behaves the same as [getPricePerUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceperunit).
      Only online products are considered. If the "orderable products only"
      search preference is enabled for the current site, then only orderable
      products are considered. For master products, only variants with all
      variation attributes configured are considered.
      
      e.g.
      suppose one master product mp (price = $6, unitQuantity = 2), it has 2 variants:
      v1(price = $5, unitQuantity = 5), v2(price = $10, unitQuantity = 20).
      The min price per unit of mp will be min($6/2, $5/5, $10/20) = $0.5


    **Returns:**
    - Minimum price of all online variants or set-products.


---

### getPrice()
- getPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the active price of a product, calculated based on base price quantity
      1.00. The price is returned for the currency of the current session.
      
      
      The price lookup is based on the configuration of price books. It depends
      on various settings, such as which price books are active, or explicitly
      set as applicable in the current session.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      If no price could be found, MONEY.NOT\_AVAILABLE is returned.


    **Returns:**
    - the product price.


---

### getPrice(Quantity)
- getPrice(quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the active price of a product, calculated based on the passed order
      quantity. The price is returned for the currency of the current session.
      
      
      The price lookup is based on the configuration of price books. It depends
      on various settings, such as which price books are active, or explicitly
      set as applicable in the current session.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      If passed order quantity &lt; 1 (and greater than zero), price for quantity
      1 is returned.
      
      
      If no price could be found, MONEY.NOT\_AVAILABLE is returned.


    **Parameters:**
    - quantity - Quantity price is requested for

    **Returns:**
    - the product price.


---

### getPriceBookPrice(String)
- getPriceBookPrice(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the active price of the product in the specified price book for
      quantity 1.00.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      Money.NOT\_AVAILABLE will be returned in any of the following cases:
      
      
      - priceBookID is null or does not identify a valid price book.
      - The price book has no price for the product.
      - None of the prices for the product in the price book is currently  active.
      - The currently active price entry is a percentage.


    **Parameters:**
    - priceBookID - ID of price book the price is requested for.

    **Returns:**
    - the price of the product in the specified price book.


---

### getPriceBookPrice(String, Quantity)
- getPriceBookPrice(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the active price of the product in the specified price book for
      the specified quantity.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      Money.NOT\_AVAILABLE will be returned in any of the following cases:
      
      
      - priceBookID is null or does not identify a valid price book.
      - quantity is null.
      - The price book has no price for the product.
      - None of the prices for the product in the price book is currently  active.
      - The currently active price entry is a percentage.


    **Parameters:**
    - priceBookID - ID of price book the price is requested for.
    - quantity - the specified quantity to find the price for.

    **Returns:**
    - the price of the product in the specified price book.


---

### getPriceBookPriceInfo(String)
- getPriceBookPriceInfo(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [ProductPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceInfo.md)
  - : This method acts similarly to [getPriceBookPrice(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring) but
      returns a ProductPriceInfo object wrapping the actual price with
      additional information.


    **Parameters:**
    - priceBookID - ID of price book the price is requested for, must not             be null.

    **Returns:**
    - the product price info, or null if not found.


---

### getPriceBookPriceInfo(String, Quantity)
- getPriceBookPriceInfo(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [ProductPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceInfo.md)
  - : This method acts similarly to
      [getPriceBookPrice(String, Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricebookpricestring-quantity) but returns a
      ProductPriceInfo object wrapping the actual price with additional
      information.


    **Parameters:**
    - priceBookID - ID of price book the price is requested for, must not             be null.
    - quantity - Quantity price is requested for.

    **Returns:**
    - the product price info, or null if not found.


---

### getPriceBookPricePerUnit(String)
- getPriceBookPricePerUnit(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the active price per unit of the product in the specified price book for
      quantity 1.00.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      Money.NOT\_AVAILABLE will be returned in any of the following cases:
      
      
      - The priceBookID does not identify a valid price book.
      - The price book has no price for the product.
      - None of the prices for the product in the price book is currently  active.
      - The currently active price entry is a percentage.


    **Parameters:**
    - priceBookID - ID of price book the price is requested for, must not be null.

    **Returns:**
    - the price per unit of the product in the specified price book.


---

### getPriceBookPricePerUnit(String, Quantity)
- getPriceBookPricePerUnit(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the active price per unit of the product in the specified price book for
      the specified quantity.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      Money.NOT\_AVAILABLE will be returned in any of the following cases:
      
      
      - The priceBookID does not identify a valid price book.
      - The price book has no price for the product.
      - None of the prices for the product in the price book is currently  active.
      - The currently active price entry is a percentage.


    **Parameters:**
    - priceBookID - ID of price book the price is requested for, must not be null.
    - quantity - the specified quantity to find the price for, must not be null.

    **Returns:**
    - the price per unit of the product in the specified price book for the specific quantity.


---

### getPriceInfo()
- getPriceInfo(): [ProductPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceInfo.md)
  - : Returns the active price info of a product, calculated based on base price
      quantity 1.00. The price is returned for the currency of the current
      session.
      
      
      This method is similar to `getPrice()` but instead of just
      returning the price value, it returns a `ProductPriceInfo`
      which contains additional information such as the PriceBook which defined
      the price and the percentage discount this price point represents.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      If no price info could be found, null is returned.


    **Returns:**
    - the product price info, or null if not found.

    **See Also:**
    - [getPrice()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getprice)
    - [getPriceInfo(Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceinfoquantity)


---

### getPriceInfo(Quantity)
- getPriceInfo(quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [ProductPriceInfo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceInfo.md)
  - : Returns the active price info of a product, calculated based on the passed order
      quantity. The price is returned for the currency of the current session.
      
      
      This method is similar to `getPrice(Quantity)` but instead of
      just returning the price value, it returns a
      `ProductPriceInfo` which contains additional information such
      as the PriceBook which defined the price and the percentage discount this
      price point represents.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      If no price info could be found, null is returned.


    **Parameters:**
    - quantity - the quantity to use.

    **Returns:**
    - the product price info, or null if not found.

    **See Also:**
    - [getPrice(Quantity)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpricequantity)


---

### getPriceInfos()
- getPriceInfos(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all the eligible `</>ProductPriceInfo`&lt;/&gt;(s), calculated based
      on base price quantity 1.00. This will return an empty list if getPriceInfo() would return null, and if there is
      only one price info in the collection it will be the same price info as getPriceInfo(). Two or more price infos
      indicate that there are that many price books that meet the criteria for returning the price shown in the
      storefront.


    **Returns:**
    - any product price info that could be responsible for the storefront price, or empty collection if there
              were no product price infos this price model.


    **See Also:**
    - [getPriceInfo()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceModel.md#getpriceinfo)


---

### getPricePerUnit()
- getPricePerUnit(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the sales price per unit of a product, calculated based on base price
      quantity 1.00.
      
      
      The product sales price per unit is returned for the current session currency.
      Hence, the using this method is only useful in storefront processes.
      
      
      The price lookup is based on the configuration of price books. It depends
      on various settings, such as which price books are active, or explicitly
      set as applicable in the current session.
      
      
      If no price could be found, MONEY.N\_A is returned.


    **Returns:**
    - product sales price per unit


---

### getPricePerUnit(Quantity)
- getPricePerUnit(quantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the sales price per unit of a product, calculated based on the passed
      order quantity.
      
      
      The product sales price per unit is returned for the current session currency.
      Hence, the using this method is only useful in storefront processes.
      
      
      The price lookup is based on the configuration of price books. It depends
      on various settings, such as which price books are active, or explicitely
      set as applicable in the current session.
      
      
      If no price could be found, MONEY.N\_A is returned.


    **Parameters:**
    - quantity - Quantity price is requested for

    **Returns:**
    - product sales price per unit


---

### getPricePercentage(Money, Money)
- ~~getPricePercentage(basePrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), comparePrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)~~
  - : Calculates and returns the percentage off amount of the passed
      comparePrice to the passed basePrice.


    **Parameters:**
    - basePrice - The assumed 100% price amount
    - comparePrice - The price to compare to the basePrice

    **Returns:**
    - The percentage between comparePrice and basePrice (e.g. 90%).

    **Deprecated:**
**warning:** Use [Money.percentLessThan(Money)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md#percentlessthanmoney)

---

### getPriceTable()
- getPriceTable(): [ProductPriceTable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductPriceTable.md)
  - : Returns the product price table object. The price table represents a map
      between order quantities and prices, and also provides % off information
      to be shown to storefront customers. The price is returned for the
      currency of the current session.
      
      
      Usually, the product price table is printed on product detail pages in
      the storefront.
      
      
      If the product represented by this model is an option product, option
      prices will be added to the price book price if the price model was
      initialized with an option model.
      
      
      All other methods of this class are based on the information in the
      product price table.


    **Returns:**
    - the Product price table.


---

### isPriceRange()
- isPriceRange(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this product is a master product (or product set) and the
      collection of online variants (or set products respectively) contains
      products of different prices.
      
      
      **Warning:**  If the product represented by this model is a master
      product with numerous variants, this method can be very expensive and
      should be avoided.


    **Returns:**
    - True if this product has a range of prices, false otherwise.


---

### isPriceRange(String)
- isPriceRange(priceBookID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if this product is a master product (or product set) and the
      collection of online variants (or set products respectively) contains
      products of different prices in the specified price book.


    **Parameters:**
    - priceBookID - The ID of the price book.

    **Returns:**
    - True if this product has a range of prices, false otherwise.


---


