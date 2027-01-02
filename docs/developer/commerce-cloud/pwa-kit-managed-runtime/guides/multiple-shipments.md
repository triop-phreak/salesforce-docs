---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1fc87ba5564865f02e99baeb2ece7e1abe0f4bf3269a353fa1a822cd78a0cf7
title: Ship Products to Multiple Addresses and Stores in a Single Order
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/multiple-shipments.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/multiple-shipments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1023afb9ce3fa906a17e7b16fff6dc25dc6ad91ac8434747258375a9d2ea4ab
products:
  - B2C Commerce
---
# Ship Products to Multiple Addresses and Stores in a Single Order

With the Retail React app template in PWA Kit v3.12 and later, enable multiple shipments in one order to give shoppers greater flexibility in choosing their order fulfillment options in the cart and the checkout page. For example, a shopper can order gifts for multiple recipients with different addresses in the same order. If in-store pickup is also enabled, shoppers can choose to pick up products from different stores in the same order, in addition to specifying multiple shipping addresses. For example, a shopper can send items to themselves to the locations they're traveling to, such as a home address, a hotel, and pick up items at store locations in different cities. This feature provides convenience and a faster checkout experience by avoiding the placement of separate orders for each recipient and shipment type.

## Prerequisites

- Build your site with:
  - The [Retail React app template](https://pwa-kit.mobify-storefront.com/)
  - Retail React App version 7.1.0 or later
  - Commerce SDK React version 4.0 or later

## Implement Multiple Shipments in Your App

1. By default, the multiple shipments feature is enabled in the Retail React app template, in addition to the in-store pickup feature. If multiple shipments isn't turned on in your app, set the `multishipEnabled: true` value in [config/default.js](https://github.com/SalesforceCommerceCloud/pwa-kit/blob/develop/packages/template-retail-react-app/config/default.js). This example shows the default configuration with both multiple shipments and in-store pickup features enabled.

```
   module.exports = {
    app: {
        ...
        storeLocatorEnabled: true,
        multishipEnabled: true
    },
```

2. (Optional) If in-store pickup isn't enabled in your cloned [pwa-kit GitHub repository](https://github.com/SalesforceCommerceCloud/pwa-kit/), and you want to enable it, follow the steps in [Expand Shopping Options with In-Store Pickup](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/instore-pickup.html).

## Shipment and In-Store Pickup Options

To enable multiple options for both in-store pickup and shipments, you can enable the multiple shipment and the in-store pickup features. This table shows the shipping and pickup options you get when you enable or disable these features in all combinations.

| Multiple Shipments Enabled | In-Store Pickup Enabled | In a Single Order, Shoppers Can...                                             |
| -------------------------- | ----------------------- | ------------------------------------------------------------------------------ |
| Yes                        | Yes                     | Ship products to multiple addresses AND pick up products from multiple stores. |
| No                         | Yes                     | Ship products to one address OR pick up products from one store.               |
| Yes                        | No                      | Ship products to multiple addresses. No in-store pickup option.                |
| No                         | No                      | Ship products to one address. No in-store pickup option.                       |

## Constraints

- You can add shipments for up to 20 addresses.
