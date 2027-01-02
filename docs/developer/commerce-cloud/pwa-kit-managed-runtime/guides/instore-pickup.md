---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56b6a74cde48280fb3c50051cf5825c6741d717d0b19c834786e2fab1306899d
title: Expand Shopping Options with In-Store Pickup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/instore-pickup.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/instore-pickup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd626276180cbdc8579add3af2e85c73fbd9b5f153e4a0e990cd8d06b5430b66
products:
  - B2C Commerce
---
# Expand Shopping Options with In-Store Pickup

Shop by store and provide in-store pickup for online orders in your composable storefront app by using PWA Kit 3.11 and later from the [Retail React app template](https://pwa-kit.mobify-storefront.com/). Adding an option for shoppers to pick up their orders from a store boosts the store’s sales and provides more flexibility to shoppers.

In-store pickup depends on the Shop the Store feature, which enables refining search results for a specific store. Shoppers can refine search results and category-browse through the In Stock checkbox on the Product Listing Page (PLP). For more information, see [Shop the Store](https://help.salesforce.com/s/articleView?id=cc.b2c_shop_the_store.htm&type=5) in _Salesforce Help_.

## Prerequisites

- Set up a store locator. See [Boost In-Store Sales with Store Locator](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/store-locator.html).
- Set up a store with an inventory list and enable Shop the Store. See [Enable Shop the Store](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_shop_the_store.htm&type=5) in _Salesforce Help_.
- Build your site with:
  - The [Retail React app template](https://pwa-kit.mobify-storefront.com/)
  - Retail React App version 7.0 or later
  - Commerce SDK React version 3.4.0 or later

## Implement In-Store Pickup in Your App

1. Ensure you have the necessary custom attributes. See [In-Store Pickup Attribute Reference](#in-store-pickup-attribute-reference).
2. In your cloned [pwa-kit GitHub repository](https://github.com/SalesforceCommerceCloud/pwa-kit/), enable store locator in [config/default.js](https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/packages/template-retail-react-app/config/default.js) by setting the `storeLocatorEnabled` value to `true` if you haven't already.

```
   module.exports = {
    app: {
        ...
        storeLocatorEnabled: true
    },
```

3. Enable in-store pickup.
   - In Business Manager, click App Launcher, and then select **Merchant Tools > Ordering > Shipping Methods**.
   - Under Store Pick Up, click **Store Pickup Enabled**.

## In-Store Pickup Attribute Reference

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


### Custom Attributes

Set up these custom attributes for the in-store pickup feature.

#### ShippingMethod: `storePickupEnabled`

- Type: boolean
- Custom attribute definition in `system-objecttype-extensions.xml`: [storePickupEnabled](https://github.com/SalesforceCommerceCloud/storefrontdata/blob/master/demo_data_sfra/meta/system-objecttype-extensions.xml#L4226)
- Description: The `storePickupEnabled` attribute determines whether the shipping method appears as an in-store shipping method.

#### Shipment: `fromStoreId`

- Type: string
- Custom attribute definition in `system-objecttype-extensions.xml`: [fromStoreId](https://github.com/SalesforceCommerceCloud/storefrontdata/blob/master/demo_data_sfra/meta/system-objecttype-extensions.xml#L4158)
- Description: The `fromStoreId` attribute is used to store an ID reference to a given Store object on a shipment level.

### System Attributes

System attributes are part of your B2C Commerce instance. They don't require any setup.

#### Store: `inventoryListID`

- Type: string
- Description: Use this field to store an ID reference to a store’s associated inventory list (or external inventory ID when using an API). This field is the inventory list used to determine product availability. Upon adding it to cart, it will also be associated with the ProductLineItem via the `productInventoryListID` field. Note that this system field is different than the custom attribute with the same name but different capitalization: `inventoryListId`.
