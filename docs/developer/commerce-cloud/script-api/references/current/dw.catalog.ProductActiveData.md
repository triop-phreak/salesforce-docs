---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd8a9a713ab6bca146321f39b80f5cc048f6ae418c1f16a4cce857026ad7e0f9
title: Class ProductActiveData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.catalog.ProductActiveData.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7885edcd35aade80678b554529e0e3403cfffd70af6c29eeb2691205e82c8e74
products:
  - B2C Commerce
---

# Class ProductActiveData

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.object.PersistentObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md)
    - [dw.object.ExtensibleObject](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md)
      - [dw.object.ActiveData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ActiveData.md)
        - [dw.catalog.ProductActiveData](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md)

Represents the active data for a [Product](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.Product.md) in Commerce Cloud Digital.


## Property Summary

| Property | Description |
| --- | --- |
| [availableDate](#availabledate): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)` | Returns the date the product became available on the site, or  `null` if none has been set. |
| [avgGrossMarginPercentDay](#avggrossmarginpercentday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average gross margin percentage of the product,  over the most recent day for the site, or `null`  if none has been set or the value is no longer valid. |
| [avgGrossMarginPercentMonth](#avggrossmarginpercentmonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average gross margin percentage of the product,  over the most recent 30 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [avgGrossMarginPercentWeek](#avggrossmarginpercentweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average gross margin percentage of the product,  over the most recent 7 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [avgGrossMarginPercentYear](#avggrossmarginpercentyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average gross margin percentage of the product,  over the most recent 365 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [avgGrossMarginValueDay](#avggrossmarginvalueday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average gross margin value of the product,  over the most recent day for the site, or `null`  if none has been set or the value is no longer valid. |
| [avgGrossMarginValueMonth](#avggrossmarginvaluemonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average gross margin value of the product,  over the most recent 30 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [avgGrossMarginValueWeek](#avggrossmarginvalueweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average gross margin value of the product,  over the most recent 7 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [avgGrossMarginValueYear](#avggrossmarginvalueyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average gross margin value of the product,  over the most recent 365 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [avgSalesPriceDay](#avgsalespriceday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average sales price for the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [avgSalesPriceMonth](#avgsalespricemonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average sales price for the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [avgSalesPriceWeek](#avgsalespriceweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average sales price for the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [avgSalesPriceYear](#avgsalespriceyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the average sales price for the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [conversionDay](#conversionday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the conversion rate of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [conversionMonth](#conversionmonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the conversion rate of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [conversionWeek](#conversionweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the conversion rate of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [conversionYear](#conversionyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the conversion rate of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [costPrice](#costprice): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the cost price for the product for the site,  or `null` if none has been set or the value is no longer valid. |
| [daysAvailable](#daysavailable): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of days the product has been available on the site. |
| [impressionsDay](#impressionsday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the impressions of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [impressionsMonth](#impressionsmonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the impressions of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [impressionsWeek](#impressionsweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the impressions of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [impressionsYear](#impressionsyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the impressions of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [lookToBookRatioDay](#looktobookratioday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the look to book ratio of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [lookToBookRatioMonth](#looktobookratiomonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the look to book ratio of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [lookToBookRatioWeek](#looktobookratioweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the look to book ratio of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [lookToBookRatioYear](#looktobookratioyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the look to book ratio of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [ordersDay](#ordersday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of orders containing the product, over the most  recent day for the site, or `null` if none has been set  or the value is no longer valid. |
| [ordersMonth](#ordersmonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of orders containing the product, over the most  recent 30 days for the site, or `null` if none has been set  or the value is no longer valid. |
| [ordersWeek](#ordersweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of orders containing the product, over the most  recent 7 days for the site, or `null` if none has been set  or the value is no longer valid. |
| [ordersYear](#ordersyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the number of orders containing the product, over the most  recent 365 days for the site, or `null` if none has been set  or the value is no longer valid. |
| [returnRate](#returnrate): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the return rate for the product for the site,  or `null` if none has been set or the value is no longer valid. |
| [revenueDay](#revenueday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the revenue of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [revenueMonth](#revenuemonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the revenue of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [revenueWeek](#revenueweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the revenue of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [revenueYear](#revenueyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the revenue of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [salesVelocityDay](#salesvelocityday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the sales velocity of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [salesVelocityMonth](#salesvelocitymonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the sales velocity of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [salesVelocityWeek](#salesvelocityweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the sales velocity of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [salesVelocityYear](#salesvelocityyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the sales velocity of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [unitsDay](#unitsday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the units of the product ordered over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [unitsMonth](#unitsmonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the units of the product ordered over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [unitsWeek](#unitsweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the units of the product ordered over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [unitsYear](#unitsyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the units of the product ordered over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [viewsDay](#viewsday): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the views of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [viewsMonth](#viewsmonth): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the views of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [viewsWeek](#viewsweek): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the views of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [viewsYear](#viewsyear): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the views of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getAvailableDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavailabledate)() | Returns the date the product became available on the site, or  `null` if none has been set. |
| [getAvgGrossMarginPercentDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavggrossmarginpercentday)() | Returns the average gross margin percentage of the product,  over the most recent day for the site, or `null`  if none has been set or the value is no longer valid. |
| [getAvgGrossMarginPercentMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavggrossmarginpercentmonth)() | Returns the average gross margin percentage of the product,  over the most recent 30 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [getAvgGrossMarginPercentWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavggrossmarginpercentweek)() | Returns the average gross margin percentage of the product,  over the most recent 7 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [getAvgGrossMarginPercentYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavggrossmarginpercentyear)() | Returns the average gross margin percentage of the product,  over the most recent 365 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [getAvgGrossMarginValueDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavggrossmarginvalueday)() | Returns the average gross margin value of the product,  over the most recent day for the site, or `null`  if none has been set or the value is no longer valid. |
| [getAvgGrossMarginValueMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavggrossmarginvaluemonth)() | Returns the average gross margin value of the product,  over the most recent 30 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [getAvgGrossMarginValueWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavggrossmarginvalueweek)() | Returns the average gross margin value of the product,  over the most recent 7 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [getAvgGrossMarginValueYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavggrossmarginvalueyear)() | Returns the average gross margin value of the product,  over the most recent 365 days for the site, or `null`  if none has been set or the value is no longer valid. |
| [getAvgSalesPriceDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavgsalespriceday)() | Returns the average sales price for the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getAvgSalesPriceMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavgsalespricemonth)() | Returns the average sales price for the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getAvgSalesPriceWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavgsalespriceweek)() | Returns the average sales price for the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getAvgSalesPriceYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavgsalespriceyear)() | Returns the average sales price for the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getConversionDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getconversionday)() | Returns the conversion rate of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getConversionMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getconversionmonth)() | Returns the conversion rate of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getConversionWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getconversionweek)() | Returns the conversion rate of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getConversionYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getconversionyear)() | Returns the conversion rate of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getCostPrice](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getcostprice)() | Returns the cost price for the product for the site,  or `null` if none has been set or the value is no longer valid. |
| [getDaysAvailable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getdaysavailable)() | Returns the number of days the product has been available on the site. |
| [getImpressionsDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getimpressionsday)() | Returns the impressions of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getImpressionsMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getimpressionsmonth)() | Returns the impressions of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getImpressionsWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getimpressionsweek)() | Returns the impressions of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getImpressionsYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getimpressionsyear)() | Returns the impressions of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getLookToBookRatioDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getlooktobookratioday)() | Returns the look to book ratio of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getLookToBookRatioMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getlooktobookratiomonth)() | Returns the look to book ratio of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getLookToBookRatioWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getlooktobookratioweek)() | Returns the look to book ratio of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getLookToBookRatioYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getlooktobookratioyear)() | Returns the look to book ratio of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getOrdersDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getordersday)() | Returns the number of orders containing the product, over the most  recent day for the site, or `null` if none has been set  or the value is no longer valid. |
| [getOrdersMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getordersmonth)() | Returns the number of orders containing the product, over the most  recent 30 days for the site, or `null` if none has been set  or the value is no longer valid. |
| [getOrdersWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getordersweek)() | Returns the number of orders containing the product, over the most  recent 7 days for the site, or `null` if none has been set  or the value is no longer valid. |
| [getOrdersYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getordersyear)() | Returns the number of orders containing the product, over the most  recent 365 days for the site, or `null` if none has been set  or the value is no longer valid. |
| [getReturnRate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getreturnrate)() | Returns the return rate for the product for the site,  or `null` if none has been set or the value is no longer valid. |
| [getRevenueDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getrevenueday)() | Returns the revenue of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getRevenueMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getrevenuemonth)() | Returns the revenue of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getRevenueWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getrevenueweek)() | Returns the revenue of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getRevenueYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getrevenueyear)() | Returns the revenue of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getSalesVelocityDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getsalesvelocityday)() | Returns the sales velocity of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getSalesVelocityMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getsalesvelocitymonth)() | Returns the sales velocity of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getSalesVelocityWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getsalesvelocityweek)() | Returns the sales velocity of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getSalesVelocityYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getsalesvelocityyear)() | Returns the sales velocity of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getUnitsDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getunitsday)() | Returns the units of the product ordered over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getUnitsMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getunitsmonth)() | Returns the units of the product ordered over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getUnitsWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getunitsweek)() | Returns the units of the product ordered over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getUnitsYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getunitsyear)() | Returns the units of the product ordered over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getViewsDay](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getviewsday)() | Returns the views of the product, over the most recent day  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getViewsMonth](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getviewsmonth)() | Returns the views of the product, over the most recent 30 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getViewsWeek](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getviewsweek)() | Returns the views of the product, over the most recent 7 days  for the site, or `null` if none has been set or the value  is no longer valid. |
| [getViewsYear](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getviewsyear)() | Returns the views of the product, over the most recent 365 days  for the site, or `null` if none has been set or the value  is no longer valid. |

### Methods inherited from class ActiveData

[getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ActiveData.md#getcustom), [isEmpty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ActiveData.md#isempty)
### Methods inherited from class ExtensibleObject

[describe](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#describe), [getCustom](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.ExtensibleObject.md#getcustom)
### Methods inherited from class PersistentObject

[getCreationDate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getcreationdate), [getLastModified](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getlastmodified), [getUUID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.object.PersistentObject.md#getuuid)
### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### availableDate
- availableDate: [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md) `(read-only)`
  - : Returns the date the product became available on the site, or
      `null` if none has been set.



---

### avgGrossMarginPercentDay
- avgGrossMarginPercentDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average gross margin percentage of the product,
      over the most recent day for the site, or `null`
      if none has been set or the value is no longer valid.



---

### avgGrossMarginPercentMonth
- avgGrossMarginPercentMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average gross margin percentage of the product,
      over the most recent 30 days for the site, or `null`
      if none has been set or the value is no longer valid.



---

### avgGrossMarginPercentWeek
- avgGrossMarginPercentWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average gross margin percentage of the product,
      over the most recent 7 days for the site, or `null`
      if none has been set or the value is no longer valid.



---

### avgGrossMarginPercentYear
- avgGrossMarginPercentYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average gross margin percentage of the product,
      over the most recent 365 days for the site, or `null`
      if none has been set or the value is no longer valid.



---

### avgGrossMarginValueDay
- avgGrossMarginValueDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average gross margin value of the product,
      over the most recent day for the site, or `null`
      if none has been set or the value is no longer valid.



---

### avgGrossMarginValueMonth
- avgGrossMarginValueMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average gross margin value of the product,
      over the most recent 30 days for the site, or `null`
      if none has been set or the value is no longer valid.



---

### avgGrossMarginValueWeek
- avgGrossMarginValueWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average gross margin value of the product,
      over the most recent 7 days for the site, or `null`
      if none has been set or the value is no longer valid.



---

### avgGrossMarginValueYear
- avgGrossMarginValueYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average gross margin value of the product,
      over the most recent 365 days for the site, or `null`
      if none has been set or the value is no longer valid.



---

### avgSalesPriceDay
- avgSalesPriceDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average sales price for the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### avgSalesPriceMonth
- avgSalesPriceMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average sales price for the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### avgSalesPriceWeek
- avgSalesPriceWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average sales price for the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### avgSalesPriceYear
- avgSalesPriceYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the average sales price for the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### conversionDay
- conversionDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the conversion rate of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### conversionMonth
- conversionMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the conversion rate of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### conversionWeek
- conversionWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the conversion rate of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### conversionYear
- conversionYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the conversion rate of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### costPrice
- costPrice: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the cost price for the product for the site,
      or `null` if none has been set or the value is no longer valid.



---

### daysAvailable
- daysAvailable: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of days the product has been available on the site.
      The number is calculated based on the current date and the date the
      product became available on the site, or if that date has not been set,
      the date the product was created in the system.


    **See Also:**
    - [getAvailableDate()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavailabledate)


---

### impressionsDay
- impressionsDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the impressions of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### impressionsMonth
- impressionsMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the impressions of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### impressionsWeek
- impressionsWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the impressions of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### impressionsYear
- impressionsYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the impressions of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### lookToBookRatioDay
- lookToBookRatioDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the look to book ratio of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### lookToBookRatioMonth
- lookToBookRatioMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the look to book ratio of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### lookToBookRatioWeek
- lookToBookRatioWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the look to book ratio of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### lookToBookRatioYear
- lookToBookRatioYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the look to book ratio of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### ordersDay
- ordersDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of orders containing the product, over the most
      recent day for the site, or `null` if none has been set
      or the value is no longer valid.



---

### ordersMonth
- ordersMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of orders containing the product, over the most
      recent 30 days for the site, or `null` if none has been set
      or the value is no longer valid.



---

### ordersWeek
- ordersWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of orders containing the product, over the most
      recent 7 days for the site, or `null` if none has been set
      or the value is no longer valid.



---

### ordersYear
- ordersYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the number of orders containing the product, over the most
      recent 365 days for the site, or `null` if none has been set
      or the value is no longer valid.



---

### returnRate
- returnRate: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the return rate for the product for the site,
      or `null` if none has been set or the value is no longer valid.



---

### revenueDay
- revenueDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the revenue of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### revenueMonth
- revenueMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the revenue of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### revenueWeek
- revenueWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the revenue of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### revenueYear
- revenueYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the revenue of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### salesVelocityDay
- salesVelocityDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the sales velocity of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### salesVelocityMonth
- salesVelocityMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the sales velocity of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### salesVelocityWeek
- salesVelocityWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the sales velocity of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### salesVelocityYear
- salesVelocityYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the sales velocity of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### unitsDay
- unitsDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the units of the product ordered over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### unitsMonth
- unitsMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the units of the product ordered over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### unitsWeek
- unitsWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the units of the product ordered over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### unitsYear
- unitsYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the units of the product ordered over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### viewsDay
- viewsDay: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the views of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### viewsMonth
- viewsMonth: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the views of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### viewsWeek
- viewsWeek: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the views of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

### viewsYear
- viewsYear: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the views of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.



---

## Method Details

### getAvailableDate()
- getAvailableDate(): [Date](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Date.md)
  - : Returns the date the product became available on the site, or
      `null` if none has been set.


    **Returns:**
    - the date the product became available.


---

### getAvgGrossMarginPercentDay()
- getAvgGrossMarginPercentDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average gross margin percentage of the product,
      over the most recent day for the site, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average gross margin percentage over the last day.


---

### getAvgGrossMarginPercentMonth()
- getAvgGrossMarginPercentMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average gross margin percentage of the product,
      over the most recent 30 days for the site, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average gross margin percentage over the last 30 days.


---

### getAvgGrossMarginPercentWeek()
- getAvgGrossMarginPercentWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average gross margin percentage of the product,
      over the most recent 7 days for the site, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average gross margin percentage over the last 7 days.


---

### getAvgGrossMarginPercentYear()
- getAvgGrossMarginPercentYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average gross margin percentage of the product,
      over the most recent 365 days for the site, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average gross margin percentage over the last 365 days.


---

### getAvgGrossMarginValueDay()
- getAvgGrossMarginValueDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average gross margin value of the product,
      over the most recent day for the site, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average gross margin value over the last day.


---

### getAvgGrossMarginValueMonth()
- getAvgGrossMarginValueMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average gross margin value of the product,
      over the most recent 30 days for the site, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average gross margin value over the last 30 days.


---

### getAvgGrossMarginValueWeek()
- getAvgGrossMarginValueWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average gross margin value of the product,
      over the most recent 7 days for the site, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average gross margin value over the last 7 days.


---

### getAvgGrossMarginValueYear()
- getAvgGrossMarginValueYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average gross margin value of the product,
      over the most recent 365 days for the site, or `null`
      if none has been set or the value is no longer valid.


    **Returns:**
    - the average gross margin value over the last 365 days.


---

### getAvgSalesPriceDay()
- getAvgSalesPriceDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average sales price for the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the average sales price over the last day.


---

### getAvgSalesPriceMonth()
- getAvgSalesPriceMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average sales price for the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the average sales price over the last 30 days.


---

### getAvgSalesPriceWeek()
- getAvgSalesPriceWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average sales price for the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the average sales price over the last 7 days.


---

### getAvgSalesPriceYear()
- getAvgSalesPriceYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the average sales price for the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the average sales price over the last 365 days.


---

### getConversionDay()
- getConversionDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the conversion rate of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the conversion over the last day.


---

### getConversionMonth()
- getConversionMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the conversion rate of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the conversion over the last 30 days.


---

### getConversionWeek()
- getConversionWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the conversion rate of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the conversion over the last 7 days.


---

### getConversionYear()
- getConversionYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the conversion rate of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the conversion over the last 365 days.


---

### getCostPrice()
- getCostPrice(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the cost price for the product for the site,
      or `null` if none has been set or the value is no longer valid.


    **Returns:**
    - the cost price.


---

### getDaysAvailable()
- getDaysAvailable(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of days the product has been available on the site.
      The number is calculated based on the current date and the date the
      product became available on the site, or if that date has not been set,
      the date the product was created in the system.


    **Returns:**
    - the age in days.

    **See Also:**
    - [getAvailableDate()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.catalog.ProductActiveData.md#getavailabledate)


---

### getImpressionsDay()
- getImpressionsDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the impressions of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the impressions over the last day.


---

### getImpressionsMonth()
- getImpressionsMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the impressions of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the impressions over the last 30 days.


---

### getImpressionsWeek()
- getImpressionsWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the impressions of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the impressions over the last 7 days.


---

### getImpressionsYear()
- getImpressionsYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the impressions of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the impressions over the last 365 days.


---

### getLookToBookRatioDay()
- getLookToBookRatioDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the look to book ratio of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the look to book ratio over the last day.


---

### getLookToBookRatioMonth()
- getLookToBookRatioMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the look to book ratio of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the look to book ratio over the last 30 days.


---

### getLookToBookRatioWeek()
- getLookToBookRatioWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the look to book ratio of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the look to book ratio over the last 7 days.


---

### getLookToBookRatioYear()
- getLookToBookRatioYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the look to book ratio of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the look to book ratio over the last 365 days.


---

### getOrdersDay()
- getOrdersDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of orders containing the product, over the most
      recent day for the site, or `null` if none has been set
      or the value is no longer valid.


    **Returns:**
    - the orders over the last day.


---

### getOrdersMonth()
- getOrdersMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of orders containing the product, over the most
      recent 30 days for the site, or `null` if none has been set
      or the value is no longer valid.


    **Returns:**
    - the orders over the last 30 days.


---

### getOrdersWeek()
- getOrdersWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of orders containing the product, over the most
      recent 7 days for the site, or `null` if none has been set
      or the value is no longer valid.


    **Returns:**
    - the orders over the last 7 days.


---

### getOrdersYear()
- getOrdersYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the number of orders containing the product, over the most
      recent 365 days for the site, or `null` if none has been set
      or the value is no longer valid.


    **Returns:**
    - the orders over the last 365 days.


---

### getReturnRate()
- getReturnRate(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the return rate for the product for the site,
      or `null` if none has been set or the value is no longer valid.


    **Returns:**
    - the return rate.


---

### getRevenueDay()
- getRevenueDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the revenue of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the revenue over the last day.


---

### getRevenueMonth()
- getRevenueMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the revenue of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the revenue over the last 30 days.


---

### getRevenueWeek()
- getRevenueWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the revenue of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the revenue over the last 7 days.


---

### getRevenueYear()
- getRevenueYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the revenue of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the revenue over the last 365 days.


---

### getSalesVelocityDay()
- getSalesVelocityDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the sales velocity of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the sales velocity over the last day.


---

### getSalesVelocityMonth()
- getSalesVelocityMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the sales velocity of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the sales velocity over the last 30 days.


---

### getSalesVelocityWeek()
- getSalesVelocityWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the sales velocity of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the sales velocity over the last 7 days.


---

### getSalesVelocityYear()
- getSalesVelocityYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the sales velocity of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the sales velocity over the last 365 days.


---

### getUnitsDay()
- getUnitsDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the units of the product ordered over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the units over the last day.


---

### getUnitsMonth()
- getUnitsMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the units of the product ordered over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the units over the last 30 days.


---

### getUnitsWeek()
- getUnitsWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the units of the product ordered over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the units over the last 7 days.


---

### getUnitsYear()
- getUnitsYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the units of the product ordered over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the units over the last 365 days.


---

### getViewsDay()
- getViewsDay(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the views of the product, over the most recent day
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the views over the last day.


---

### getViewsMonth()
- getViewsMonth(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the views of the product, over the most recent 30 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the views over the last 30 days.


---

### getViewsWeek()
- getViewsWeek(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the views of the product, over the most recent 7 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the views over the last 7 days.


---

### getViewsYear()
- getViewsYear(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the views of the product, over the most recent 365 days
      for the site, or `null` if none has been set or the value
      is no longer valid.


    **Returns:**
    - the views over the last 365 days.


---


