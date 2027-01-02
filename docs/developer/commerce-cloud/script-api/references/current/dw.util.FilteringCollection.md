---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85862986fe62ff727d0bdc1ccf7d85f6b60dc4009457dd607e9b86cbf964b587
title: Class FilteringCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.util.FilteringCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 230381151800ea96927add40f5f30df60f23acf0c9e704cbec4331aefbf2a3ce
products:
  - B2C Commerce
---

# Class FilteringCollection

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.util.Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
    - [dw.util.FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)

[FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) is an extension of
[Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) which provides possibilities to


- _filter_the elements to return a new  [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)with a filtered set of elements
- _sort_the elements to return a new  [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)with a defined sort order
- _transform_the elements to return a new  [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)containing related elements
- _provide a map_of the elements against a predefined key




**Usage** - In the current version each
[FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) provides a set of predefined
_qualifier_ constants which can be passed into the
[select(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject) method used to _filter_ the elements. Generally
_qualifiers_ have the prefix _QUALIFIER\__. A second method
[sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject) is used to create a new instance with a different
element ordering, which takes an _orderB&lt;_ constant. Generally
_orderBys_ have the prefix ORDERBY\_: examples are
[ShippingOrder.ORDERBY_ITEMID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#orderby_itemid),
[ShippingOrder.ORDERBY_ITEMPOSITION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#orderby_itemposition), and [ORDERBY_REVERSE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#orderby_reverse) can
be used to provide a [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) with the reverse
ordering. An example with method [ShippingOrder.getItems()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingOrder.md#getitems):



`
 
var allItems     : FilteringCollection = shippingOrder.items;
 
var productItems : FilteringCollection = allItems.select(ShippingOrder.QUALIFIER_PRODUCTITEMS);
 
var serviceItems : FilteringCollection = allItems.select(ShippingOrder.QUALIFIER_SERVICEITEMS);
 
var byPosition   : FilteringCollection = productItems.sort(ShippingOrder.ORDERBY_ITEMPOSITION);
 
var revByPosition: FilteringCollection = byPosition.sort(FilteringCollection.ORDERBY_REVERSE);
 
var mapByItemID  : Map = allItems.asMap();
 `



## Constant Summary

| Constant                                                          | Description                                                                                                                                                                                         |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ORDERBY_REVERSE](#orderby_reverse): [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md) | Pass this _orderBy_ with the [sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject) method to  obtain a new [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) with the reversed sort  order. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                              | Description                                                                                                                                      |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| [asMap](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#asmap)()                                     | Returns a [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) containing the elements of this  [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) against a predefined key. |
| [select](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#selectobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | Select a new [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) instance by passing a  predefined _qualifier_ as an argument to this method.  |
| [sort](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))     | Select a new [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) instance by passing a  predefined _orderBy_ as an argument to this method.    |

### Methods inherited from class Collection

[add](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#addobject), [add1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#add1object), [addAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#addallcollection), [clear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#clear), [contains](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#containsobject), [containsAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#containsallcollection), [getLength](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#getlength), [isEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#isempty), [iterator](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#iterator), [remove](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#removeobject), [removeAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#removeallcollection), [retainAll](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#retainallcollection), [size](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#size), [toArray](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#toarray), [toArray](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md#toarraynumber-number)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### ORDERBY_REVERSE

- ORDERBY_REVERSE: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - : Pass this _orderBy_ with the [sort(Object)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md#sortobject) method to
      obtain a new [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) with the reversed sort
      order. Only use on a [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) which has been
      previously sorted.



---

## Method Details

### asMap()
- asMap(): [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md)
  - : Returns a [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) containing the elements of this
      [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) against a predefined key. The key
      used is documented in the method returning the
      [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) and is typically the ItemID assigned
      to an element in the collection.


    **Returns:**
    - a [Map](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Map.md) containing the elements of this
              [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) against a predefined key.



---

### select(Object)
- select(qualifier: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)
  - : Select a new [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) instance by passing a
      predefined _qualifier_ as an argument to this method. See
      [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md).


    **Parameters:**
    - qualifier - possible qualifiers are documented in the method returning the [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)

    **Returns:**
    - a new [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) instance


---

### sort(Object)
- sort(orderBy: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)
  - : Select a new [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) instance by passing a
      predefined _orderBy_ as an argument to this method. See
      [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md).


    **Parameters:**
    - orderBy - possible orderBys are documented in the method returning the [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md)

    **Returns:**
    - a new [FilteringCollection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.FilteringCollection.md) instance


---


