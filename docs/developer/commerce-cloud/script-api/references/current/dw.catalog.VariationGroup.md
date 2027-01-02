---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ca251add0b5c546826f8679dd992afb297b9b8a25766ec1923ad927649a5bf1
title: Class VariationGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.VariationGroup.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 909f6608a7763d80b3c145152b8b256b8a88c76a70ca3622a465466a89372d44
products:
  - B2C Commerce
---

# Class VariationGroup

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.catalog.Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
        - [dw.catalog.VariationGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md)

Class representing a group of variants within a master product who share a
common value for one or more variation attribute values. Variation groups are
used to simplify merchandising of products.


From a more technical perspective, variation groups are defined by two things:


- A relation to a master product.
- A set of variation attributes which have fixed values.

A variant of the related master product is considered in the group if and
only if it matches on the fixed variation attribute values.


Similar to a Variant, a VariationGroup does a fallback to the master product
for all attributes (name, description, etc) and relations (recommendations,
etc).



## Property Summary

| Property | Description |
| --- | --- |
| [EAN](#ean): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the EAN of the product variation group. |
| [UPC](#upc): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the UPC of the product variation group. |
| [allProductLinks](#allproductlinks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all product links of the product variation group. |
| [brand](#brand): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the brand of the product variation group. |
| [classificationCategory](#classificationcategory): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md) `(read-only)` | Returns the classification category of the product variation group. |
| [custom](#custom): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)` | Returns the custom attributes of the variation group. |
| [image](#image): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)` | Returns the image of the product variation group. |
| [longDescription](#longdescription): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)` | Returns the long description of the product variation group. |
| [manufacturerName](#manufacturername): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the manufacturer name of the product variation group. |
| [manufacturerSKU](#manufacturersku): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the manufacturer sku of the product variation group. |
| [masterProduct](#masterproduct): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)` | Returns the ProductMaster for this mastered product. |
| [name](#name): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the name of the product variation group. |
| [onlineFrom](#onlinefrom): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the onlineFrom date of the product variation group. |
| [onlineTo](#onlineto): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the onlineTo date of the product variation group. |
| [optionProduct](#optionproduct): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns 'true' if the variation group has any options, otherwise 'false'. |
| [pageDescription](#pagedescription): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the pageDescription of the product variation group. |
| [pageKeywords](#pagekeywords): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the pageKeywords of the product variation group. |
| [pageTitle](#pagetitle): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the pageTitle of the product variation group. |
| [pageURL](#pageurl): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the pageURL of the product variation group. |
| [productLinks](#productlinks): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)` | Returns all product links of the product variation group for which the target  product is assigned to the current site catalog. |
| [shortDescription](#shortdescription): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)` | Returns the short description of the product variation group. |
| [taxClassID](#taxclassid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the tax class id of the product variation group. |
| [template](#template): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the rendering template name of the product variation group. |
| [thumbnail](#thumbnail): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)` | Returns the thumbnail image of the product variation group. |
| [unit](#unit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the sales unit of the product variation group as defined by the  master product. |
| [unitQuantity](#unitquantity): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)` | Returns the unitQuantity of the product variation group as defined by the  master product. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAllProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getallproductlinks)() | Returns all product links of the product variation group. |
| [getAllProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getallproductlinksnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns all product links of the specified type of the product variation group. |
| [getBrand](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getbrand)() | Returns the brand of the product variation group. |
| [getClassificationCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getclassificationcategory)() | Returns the classification category of the product variation group. |
| [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getcustom)() | Returns the custom attributes of the variation group. |
| [getEAN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getean)() | Returns the EAN of the product variation group. |
| [getImage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getimage)() | Returns the image of the product variation group. |
| [getLongDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getlongdescription)() | Returns the long description of the product variation group. |
| [getManufacturerName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getmanufacturername)() | Returns the manufacturer name of the product variation group. |
| [getManufacturerSKU](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getmanufacturersku)() | Returns the manufacturer sku of the product variation group. |
| [getMasterProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getmasterproduct)() | Returns the ProductMaster for this mastered product. |
| [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getname)() | Returns the name of the product variation group. |
| [getOnlineFrom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getonlinefrom)() | Returns the onlineFrom date of the product variation group. |
| [getOnlineTo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getonlineto)() | Returns the onlineTo date of the product variation group. |
| [getPageDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getpagedescription)() | Returns the pageDescription of the product variation group. |
| [getPageKeywords](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getpagekeywords)() | Returns the pageKeywords of the product variation group. |
| [getPageTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getpagetitle)() | Returns the pageTitle of the product variation group. |
| [getPageURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getpageurl)() | Returns the pageURL of the product variation group. |
| [getProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getproductlinks)() | Returns all product links of the product variation group for which the target  product is assigned to the current site catalog. |
| [getProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getproductlinksnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Returns all product links of the specified type of the product variation group  for which the target product is assigned to the current site catalog. |
| [getRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getrecommendationsnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Retrieve the sorted collection of recommendations of the specified type  for this product variation group. |
| [getShortDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getshortdescription)() | Returns the short description of the product variation group. |
| [getTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#gettaxclassid)() | Returns the tax class id of the product variation group. |
| [getTemplate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#gettemplate)() | Returns the rendering template name of the product variation group. |
| [getThumbnail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getthumbnail)() | Returns the thumbnail image of the product variation group. |
| [getUPC](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getupc)() | Returns the UPC of the product variation group. |
| [getUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getunit)() | Returns the sales unit of the product variation group as defined by the  master product. |
| [getUnitQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#getunitquantity)() | Returns the unitQuantity of the product variation group as defined by the  master product. |
| [isOptionProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.VariationGroup.md#isoptionproduct)() | Returns 'true' if the variation group has any options, otherwise 'false'. |

### Methods inherited from class Product

[assignedToCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#assignedtocategorycategory), [getActiveData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getactivedata), [getAllCategories](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getallcategories), [getAllCategoryAssignments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getallcategoryassignments), [getAllIncomingProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getallincomingproductlinks), [getAllIncomingProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getallincomingproductlinksnumber), [getAllProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getallproductlinks), [getAllProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getallproductlinksnumber), [getAllRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getallrecommendationscatalog), [getAllRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getallrecommendationscatalog-number), [getAttributeModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getattributemodel), [getAvailabilityModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getavailabilitymodel), [getAvailabilityModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getavailabilitymodelproductinventorylist), [getAvailableFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getavailableflag), [getBrand](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getbrand), [getBundledProductQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getbundledproductquantityproduct), [getBundledProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getbundledproducts), [getBundles](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getbundles), [getCategories](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getcategories), [getCategoryAssignment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getcategoryassignmentcategory), [getCategoryAssignments](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getcategoryassignments), [getClassificationCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getclassificationcategory), [getEAN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getean), [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getid), [getImage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getimage), [getImage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getimagestring), [getImage](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getimagestring-number), [getImages](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getimagesstring), [getIncomingProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getincomingproductlinks), [getIncomingProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getincomingproductlinksnumber), [getLongDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getlongdescription), [getManufacturerName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getmanufacturername), [getManufacturerSKU](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getmanufacturersku), [getMinOrderQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getminorderquantity), [getName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getname), [getOnlineCategories](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getonlinecategories), [getOnlineFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getonlineflag), [getOnlineFrom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getonlinefrom), [getOnlineTo](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getonlineto), [getOptionModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getoptionmodel), [getOrderableRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getorderablerecommendations), [getOrderableRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getorderablerecommendationsnumber), [getPageDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpagedescription), [getPageKeywords](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpagekeywords), [getPageMetaTag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpagemetatagstring), [getPageMetaTags](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpagemetatags), [getPageTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpagetitle), [getPageURL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpageurl), [getPriceModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpricemodel), [getPriceModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getpricemodelproductoptionmodel), [getPrimaryCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getprimarycategory), [getPrimaryCategoryAssignment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getprimarycategoryassignment), [getProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getproductlinks), [getProductLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getproductlinksnumber), [getProductSetProducts](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getproductsetproducts), [getProductSets](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getproductsets), [getRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getrecommendations), [getRecommendations](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getrecommendationsnumber), [getSearchPlacement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getsearchplacement), [getSearchRank](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getsearchrank), [getSearchableFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getsearchableflag), [getSearchableIfUnavailableFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getsearchableifunavailableflag), [getShortDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getshortdescription), [getSiteMapChangeFrequency](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getsitemapchangefrequency), [getSiteMapIncluded](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getsitemapincluded), [getSiteMapPriority](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getsitemappriority), [getStepQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getstepquantity), [getStoreReceiptName](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getstorereceiptname), [getStoreTaxClass](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getstoretaxclass), [getTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#gettaxclassid), [getTemplate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#gettemplate), [getThumbnail](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getthumbnail), [getUPC](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getupc), [getUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getunit), [getUnitQuantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getunitquantity), [getVariants](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getvariants), [getVariationGroups](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getvariationgroups), [getVariationModel](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#getvariationmodel), [includedInBundle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#includedinbundleproduct), [isAssignedToCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isassignedtocategorycategory), [isAssignedToSiteCatalog](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isassignedtositecatalog), [isAvailable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isavailable), [isBundle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isbundle), [isBundled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isbundled), [isCategorized](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#iscategorized), [isFacebookEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isfacebookenabled), [isMaster](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#ismaster), [isOnline](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isonline), [isOptionProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isoptionproduct), [isPinterestEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#ispinterestenabled), [isProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isproduct), [isProductSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isproductset), [isProductSetProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isproductsetproduct), [isRetailSet](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isretailset), [isSearchable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#issearchable), [isSiteProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#issiteproduct), [isVariant](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isvariant), [isVariationGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#isvariationgroup), [setAvailableFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setavailableflagboolean), [setOnlineFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setonlineflagboolean---variant-1), [setOnlineFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setonlineflagboolean---variant-2), [setSearchPlacement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setsearchplacementnumber---variant-1), [setSearchPlacement](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setsearchplacementnumber---variant-2), [setSearchRank](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setsearchranknumber---variant-1), [setSearchRank](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setsearchranknumber---variant-2), [setSearchableFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setsearchableflagboolean---variant-1), [setSearchableFlag](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md#setsearchableflagboolean---variant-2)
### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### EAN
- EAN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the EAN of the product variation group. 
      
      
      If the variation group does not define an own value for 'EAN', the value of
      the master product is returned.



---

### UPC
- UPC: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the UPC of the product variation group. 
      
      
      If the variation group does not define an own value for 'UPC', the value of
      the master product is returned.



---

### allProductLinks
- allProductLinks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all product links of the product variation group. 
      
      
      If the variation group does not define any product links, but the master product
      does, the product links of the master are returned.



---

### brand
- brand: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the brand of the product variation group. 
      
      
      If the variation group does not define an own value for 'brand', the value of
      the master product is returned.



---

### classificationCategory
- classificationCategory: [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md) `(read-only)`
  - : Returns the classification category of the product variation group. 
      
      
      **Please note** that the classification category is always inherited
      from the master and cannot be overridden by the variation group.



---

### custom
- custom: [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md) `(read-only)`
  - : Returns the custom attributes of the variation group. 
      
      
      Custom attributes are inherited from the master product and can
      be overridden by the variation group.



---

### image
- image: [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)`
  - : Returns the image of the product variation group. 
      
      
      If the variation group does not define an own value for 'image', the value of
      the master product is returned.



---

### longDescription
- longDescription: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)`
  - : Returns the long description of the product variation group. 
      
      
      If the variation group does not define an own value for 'longDescription', the value of
      the master product is returned.



---

### manufacturerName
- manufacturerName: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the manufacturer name of the product variation group. 
      
      
      If the variation group does not define an own value for 'manufacturerName', the value of
      the master product is returned.



---

### manufacturerSKU
- manufacturerSKU: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the manufacturer sku of the product variation group. 
      
      
      If the variation group does not define an own value for 'manufacturerSKU', the value of
      the master product is returned.



---

### masterProduct
- masterProduct: [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) `(read-only)`
  - : Returns the ProductMaster for this mastered product.


---

### name
- name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the name of the product variation group. 
      
      
      If the variation group does not define an own value for 'name', the value of
      the master product is returned.



---

### onlineFrom
- onlineFrom: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the onlineFrom date of the product variation group. 
      
      
      If the variation group does not define an own value for 'onlineFrom', the value of
      the master product is returned.



---

### onlineTo
- onlineTo: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the onlineTo date of the product variation group. 
      
      
      If the variation group does not define an own value for 'onlineTo', the value of
      the master product is returned.



---

### optionProduct
- optionProduct: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns 'true' if the variation group has any options, otherwise 'false'.
      Method also returns 'true' if the variation group has not any options,
      but the related master product has options.



---

### pageDescription
- pageDescription: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the pageDescription of the product variation group. 
      
      
      If the variation group does not define an own value for 'pageDescription', the value of
      the master product is returned.



---

### pageKeywords
- pageKeywords: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the pageKeywords of the product variation group. 
      
      
      If the variation group does not define an own value for 'pageKeywords', the value of
      the master product is returned.



---

### pageTitle
- pageTitle: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the pageTitle of the product variation group. 
      
      
      If the variation group does not define an own value for 'pageTitle', the value of
      the master product is returned.



---

### pageURL
- pageURL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the pageURL of the product variation group. 
      
      
      If the variation group does not define an own value for 'pageURL', the value of
      the master product is returned.



---

### productLinks
- productLinks: [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md) `(read-only)`
  - : Returns all product links of the product variation group for which the target
      product is assigned to the current site catalog. 
      
      
      If the variation group does not define any product links, but the master product
      does, the product links of the master are returned.



---

### shortDescription
- shortDescription: [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md) `(read-only)`
  - : Returns the short description of the product variation group. 
      
      
      If the variation group does not define an own value for 'shortDescription', the value of
      the master product is returned.



---

### taxClassID
- taxClassID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the tax class id of the product variation group. 
      
      
      If the variation group does not define an own value for 'taxClassID', the value of
      the master product is returned.



---

### template
- template: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the rendering template name of the product variation group. 
      
      
      If the variation group does not define an own value for 'template', the value of
      the master product is returned.



---

### thumbnail
- thumbnail: [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md) `(read-only)`
  - : Returns the thumbnail image of the product variation group. 
      
      
      If the variation group does not define an own value for 'thumbnailImage', the value of
      the master product is returned.



---

### unit
- unit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the sales unit of the product variation group as defined by the
      master product. 
      
      
      If the variation group does not define an own value for 'unit', the value of
      the master product is returned.



---

### unitQuantity
- unitQuantity: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) `(read-only)`
  - : Returns the unitQuantity of the product variation group as defined by the
      master product. 
      
      
      If the variation group does not define an own value for 'unitQuantity', the value of
      the master product is returned.



---

## Method Details

### getAllProductLinks()
- getAllProductLinks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all product links of the product variation group. 
      
      
      If the variation group does not define any product links, but the master product
      does, the product links of the master are returned.


    **Returns:**
    - All product links of the variation group or master


---

### getAllProductLinks(Number)
- getAllProductLinks(type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all product links of the specified type of the product variation group. 
      
      
      If the variation group does not define any product links, but the master product
      does, the product links of the master are returned.


    **Parameters:**
    - type - Type of the product link

    **Returns:**
    - Product links of specified type of the variation group or master


---

### getBrand()
- getBrand(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the brand of the product variation group. 
      
      
      If the variation group does not define an own value for 'brand', the value of
      the master product is returned.


    **Returns:**
    - The brand of the variation group or master


---

### getClassificationCategory()
- getClassificationCategory(): [Category](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Category.md)
  - : Returns the classification category of the product variation group. 
      
      
      **Please note** that the classification category is always inherited
      from the master and cannot be overridden by the variation group.


    **Returns:**
    - The classification category as defined for the master product of the variation group


---

### getCustom()
- getCustom(): [CustomAttributes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.CustomAttributes.md)
  - : Returns the custom attributes of the variation group. 
      
      
      Custom attributes are inherited from the master product and can
      be overridden by the variation group.


    **Returns:**
    - the custom attributes of the variation group.


---

### getEAN()
- getEAN(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the EAN of the product variation group. 
      
      
      If the variation group does not define an own value for 'EAN', the value of
      the master product is returned.


    **Returns:**
    - The EAN of the variation group or master


---

### getImage()
- getImage(): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
  - : Returns the image of the product variation group. 
      
      
      If the variation group does not define an own value for 'image', the value of
      the master product is returned.


    **Returns:**
    - The image of the variation group or master


---

### getLongDescription()
- getLongDescription(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)
  - : Returns the long description of the product variation group. 
      
      
      If the variation group does not define an own value for 'longDescription', the value of
      the master product is returned.


    **Returns:**
    - The long description name of the variation group or master


---

### getManufacturerName()
- getManufacturerName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the manufacturer name of the product variation group. 
      
      
      If the variation group does not define an own value for 'manufacturerName', the value of
      the master product is returned.


    **Returns:**
    - The manufacturer name of the variation group or master


---

### getManufacturerSKU()
- getManufacturerSKU(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the manufacturer sku of the product variation group. 
      
      
      If the variation group does not define an own value for 'manufacturerSKU', the value of
      the master product is returned.


    **Returns:**
    - The manufacturer sku of the variation group or master


---

### getMasterProduct()
- getMasterProduct(): [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md)
  - : Returns the ProductMaster for this mastered product.

    **Returns:**
    - the ProductMaster of this mastered product


---

### getName()
- getName(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the name of the product variation group. 
      
      
      If the variation group does not define an own value for 'name', the value of
      the master product is returned.


    **Returns:**
    - The name of the variation group or master


---

### getOnlineFrom()
- getOnlineFrom(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the onlineFrom date of the product variation group. 
      
      
      If the variation group does not define an own value for 'onlineFrom', the value of
      the master product is returned.


    **Returns:**
    - The onlineFrom date of the variation group or master


---

### getOnlineTo()
- getOnlineTo(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the onlineTo date of the product variation group. 
      
      
      If the variation group does not define an own value for 'onlineTo', the value of
      the master product is returned.


    **Returns:**
    - The onlineTo date of the variation group or master


---

### getPageDescription()
- getPageDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the pageDescription of the product variation group. 
      
      
      If the variation group does not define an own value for 'pageDescription', the value of
      the master product is returned.


    **Returns:**
    - The pageDescription of the variation group or master


---

### getPageKeywords()
- getPageKeywords(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the pageKeywords of the product variation group. 
      
      
      If the variation group does not define an own value for 'pageKeywords', the value of
      the master product is returned.


    **Returns:**
    - The pageKeywords of the variation group or master


---

### getPageTitle()
- getPageTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the pageTitle of the product variation group. 
      
      
      If the variation group does not define an own value for 'pageTitle', the value of
      the master product is returned.


    **Returns:**
    - The pageTitle of the variation group or master


---

### getPageURL()
- getPageURL(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the pageURL of the product variation group. 
      
      
      If the variation group does not define an own value for 'pageURL', the value of
      the master product is returned.


    **Returns:**
    - The pageURL of the variation group or master


---

### getProductLinks()
- getProductLinks(): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all product links of the product variation group for which the target
      product is assigned to the current site catalog. 
      
      
      If the variation group does not define any product links, but the master product
      does, the product links of the master are returned.


    **Returns:**
    - Product links of the variation group or master


---

### getProductLinks(Number)
- getProductLinks(type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns all product links of the specified type of the product variation group
      for which the target product is assigned to the current site catalog. 
      
      
      If the variation group does not define any product links of the specified type,
      but the master product does, the product links of the master are returned.


    **Parameters:**
    - type - Type of the product link

    **Returns:**
    - Product links of specified type of the variation group or master


---

### getRecommendations(Number)
- getRecommendations(type: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Retrieve the sorted collection of recommendations of the specified type
      for this product variation group.  The types (cross-sell, up-sell, etc) are
      enumerated in the `dw.catalog.Recommendation` class.  Only
      recommendations which are stored in the current site catalog are returned.
      Furthermore, a recommendation is only returned if the target of the
      recommendation is assigned to the current site catalog.
      
      
      If the variation group does not define any recommendations, but the master
      product does, the recommendations of the master are returned.


    **Parameters:**
    - type - the recommendation type

    **Returns:**
    - the sorted collection, never null but possibly empty.


---

### getShortDescription()
- getShortDescription(): [MarkupText](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MarkupText.md)
  - : Returns the short description of the product variation group. 
      
      
      If the variation group does not define an own value for 'shortDescription', the value of
      the master product is returned.


    **Returns:**
    - The short description name of the variation group or master


---

### getTaxClassID()
- getTaxClassID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the tax class id of the product variation group. 
      
      
      If the variation group does not define an own value for 'taxClassID', the value of
      the master product is returned.


    **Returns:**
    - The tax class id of the variation group or master


---

### getTemplate()
- getTemplate(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the rendering template name of the product variation group. 
      
      
      If the variation group does not define an own value for 'template', the value of
      the master product is returned.


    **Returns:**
    - The rendering template name of the variation group or master


---

### getThumbnail()
- getThumbnail(): [MediaFile](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.content.MediaFile.md)
  - : Returns the thumbnail image of the product variation group. 
      
      
      If the variation group does not define an own value for 'thumbnailImage', the value of
      the master product is returned.


    **Returns:**
    - The thumbnail image of the variation group or master


---

### getUPC()
- getUPC(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the UPC of the product variation group. 
      
      
      If the variation group does not define an own value for 'UPC', the value of
      the master product is returned.


    **Returns:**
    - The UPC of the variation group or master


---

### getUnit()
- getUnit(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the sales unit of the product variation group as defined by the
      master product. 
      
      
      If the variation group does not define an own value for 'unit', the value of
      the master product is returned.


    **Returns:**
    - The sales unit of the variation group or master


---

### getUnitQuantity()
- getUnitQuantity(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the unitQuantity of the product variation group as defined by the
      master product. 
      
      
      If the variation group does not define an own value for 'unitQuantity', the value of
      the master product is returned.


    **Returns:**
    - The unitQuantity of the variation group or master


---

### isOptionProduct()
- isOptionProduct(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns 'true' if the variation group has any options, otherwise 'false'.
      Method also returns 'true' if the variation group has not any options,
      but the related master product has options.


    **Returns:**
    - true if the variation group has any options, false otherwise.


---


