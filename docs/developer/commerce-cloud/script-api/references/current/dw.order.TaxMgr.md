---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3f1c48117262301d22031211b44b48e889220fb2d601f45ff7d22677dfe2e13
title: Class TaxMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.order.TaxMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a006c875b6b9e4f8920543bfcd20936a69e8f460eda77023df79f86eb8ac8a2
products:
  - B2C Commerce
---

# Class TaxMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.order.TaxMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md)

Provides methods to access the tax table.


## Constant Summary

| Constant | Description |
| --- | --- |
| [TAX_POLICY_GROSS](#tax_policy_gross): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0 | Constant representing the gross taxation policy. |
| [TAX_POLICY_NET](#tax_policy_net): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1 | Constant representing the net taxation policy. |

## Property Summary

| Property | Description |
| --- | --- |
| [customRateTaxClassID](#customratetaxclassid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the tax class that represents items with a custom tax rate. |
| [defaultTaxClassID](#defaulttaxclassid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the default tax class defined for the site. |
| [defaultTaxJurisdictionID](#defaulttaxjurisdictionid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the default tax jurisdiction defined for the site. |
| [taxExemptTaxClassID](#taxexempttaxclassid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the ID of the tax class that represents tax exempt items. |
| [taxationPolicy](#taxationpolicy): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)` | Returns the taxation policy (net/gross) configured for the current site. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| static [applyExternalTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#applyexternaltaxbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)) | Applies externally set tax rates to the given [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md). |
| static [applyTax](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#applytaxbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)) | Applies tax to the given [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) using the platform's tax hook dispatch logic. |
| static [getCustomRateTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#getcustomratetaxclassid)() | Returns the ID of the tax class that represents items with a custom tax rate. |
| static [getDefaultTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#getdefaulttaxclassid)() | Returns the ID of the default tax class defined for the site. |
| static [getDefaultTaxJurisdictionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#getdefaulttaxjurisdictionid)() | Returns the ID of the default tax jurisdiction defined for the site. |
| static [getTaxExemptTaxClassID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#gettaxexempttaxclassid)() | Returns the ID of the tax class that represents tax exempt items. |
| static [getTaxJurisdictionID](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#gettaxjurisdictionidshippinglocation)([ShippingLocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLocation.md)) | Returns the ID of the tax jurisdiction for the specified address. |
| static [getTaxRate](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#gettaxratestring-string)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)) | Returns the tax rate defined for the specified combination of tax class and tax jurisdiction. |
| static [getTaxationPolicy](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#gettaxationpolicy)() | Returns the taxation policy (net/gross) configured for the current site. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### TAX_POLICY_GROSS

- TAX_POLICY_GROSS: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 0
  - : Constant representing the gross taxation policy.


---

### TAX_POLICY_NET

- TAX_POLICY_NET: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) = 1
  - : Constant representing the net taxation policy.


---

## Property Details

### customRateTaxClassID
- customRateTaxClassID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the tax class that represents items with a custom tax rate. The standard order calculation
      process assumes that such line items are initialized with a tax rate and a being ignored during the tax rate
      lookup sequence of the calculation process.
      
      
      Note that this tax class does not appear in the Business Manager tax module.



---

### defaultTaxClassID
- defaultTaxClassID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the default tax class defined for the site. This class might be used in case a product or
      service does not define a tax class. 
      
      If no default tax class is defined, the method returns null.



---

### defaultTaxJurisdictionID
- defaultTaxJurisdictionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the default tax jurisdiction defined for the site. This jurisdiction might be used in case no
      jurisdiction is defined for a specific address. 
      
      If no default tax jurisdiction is defined, this method returns null.



---

### taxExemptTaxClassID
- taxExemptTaxClassID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the ID of the tax class that represents tax exempt items. The tax manager will return a tax rate of 0.0
      for this tax class.
      
      
      Note that this tax class does not appear in the Business Manager tax module.



---

### taxationPolicy
- taxationPolicy: [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md) `(read-only)`
  - : Returns the taxation policy (net/gross) configured for the current site.

    **See Also:**
    - [TAX_POLICY_GROSS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#tax_policy_gross)
    - [TAX_POLICY_NET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#tax_policy_net)


---

## Method Details

### applyExternalTax(Basket)
- static applyExternalTax(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): void
  - : Applies externally set tax rates to the given [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md). Only use when
      [LineItemCtnr.isExternallyTaxed()](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.LineItemCtnr.md#isexternallytaxed) returns true. Note: a basket can only be created in EXTERNAL
      tax mode using SCAPI.
      
      
      Typical usage in tax calculation:
      
      
      ```
         var TaxMgr = require('dw/order/TaxMgr');
      
         calculateTaxes: function () {
            Basket basket = BasketMgr.getCurrentBasket();
            if ( basket.isExternallyTaxed() )
            {
               TaxMgr.applyExternalTaxation( basket );
            }
            else
            {
               // calculation with tax tables or customization
            }
         }
      ```


    **Parameters:**
    - basket - apply external taxation to this basket


---

### applyTax(Basket)
- static applyTax(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): void
  - : Applies tax to the given [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md) using the platform's tax hook dispatch logic.
      
      
      This method is intended for use in custom `dw.order.calculate` hook implementations (e.g., in SFRA or
      SiteGenesis) that override the default basket calculation. Calling this method instead of directly invoking
      `dw.order.calculateTax` ensures that Commerce App tax providers registered via
      `sfcc.app.tax.calculate` are invoked when available, with automatic fallback to the legacy
      `dw.order.calculateTax` hook or the platform default tax calculation.
      
      
      
      
      **WARNING:** Do NOT call this method from within a `dw.order.calculateTax` hook
      implementation, as this will cause infinite recursion. This method is designed to be called from
      `dw.order.calculate` hooks only.
      
      
      
      
      The dispatch precedence is:
      
      1. `sfcc.app.tax.calculate`— if a Commerce App tax provider is installed and the feature is   enabled.
      2. `dw.order.calculateTax`— if registered by the storefront.
      3. Platform default tax calculation — using the site's tax tables.
      
      
      
      
      
      **Typical usage in a custom `dw.order.calculate` hook:**
      
      
      
      
      ```
      var TaxMgr = require('dw/order/TaxMgr');
      
      exports.calculate = function (basket) {
          // ... product prices, promotions, shipping ...
          TaxMgr.applyTax(basket);
          basket.updateTotals();
      };
      ```


    **Parameters:**
    - basket - the basket for which tax should be calculated.


---

### getCustomRateTaxClassID()
- static getCustomRateTaxClassID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the tax class that represents items with a custom tax rate. The standard order calculation
      process assumes that such line items are initialized with a tax rate and a being ignored during the tax rate
      lookup sequence of the calculation process.
      
      
      Note that this tax class does not appear in the Business Manager tax module.



---

### getDefaultTaxClassID()
- static getDefaultTaxClassID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the default tax class defined for the site. This class might be used in case a product or
      service does not define a tax class. 
      
      If no default tax class is defined, the method returns null.


    **Returns:**
    - the ID of the default tax class defined for the site or null.


---

### getDefaultTaxJurisdictionID()
- static getDefaultTaxJurisdictionID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the default tax jurisdiction defined for the site. This jurisdiction might be used in case no
      jurisdiction is defined for a specific address. 
      
      If no default tax jurisdiction is defined, this method returns null.


    **Returns:**
    - the ID of the default tax jurisdiction defined for the site or null.


---

### getTaxExemptTaxClassID()
- static getTaxExemptTaxClassID(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the tax class that represents tax exempt items. The tax manager will return a tax rate of 0.0
      for this tax class.
      
      
      Note that this tax class does not appear in the Business Manager tax module.



---

### getTaxJurisdictionID(ShippingLocation)
- static getTaxJurisdictionID(location: [ShippingLocation](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.ShippingLocation.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the ID of the tax jurisdiction for the specified address. If no tax jurisdiction defined for the site
      matches the specified address, this method returns null.


    **Parameters:**
    - location - The shipping location

    **Returns:**
    - the ID of the tax jurisdiction for the specified address or null.


---

### getTaxRate(String, String)
- static getTaxRate(taxClassID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), taxJurisdictionID: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the tax rate defined for the specified combination of tax class and tax jurisdiction. 
      
      Method returns null if no tax rate is defined. 
      
      Method returns 0.0 of 'nontaxable' tax rate is specified (see method 'getNontaxableTaxClassID'.


    **Parameters:**
    - taxClassID - ID of the tax class
    - taxJurisdictionID - ID of tax jusrisdiction

    **Returns:**
    - the tax rate defined for the specified combination of tax class and tax jurisdiction.


---

### getTaxationPolicy()
- static getTaxationPolicy(): [Number](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Number.md)
  - : Returns the taxation policy (net/gross) configured for the current site.

    **Returns:**
    - Taxation policy configured for current site

    **See Also:**
    - [TAX_POLICY_GROSS](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#tax_policy_gross)
    - [TAX_POLICY_NET](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.TaxMgr.md#tax_policy_net)


---


