---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 028863bc97d00cf3b8fe413a2ea63a1e5395468f39bcb5d0e44d039f28e79934
title: Class FacebookProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.facebook.FacebookProduct.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d3ffb413ebd2d3ff602a90d63f068d5f9edb8422b906f3cc2b9fa6635775a68
products:
  - B2C Commerce
---

# Class FacebookProduct

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.facebook.FacebookProduct](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md)

Represents a row in the Facebook catalog feed export.


## Constant Summary

| Constant | Description |
| --- | --- |
| [AGE_GROUP_ADULT](#age_group_adult): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "adult" | Indicates that the product is for adults. |
| [AGE_GROUP_INFANT](#age_group_infant): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "infant" | Indicates that the product is for infant children. |
| [AGE_GROUP_KIDS](#age_group_kids): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "kids" | Indicates that the product is for children. |
| [AGE_GROUP_NEWBORN](#age_group_newborn): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "newborn" | Indicates that the product is for newborn children. |
| [AGE_GROUP_TODDLER](#age_group_toddler): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "toddler" | Indicates that the product is for toddler children. |
| [AVAILABILITY_AVAILABLE_FOR_ORDER](#availability_available_for_order): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "available for order" | Indicates that the product can be ordered for later shipment. |
| [AVAILABILITY_IN_STOCK](#availability_in_stock): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "in stock" | Indicates that the product is available to ship immediately. |
| [AVAILABILITY_OUT_OF_STOCK](#availability_out_of_stock): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "out of stock" | Indicates that the product is out of stock. |
| [AVAILABILITY_PREORDER](#availability_preorder): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "preorder" | Indicates that the product will be available in the future. |
| [CONDITION_NEW](#condition_new): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "new" | Indicates that the product is new. |
| [CONDITION_REFURBISHED](#condition_refurbished): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "refurbished" | Indicates that the product is used but has been refurbished. |
| [CONDITION_USED](#condition_used): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "used" | Indicates that the product has been used. |
| [GENDER_FEMALE](#gender_female): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "female" | Indicates that the product is for females. |
| [GENDER_MALE](#gender_male): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "male" | Indicates that the product is for males. |
| [GENDER_UNISEX](#gender_unisex): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "unisex" | Indicates that the product is for both males and females. |
| [SHIPPING_SIZE_UNIT_CM](#shipping_size_unit_cm): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "cm" | Indicates that the product is measured in centimeters. |
| [SHIPPING_SIZE_UNIT_FT](#shipping_size_unit_ft): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ft" | Indicates that the product is measured in feet. |
| [SHIPPING_SIZE_UNIT_IN](#shipping_size_unit_in): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "in" | Indicates that the product is measured in inches. |
| [SHIPPING_SIZE_UNIT_M](#shipping_size_unit_m): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "m" | Indicates that the product is measured in meters. |
| [SHIPPING_WEIGHT_UNIT_G](#shipping_weight_unit_g): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "g" | Indicates that the product is weighed in grams. |
| [SHIPPING_WEIGHT_UNIT_KG](#shipping_weight_unit_kg): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "kg" | Indicates that the product is weighed in kilograms. |
| [SHIPPING_WEIGHT_UNIT_LB](#shipping_weight_unit_lb): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "lb" | Indicates that the product is weighed in pounds. |
| [SHIPPING_WEIGHT_UNIT_OZ](#shipping_weight_unit_oz): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "oz" | Indicates that the product is weighed in ounces. |

## Property Summary

| Property | Description |
| --- | --- |
| [ID](#id): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the Facebook product. |
| [ageGroup](#agegroup): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the age group for the Facebook product. |
| [availability](#availability): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the availability of the Facebook product. |
| [brand](#brand): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook brand of the product. |
| [color](#color): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook color value label of the product. |
| [condition](#condition): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the condition of the Facebook product. |
| [customLabel0](#customlabel0): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook custom label 0 value of the product. |
| [customLabel1](#customlabel1): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook custom label 1 value of the product. |
| [customLabel2](#customlabel2): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook custom label 2 value of the product. |
| [customLabel3](#customlabel3): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook custom label 3 value of the product. |
| [customLabel4](#customlabel4): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook custom label 4 value of the product. |
| [description](#description): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the description of the Facebook product. |
| [expirationDate](#expirationdate): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) | Returns the Facebook expiration date of the product. |
| [gender](#gender): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the gender for the Facebook product. |
| [googleProductCategory](#googleproductcategory): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the category of this product in the Google category taxonomy. |
| [gtin](#gtin): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook GTIN of the product. |
| [imageLinks](#imagelinks): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md) | Returns a list containing the URLs of the images to show in Facebook for the product. |
| [itemGroupID](#itemgroupid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the ID of the Facebook item group for the product, that is, its master product. |
| [link](#link): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md) | Returns the URL of the Demandware storefront link to the product. |
| [material](#material): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook material value label of the product. |
| [mpn](#mpn): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook MPN of the product. |
| [pattern](#pattern): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook pattern value label of the product. |
| [price](#price): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) | Returns the price to show in Facebook for the product. |
| [productType](#producttype): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook product type. |
| [salePrice](#saleprice): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md) | Returns the sale price to show in Facebook for the product. |
| [salePriceEffectiveDateEnd](#salepriceeffectivedateend): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) | Returns the end date of the Facebook sale price of the product. |
| [salePriceEffectiveDateStart](#salepriceeffectivedatestart): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) | Returns the start date of the Facebook sale price of the product. |
| [shippingHeight](#shippingheight): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the shipping height of the product. |
| [shippingLength](#shippinglength): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the shipping length of the product. |
| [shippingSizeUnit](#shippingsizeunit): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the shipping size unit of the product. |
| [shippingWeight](#shippingweight): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md) | Returns the shipping weight for the product. |
| [shippingWidth](#shippingwidth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) | Returns the shipping width of the product. |
| [size](#size): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the Facebook size value label of the product. |
| [title](#title): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) | Returns the title of the Facebook product. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAgeGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getagegroup)() | Returns the age group for the Facebook product. |
| [getAvailability](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getavailability)() | Returns the availability of the Facebook product. |
| [getBrand](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getbrand)() | Returns the Facebook brand of the product. |
| [getColor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getcolor)() | Returns the Facebook color value label of the product. |
| [getCondition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getcondition)() | Returns the condition of the Facebook product. |
| [getCustomLabel0](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getcustomlabel0)() | Returns the Facebook custom label 0 value of the product. |
| [getCustomLabel1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getcustomlabel1)() | Returns the Facebook custom label 1 value of the product. |
| [getCustomLabel2](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getcustomlabel2)() | Returns the Facebook custom label 2 value of the product. |
| [getCustomLabel3](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getcustomlabel3)() | Returns the Facebook custom label 3 value of the product. |
| [getCustomLabel4](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getcustomlabel4)() | Returns the Facebook custom label 4 value of the product. |
| [getDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getdescription)() | Returns the description of the Facebook product. |
| [getExpirationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getexpirationdate)() | Returns the Facebook expiration date of the product. |
| [getGender](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getgender)() | Returns the gender for the Facebook product. |
| [getGoogleProductCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getgoogleproductcategory)() | Returns the category of this product in the Google category taxonomy. |
| [getGtin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getgtin)() | Returns the Facebook GTIN of the product. |
| [getID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getid)() | Returns the ID of the Facebook product. |
| [getImageLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getimagelinks)() | Returns a list containing the URLs of the images to show in Facebook for the product. |
| [getItemGroupID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getitemgroupid)() | Returns the ID of the Facebook item group for the product, that is, its master product. |
| [getLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getlink)() | Returns the URL of the Demandware storefront link to the product. |
| [getMaterial](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getmaterial)() | Returns the Facebook material value label of the product. |
| [getMpn](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getmpn)() | Returns the Facebook MPN of the product. |
| [getPattern](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getpattern)() | Returns the Facebook pattern value label of the product. |
| [getPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getprice)() | Returns the price to show in Facebook for the product. |
| [getProductType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getproducttype)() | Returns the Facebook product type. |
| [getSalePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getsaleprice)() | Returns the sale price to show in Facebook for the product. |
| [getSalePriceEffectiveDateEnd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getsalepriceeffectivedateend)() | Returns the end date of the Facebook sale price of the product. |
| [getSalePriceEffectiveDateStart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getsalepriceeffectivedatestart)() | Returns the start date of the Facebook sale price of the product. |
| [getShippingHeight](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingheight)() | Returns the shipping height of the product. |
| [getShippingLength](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippinglength)() | Returns the shipping length of the product. |
| [getShippingSizeUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingsizeunit)() | Returns the shipping size unit of the product. |
| [getShippingWeight](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingweight)() | Returns the shipping weight for the product. |
| [getShippingWidth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingwidth)() | Returns the shipping width of the product. |
| [getSize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getsize)() | Returns the Facebook size value label of the product. |
| [getTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#gettitle)() | Returns the title of the Facebook product. |
| [setAgeGroup](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setagegroupstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the age group for the Facebook product. |
| [setAvailability](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setavailabilitystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the availability of the Facebook product. |
| [setBrand](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setbrandstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook brand of the product. |
| [setColor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setcolorstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook color value label of the product. |
| [setCondition](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setconditionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the condition of the Facebook product. |
| [setCustomLabel0](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setcustomlabel0string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook custom label 0 value of the product. |
| [setCustomLabel1](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setcustomlabel1string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook custom label 1 value of the product. |
| [setCustomLabel2](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setcustomlabel2string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook custom label 2 value of the product. |
| [setCustomLabel3](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setcustomlabel3string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook custom label 3 value of the product. |
| [setCustomLabel4](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setcustomlabel4string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook custom label 4 value of the product. |
| [setDescription](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setdescriptionstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the description of the Facebook product. |
| [setExpirationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setexpirationdatedate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)) | Sets the Facebook expiration date of the product. |
| [setGender](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setgenderstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the gender for the Facebook product. |
| [setGoogleProductCategory](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setgoogleproductcategorystring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the category of this product in the Google category taxonomy. |
| [setGtin](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setgtinstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook GTIN of the product. |
| [setImageLinks](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setimagelinkslist)([List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)) | Sets the list of URLs of images to show in Facebook for the product. |
| [setItemGroupID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setitemgroupidstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the ID of the Facebook item group for the product, that is, its master product. |
| [setLink](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setlinkurl)([URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)) | Sets the URL of the Demandware storefront link to the product. |
| [setMaterial](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setmaterialstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook material value label of the product. |
| [setMpn](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setmpnstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook MPN of the product. |
| [setPattern](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setpatternstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook pattern value label of the product. |
| [setPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setpricemoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)) | Sets the price to show in Facebook for the product. |
| [setProductType](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setproducttypestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook product type. |
| [setSalePrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setsalepricemoney)([Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)) | Sets the sale price to show in Facebook for the product. |
| [setSalePriceEffectiveDateEnd](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setsalepriceeffectivedateenddate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)) | Sets the end date of the Facebook sale price of the product. |
| [setSalePriceEffectiveDateStart](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setsalepriceeffectivedatestartdate)([Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)) | Sets the start date of the Facebook sale price of the product. |
| [setShippingHeight](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingheightnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the shipping height of the product. |
| [setShippingLength](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippinglengthnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the shipping length of the product. |
| [setShippingSizeUnit](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingsizeunitstring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the shipping size unit of the product. |
| [setShippingWeight](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingweightquantity)([Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)) | Sets the shipping weight for the product. |
| [setShippingWidth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingwidthnumber)([Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)) | Sets the shipping width of the product. |
| [setSize](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setsizestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the Facebook size value label of the product. |
| [setTitle](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#settitlestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Sets the title of the Facebook product. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### AGE_GROUP_ADULT

- AGE_GROUP_ADULT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "adult"
  - : Indicates that the product is for adults.


---

### AGE_GROUP_INFANT

- AGE_GROUP_INFANT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "infant"
  - : Indicates that the product is for infant children.


---

### AGE_GROUP_KIDS

- AGE_GROUP_KIDS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "kids"
  - : Indicates that the product is for children.


---

### AGE_GROUP_NEWBORN

- AGE_GROUP_NEWBORN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "newborn"
  - : Indicates that the product is for newborn children.


---

### AGE_GROUP_TODDLER

- AGE_GROUP_TODDLER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "toddler"
  - : Indicates that the product is for toddler children.


---

### AVAILABILITY_AVAILABLE_FOR_ORDER

- AVAILABILITY_AVAILABLE_FOR_ORDER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "available for order"
  - : Indicates that the product can be ordered for later shipment.


---

### AVAILABILITY_IN_STOCK

- AVAILABILITY_IN_STOCK: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "in stock"
  - : Indicates that the product is available to ship immediately.


---

### AVAILABILITY_OUT_OF_STOCK

- AVAILABILITY_OUT_OF_STOCK: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "out of stock"
  - : Indicates that the product is out of stock.


---

### AVAILABILITY_PREORDER

- AVAILABILITY_PREORDER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "preorder"
  - : Indicates that the product will be available in the future.


---

### CONDITION_NEW

- CONDITION_NEW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "new"
  - : Indicates that the product is new.


---

### CONDITION_REFURBISHED

- CONDITION_REFURBISHED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "refurbished"
  - : Indicates that the product is used but has been refurbished.


---

### CONDITION_USED

- CONDITION_USED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "used"
  - : Indicates that the product has been used.


---

### GENDER_FEMALE

- GENDER_FEMALE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "female"
  - : Indicates that the product is for females.


---

### GENDER_MALE

- GENDER_MALE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "male"
  - : Indicates that the product is for males.


---

### GENDER_UNISEX

- GENDER_UNISEX: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "unisex"
  - : Indicates that the product is for both males and females.


---

### SHIPPING_SIZE_UNIT_CM

- SHIPPING_SIZE_UNIT_CM: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "cm"
  - : Indicates that the product is measured in centimeters.


---

### SHIPPING_SIZE_UNIT_FT

- SHIPPING_SIZE_UNIT_FT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "ft"
  - : Indicates that the product is measured in feet.


---

### SHIPPING_SIZE_UNIT_IN

- SHIPPING_SIZE_UNIT_IN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "in"
  - : Indicates that the product is measured in inches.


---

### SHIPPING_SIZE_UNIT_M

- SHIPPING_SIZE_UNIT_M: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "m"
  - : Indicates that the product is measured in meters.


---

### SHIPPING_WEIGHT_UNIT_G

- SHIPPING_WEIGHT_UNIT_G: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "g"
  - : Indicates that the product is weighed in grams.


---

### SHIPPING_WEIGHT_UNIT_KG

- SHIPPING_WEIGHT_UNIT_KG: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "kg"
  - : Indicates that the product is weighed in kilograms.


---

### SHIPPING_WEIGHT_UNIT_LB

- SHIPPING_WEIGHT_UNIT_LB: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "lb"
  - : Indicates that the product is weighed in pounds.


---

### SHIPPING_WEIGHT_UNIT_OZ

- SHIPPING_WEIGHT_UNIT_OZ: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "oz"
  - : Indicates that the product is weighed in ounces.


---

## Property Details

### ID
- ID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the Facebook product. This is the same as the ID of the Demandware product.


---

### ageGroup
- ageGroup: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the age group for the Facebook product.


---

### availability
- availability: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the availability of the Facebook product.


---

### brand
- brand: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook brand of the product.


---

### color
- color: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook color value label of the product.


---

### condition
- condition: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the condition of the Facebook product.


---

### customLabel0
- customLabel0: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 0 value of the product.


---

### customLabel1
- customLabel1: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 1 value of the product.


---

### customLabel2
- customLabel2: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 2 value of the product.


---

### customLabel3
- customLabel3: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 3 value of the product.


---

### customLabel4
- customLabel4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 4 value of the product.


---

### description
- description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the description of the Facebook product.


---

### expirationDate
- expirationDate: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the Facebook expiration date of the product. If the product is expired it will not be shown.


---

### gender
- gender: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the gender for the Facebook product.


---

### googleProductCategory
- googleProductCategory: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the category of this product in the Google category taxonomy. If the value is longer than 250 characters
      it is truncated.



---

### gtin
- gtin: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook GTIN of the product.


---

### imageLinks
- imageLinks: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list containing the URLs of the images to show in Facebook for the product.


---

### itemGroupID
- itemGroupID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the Facebook item group for the product, that is, its master product.


---

### link
- link: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns the URL of the Demandware storefront link to the product.


---

### material
- material: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook material value label of the product.


---

### mpn
- mpn: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook MPN of the product.


---

### pattern
- pattern: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook pattern value label of the product.


---

### price
- price: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the price to show in Facebook for the product.


---

### productType
- productType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook product type. This is the retailer-defined category of the item.


---

### salePrice
- salePrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the sale price to show in Facebook for the product.


---

### salePriceEffectiveDateEnd
- salePriceEffectiveDateEnd: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the end date of the Facebook sale price of the product.


---

### salePriceEffectiveDateStart
- salePriceEffectiveDateStart: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the start date of the Facebook sale price of the product.


---

### shippingHeight
- shippingHeight: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the shipping height of the product.

    **See Also:**
    - [getShippingLength()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippinglength)
    - [getShippingWidth()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingwidth)
    - [getShippingSizeUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingsizeunit)


---

### shippingLength
- shippingLength: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the shipping length of the product.

    **See Also:**
    - [getShippingWidth()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingwidth)
    - [getShippingHeight()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingheight)
    - [getShippingSizeUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingsizeunit)


---

### shippingSizeUnit
- shippingSizeUnit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the shipping size unit of the product.

    **See Also:**
    - [getShippingLength()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippinglength)
    - [getShippingWidth()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingwidth)
    - [getShippingHeight()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingheight)


---

### shippingWeight
- shippingWeight: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the shipping weight for the product.


---

### shippingWidth
- shippingWidth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the shipping width of the product.

    **See Also:**
    - [getShippingLength()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippinglength)
    - [getShippingHeight()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingheight)
    - [getShippingSizeUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingsizeunit)


---

### size
- size: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook size value label of the product.


---

### title
- title: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the title of the Facebook product.


---

## Method Details

### getAgeGroup()
- getAgeGroup(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the age group for the Facebook product.

    **Returns:**
    - product age group


---

### getAvailability()
- getAvailability(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the availability of the Facebook product.

    **Returns:**
    - product availability


---

### getBrand()
- getBrand(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook brand of the product.

    **Returns:**
    - the brand


---

### getColor()
- getColor(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook color value label of the product.

    **Returns:**
    - the color value label


---

### getCondition()
- getCondition(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the condition of the Facebook product.

    **Returns:**
    - product condition


---

### getCustomLabel0()
- getCustomLabel0(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 0 value of the product.

    **Returns:**
    - the custom label 0 value


---

### getCustomLabel1()
- getCustomLabel1(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 1 value of the product.

    **Returns:**
    - the custom label 1 value


---

### getCustomLabel2()
- getCustomLabel2(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 2 value of the product.

    **Returns:**
    - the custom label 2 value


---

### getCustomLabel3()
- getCustomLabel3(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 3 value of the product.

    **Returns:**
    - the custom label 3 value


---

### getCustomLabel4()
- getCustomLabel4(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook custom label 4 value of the product.

    **Returns:**
    - the custom label 4 value


---

### getDescription()
- getDescription(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the description of the Facebook product.

    **Returns:**
    - product description


---

### getExpirationDate()
- getExpirationDate(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the Facebook expiration date of the product. If the product is expired it will not be shown.

    **Returns:**
    - the expiration date


---

### getGender()
- getGender(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the gender for the Facebook product.

    **Returns:**
    - product gender


---

### getGoogleProductCategory()
- getGoogleProductCategory(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the category of this product in the Google category taxonomy. If the value is longer than 250 characters
      it is truncated.


    **Returns:**
    - the category of this product in the Google category taxonomy


---

### getGtin()
- getGtin(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook GTIN of the product.

    **Returns:**
    - the GTIN


---

### getID()
- getID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the Facebook product. This is the same as the ID of the Demandware product.

    **Returns:**
    - product ID


---

### getImageLinks()
- getImageLinks(): [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)
  - : Returns a list containing the URLs of the images to show in Facebook for the product.

    **Returns:**
    - the URLs of the images


---

### getItemGroupID()
- getItemGroupID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the Facebook item group for the product, that is, its master product.

    **Returns:**
    - the ID of the Facebook item group


---

### getLink()
- getLink(): [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)
  - : Returns the URL of the Demandware storefront link to the product.

    **Returns:**
    - the URL of the storefront link


---

### getMaterial()
- getMaterial(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook material value label of the product.

    **Returns:**
    - the material value label


---

### getMpn()
- getMpn(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook MPN of the product.

    **Returns:**
    - the MPN


---

### getPattern()
- getPattern(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook pattern value label of the product.

    **Returns:**
    - the pattern value label


---

### getPrice()
- getPrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the price to show in Facebook for the product.

    **Returns:**
    - the price to show in Facebook


---

### getProductType()
- getProductType(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook product type. This is the retailer-defined category of the item.

    **Returns:**
    - the Facebook product type


---

### getSalePrice()
- getSalePrice(): [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)
  - : Returns the sale price to show in Facebook for the product.

    **Returns:**
    - the sale price to show in Facebook


---

### getSalePriceEffectiveDateEnd()
- getSalePriceEffectiveDateEnd(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the end date of the Facebook sale price of the product.

    **Returns:**
    - the end date of the Facebook sale price


---

### getSalePriceEffectiveDateStart()
- getSalePriceEffectiveDateStart(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the start date of the Facebook sale price of the product.

    **Returns:**
    - the start date of the Facebook sale price


---

### getShippingHeight()
- getShippingHeight(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the shipping height of the product.

    **Returns:**
    - the shipping height

    **See Also:**
    - [getShippingLength()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippinglength)
    - [getShippingWidth()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingwidth)
    - [getShippingSizeUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingsizeunit)


---

### getShippingLength()
- getShippingLength(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the shipping length of the product.

    **Returns:**
    - the shipping length

    **See Also:**
    - [getShippingWidth()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingwidth)
    - [getShippingHeight()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingheight)
    - [getShippingSizeUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingsizeunit)


---

### getShippingSizeUnit()
- getShippingSizeUnit(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the shipping size unit of the product.

    **Returns:**
    - the shipping size unit

    **See Also:**
    - [getShippingLength()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippinglength)
    - [getShippingWidth()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingwidth)
    - [getShippingHeight()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingheight)


---

### getShippingWeight()
- getShippingWeight(): [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)
  - : Returns the shipping weight for the product.

    **Returns:**
    - the shipping weight


---

### getShippingWidth()
- getShippingWidth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the shipping width of the product.

    **Returns:**
    - the shipping width

    **See Also:**
    - [getShippingLength()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippinglength)
    - [getShippingHeight()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingheight)
    - [getShippingSizeUnit()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#getshippingsizeunit)


---

### getSize()
- getSize(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the Facebook size value label of the product.

    **Returns:**
    - the size value label


---

### getTitle()
- getTitle(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the title of the Facebook product.

    **Returns:**
    - product title


---

### setAgeGroup(String)
- setAgeGroup(ageGroup: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the age group for the Facebook product. Possible values are
      [AGE_GROUP_ADULT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#age_group_adult),
      [AGE_GROUP_INFANT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#age_group_infant),
      [AGE_GROUP_KIDS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#age_group_kids),
      [AGE_GROUP_NEWBORN](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#age_group_newborn),
      [AGE_GROUP_TODDLER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#age_group_toddler), or `null`.


    **Parameters:**
    - ageGroup - the ageGroup to set for this product


---

### setAvailability(String)
- setAvailability(availability: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the availability of the Facebook product. Possible values are
      [AVAILABILITY_AVAILABLE_FOR_ORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#availability_available_for_order),
      [AVAILABILITY_IN_STOCK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#availability_in_stock),
      [AVAILABILITY_OUT_OF_STOCK](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#availability_out_of_stock), or
      [AVAILABILITY_PREORDER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#availability_preorder)


    **Parameters:**
    - availability - the availability status to set for this product


---

### setBrand(String)
- setBrand(brand: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook brand of the product. If the value is longer than 70 characters it is truncated.

    **Parameters:**
    - brand - Facebook brand, up to 70 characters


---

### setColor(String)
- setColor(color: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook color value label of the product. If the value is longer than 100 characters it is truncated.

    **Parameters:**
    - color - Facebook color value label, up to 100 characters


---

### setCondition(String)
- setCondition(condition: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the condition of the Facebook product. Possible values are
      [CONDITION_NEW](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#condition_new),
      [CONDITION_REFURBISHED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#condition_refurbished), or
      [CONDITION_USED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#condition_used).


    **Parameters:**
    - condition - the condition status to set for this product


---

### setCustomLabel0(String)
- setCustomLabel0(customLabel0: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook custom label 0 value of the product.

    **Parameters:**
    - customLabel0 - custom label 0 value


---

### setCustomLabel1(String)
- setCustomLabel1(customLabel1: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook custom label 1 value of the product.

    **Parameters:**
    - customLabel1 - custom label 1 value


---

### setCustomLabel2(String)
- setCustomLabel2(customLabel2: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook custom label 2 value of the product.

    **Parameters:**
    - customLabel2 - custom label 2 value


---

### setCustomLabel3(String)
- setCustomLabel3(customLabel3: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook custom label 3 value of the product.

    **Parameters:**
    - customLabel3 - custom label 3 value


---

### setCustomLabel4(String)
- setCustomLabel4(customLabel4: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook custom label 4 value of the product.

    **Parameters:**
    - customLabel4 - custom label 4 value


---

### setDescription(String)
- setDescription(description: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the description of the Facebook product. If the value is longer than 5000 characters it is truncated.

    **Parameters:**
    - description - product description, up to 5000 characters


---

### setExpirationDate(Date)
- setExpirationDate(expirationDate: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)): void
  - : Sets the Facebook expiration date of the product.

    **Parameters:**
    - expirationDate - Facebook expiration date


---

### setGender(String)
- setGender(gender: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the gender for the Facebook product. Possible values are
      [GENDER_MALE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#gender_male),
      [GENDER_FEMALE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#gender_female),
      [GENDER_UNISEX](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#gender_unisex), or `null`.


    **Parameters:**
    - gender - the gender to set for this product


---

### setGoogleProductCategory(String)
- setGoogleProductCategory(googleProductCategory: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the category of this product in the Google category taxonomy.

    **Parameters:**
    - googleProductCategory - Google product category


---

### setGtin(String)
- setGtin(gtin: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook GTIN of the product. If the value is longer than 70 characters it is truncated.

    **Parameters:**
    - gtin - Facebook GTIN, up to 70 characters


---

### setImageLinks(List)
- setImageLinks(imageLinks: [List](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.List.md)): void
  - : Sets the list of URLs of images to show in Facebook for the product.

    **Parameters:**
    - imageLinks - links to the product images


---

### setItemGroupID(String)
- setItemGroupID(itemGroupID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the ID of the Facebook item group for the product, that is, its master product.

    **Parameters:**
    - itemGroupID - ID of Facebook item group


---

### setLink(URL)
- setLink(link: [URL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.web.URL.md)): void
  - : Sets the URL of the Demandware storefront link to the product.

    **Parameters:**
    - link - Demandware storefront link to the product


---

### setMaterial(String)
- setMaterial(material: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook material value label of the product. If the value is longer than 200 characters it is
      truncated.


    **Parameters:**
    - material - Facebook material value label, up to 200 characters


---

### setMpn(String)
- setMpn(mpn: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook MPN of the product. If the value is longer than 70 characters it is truncated.

    **Parameters:**
    - mpn - Facebook MPN, up to 70 characters


---

### setPattern(String)
- setPattern(pattern: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook pattern value label of the product. If the value is longer than 100 characters it is truncated.

    **Parameters:**
    - pattern - Facebook pattern value label, up to 100 characters


---

### setPrice(Money)
- setPrice(price: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void
  - : Sets the price to show in Facebook for the product.

    **Parameters:**
    - price - Facebook price


---

### setProductType(String)
- setProductType(productType: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook product type. If the value is longer than 750 characters it is truncated.

    **Parameters:**
    - productType - Facebook product type, up to 750 characters


---

### setSalePrice(Money)
- setSalePrice(salePrice: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): void
  - : Sets the sale price to show in Facebook for the product.

    **Parameters:**
    - salePrice - Facebook sale price


---

### setSalePriceEffectiveDateEnd(Date)
- setSalePriceEffectiveDateEnd(salePriceEffectiveDateEnd: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)): void
  - : Sets the end date of the Facebook sale price of the product.

    **Parameters:**
    - salePriceEffectiveDateEnd - end date of Facebook sale price


---

### setSalePriceEffectiveDateStart(Date)
- setSalePriceEffectiveDateStart(salePriceEffectiveDateStart: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)): void
  - : Sets the start date of the Facebook sale price of the product.

    **Parameters:**
    - salePriceEffectiveDateStart - start date of Facebook sale price


---

### setShippingHeight(Number)
- setShippingHeight(shippingHeight: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the shipping height of the product. If the value is negative it is truncated to 0.

    **Parameters:**
    - shippingHeight - shipping height, may not be negative

    **See Also:**
    - [setShippingLength(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippinglengthnumber)
    - [setShippingWidth(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingwidthnumber)
    - [setShippingSizeUnit(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingsizeunitstring)


---

### setShippingLength(Number)
- setShippingLength(shippingLength: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the shipping length of the product. If the value is negative it is truncated to 0.

    **Parameters:**
    - shippingLength - shipping length, may not be negative

    **See Also:**
    - [setShippingWidth(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingwidthnumber)
    - [setShippingHeight(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingheightnumber)
    - [setShippingSizeUnit(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingsizeunitstring)


---

### setShippingSizeUnit(String)
- setShippingSizeUnit(shippingSizeUnit: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the shipping size unit of the product.

    **Parameters:**
    - shippingSizeUnit - shipping size unit

    **See Also:**
    - [setShippingLength(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippinglengthnumber)
    - [setShippingWidth(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingwidthnumber)
    - [setShippingHeight(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingheightnumber)


---

### setShippingWeight(Quantity)
- setShippingWeight(shippingWeight: [Quantity](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Quantity.md)): void
  - : Sets the shipping weight for the product. Possible unit values are
      [SHIPPING_WEIGHT_UNIT_LB](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#shipping_weight_unit_lb),
      [SHIPPING_WEIGHT_UNIT_OZ](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#shipping_weight_unit_oz),
      [SHIPPING_WEIGHT_UNIT_G](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#shipping_weight_unit_g), or
      [SHIPPING_WEIGHT_UNIT_KG](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#shipping_weight_unit_kg).


    **Parameters:**
    - shippingWeight - product shipping weight


---

### setShippingWidth(Number)
- setShippingWidth(shippingWidth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)): void
  - : Sets the shipping width of the product. If the value is negative it is truncated to 0.

    **Parameters:**
    - shippingWidth - shipping width, may not be negative

    **See Also:**
    - [setShippingLength(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippinglengthnumber)
    - [setShippingHeight(Number)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingheightnumber)
    - [setShippingSizeUnit(String)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.facebook.FacebookProduct.md#setshippingsizeunitstring)


---

### setSize(String)
- setSize(size: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the Facebook size value label of the product. If the value is longer than 100 characters it is truncated.

    **Parameters:**
    - size - Facebook size value label, up to 100 characters


---

### setTitle(String)
- setTitle(title: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void
  - : Sets the title of the Facebook product. If the value is longer than 100 characters it is truncated.

    **Parameters:**
    - title - product title, up to 100 characters


---


