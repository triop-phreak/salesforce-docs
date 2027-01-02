---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a1bbebfee8871cefd18864d641b8bb6a4c51ca35070122018d1b22aed872fe0
title: Upgrade to Shopper Baskets V2
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/upgrade-shopper-baskets-to-v2.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/upgrade-shopper-baskets-to-v2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f02064fc1abde0b8db6e6e2c00e8d5023559da8893d51fafd03ff7fe4adff677
products:
  - B2C Commerce
---
# Upgrade to Shopper Baskets V2

Upgrade to the Shopper Baskets V2 API for basket imports for all customized template files to prevent cache inconsistencies and keep your basket data synchronized for shoppers. Shopper Baskets V2 is now the default API for imports. Shopper Baskets V1 remains the default API for all basket exports.

To use the Shopper Baskets V2 aliased hooks, make sure that your B2C Commerce instance supports the Shopper Baskets V2 API, and then update your imports from @salesforce/commerce-sdk-react.

Example:

```
// Before:
import {useShopperBasketsMutation} from '@salesforce/commerce-sdk-react'
// After:
import {useShopperBasketsV2Mutation as useShopperBasketsMutation} from '@salesforce/commerce-sdk-react'
```

## Commerce-sdk-react Package

The Shopper Basket V1 API remains the default for all basket exports. If you want to continue using the Shopper Basket V1 API for imports, you can import useShopperBasketsMutation, useBasket, and so on as usual. These imports still resolve to V1. To use the Shopper Basket V2 API, you can opt in by importing the V2 suffixed names.

## Default Retail React App Template Files

All default Retail React App template files now import V2 hooks. If your B2C Commerce instance supports the Shopper Baskets V2 API and you pull in a new template version, you’ll automatically use V2 baskets.

## Customized Retail React App Template Files

If you’ve overridden a template file, the template will use the V1 basket for imports. This setup can cause issues. Default templates will use V2 hooks backed by the shopperBaskets V2 client and key shopperBaskets V2. Customized templates will use V1 hooks backed by the shopperBaskets client and cache key shopperBaskets.

V1 and V2 use separate React Query cache keys. For example, a mutation done through V2, such as adding an item to the basket, won’t invalidate V1 query caches. This can lead to stale basket data in the user interface.

See the impacted template files.

<table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; color: #4f4f4f;">
  <thead>
    <tr style="background-color: #f4f4f4; font-weight: bold;">
      <th style="border: 1px solid #ddd; padding: 10px 15px; text-align: left;"><b>Area</b></th>
      <th style="border: 1px solid #ddd; padding: 10px 15px; text-align: left;"><b>Template Files Changed</b></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">
        Cart
      </td>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">
        <ul>
        <li>pages/cart/index.jsx</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">Checkout</td>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">
        <ul>
        <li>pages/checkout/index.jsx</li>
        <li>partials/payment.jsx</li>
        <li>partials/contact-info.jsx</li>
        <li>partials/shipping-address.jsx</li> 
        <li>partials/shipping-methods.jsx</li>
        <li>partials/shipping-method-options.jsx</li> 
        <li>partials/sf-payments-sheet.jsx</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">Product</td>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">
        <ul>
        <li>pages/product-detail/index.jsx</li>
        <li>components/product-view/index.jsx</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">
        Login/Auth
      </td>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">
        <ul>
        <li>pages/login/index.jsx</li>
        <li>pages/social-login-redirect/index.jsx</li>
        <li>hooks/use-auth-modal.js</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">Shared Hooks</td>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">
        <ul>
        <li>hooks/use-pickup-shipment.js</li>
        <li>hooks/use-shipment-operations.js</li>
        <li>hooks/use-item-shipment-management.js</li>
        <li>hooks/use-cleanup-temporary-baskets.js</li> 
        <li>hooks/use-multiship.js</li>
        </ul>
      </td>
    </tr>
    <tr>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">Components</td>
      <td style="border: 1px solid #ddd; padding: 10px 15px;">
        <ul>
        <li>components/_app/index.jsx</li>
        <li>components/promo-code/index.jsx</li>
        <li>components/bonus-product-view-modal/index.jsx</li>
        <li>components/sf-payments-express-buttons/index.jsx</li> 
        <li>pages/account/wishlist/partials/wishlist-primary-action.jsx</li>
        </ul>
      </td>
    </tr>
  </tbody>
</table>

**important:** To resolve issues, you must upgrade all basket-related files together. You can’t partially adopt V2.

If you’ve customized any template files, update the overrides to use V2 imports.

Example:

```
useShopperBasketsMutation → useShopperBasketsV2Mutation as useShopperBasketsMutation
useShippingMethodsForShipment → useShippingMethodsForShipmentV2 as useShippingMethodsForShipment
useShopperBasketsMutationHelper → useShopperBasketsV2MutationHelper as useShopperBasketsMutationHelper
```
