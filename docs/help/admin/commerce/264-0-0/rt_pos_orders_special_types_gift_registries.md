---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9b243d600b4ee2a165b51195b94a609a89daf464f54bc13770e987afcfa8841
title: Manage Gift Registries on POS App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_pos_orders_special_types_gift_registries.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_pos_orders_special_types_gift_registries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cf028290484ae42f403ed2d82491f04cb2a4aa394c9afce6ab421fa2d910931
description: Gift registries are supported in the POS app through an SPI. Using the SPI, businesses can access gift registries. Shoppers can make purchases off the registrant's list that can be noted back for the correct amount updates. Registrants can also use the store POS to return registry items in one transaction, irrespective of how many orders those items originated from
products:
  - Commerce
release: "264"
---
# Manage Gift Registries on POS App

Gift registries are supported in the POS app through an SPI. Using the SPI, businesses can access gift registries. Shoppers can make purchases off the registrant's list that can be noted back for the correct amount updates. Registrants can also use the store POS to return registry items in one transaction, irrespective of how many orders those items originated from

- Modern POS App Build: 10.2.1 or greater
- Platform Support: iPad & iPhone
- Offline Support: No
- [Omnichannel](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_omnichannel_v2_overview.htm&release=264.0.0&type=5 "Integrate shopping experiences across channels with Point of Sale's Omnichannel.") Configuration Requirements:
    - Omni V2 enabled
    - Mixed Cart enabled
    - "Take With" and "Ship to Home" enabled as omni-types
    - Multiple Shipping Addresses Per Order enabled

The Point of Sale registries feature support these functions-

- Search for registries in the POS and see a list of matches
- View the details of each registry, including the products listed
- Add registry products to cart for purchase
- Print registry details on receipts
- Record registry ID in TLogs
- Return items from a registry that originated in multiple orders

## Configure the Gift Registry SPI

Point of Sale's Gift Registry SPI supports retrieving gift registry products, searching for gift registries, and retrieving a list of products for a specific registry ID.

1. In CMS, go to **Integrations** | **Custom Connectors**.
2. Click **Create** in the upper right.
3. Under Connector Type, select "SPI."
4. Under Endpoint Name, select "GIFT\_REGISTRY."
5. Under API Endpoint, enter the common external endpoint for registry APIs (e.g., https://sample/external/endpoint/giftregistry)
6. Under Integration Type, select or enter the type of integration (e.g., "HTTP\_POST").
7. Under JSON Headers, provide the header for the API. Headers can be Content-Type or Authorization attributes i.e., clientId/password. For example:
    
    ```
    Headers:{"Content-Type":"application/json","client_id":"myClientId",
              "client_secret":"myClientSecret"}
    ```

### Gift Registry APIs

For the Gift Registry SPI, create these APIs and ensure they all have the same ending part in their URLs.

#### Return Gift Registry Product

This API retrieves a gift registry product based on the registryId and productId passed in the request. The products can then be added to the cart to initiate the NRR flow.

`/merchant/spi/sample/endpoint/giftregistry/returnRegistryItem`

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Example Request

```
{
  "gtin": "string",
  "productId": "string",
  "registryId": "string",
  "storeId": "string"
}
```

Example Response

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note For app builds 10.3.1 and greater, if the item price in the response is returned as null, Point of Sale will apply the non-receipted price (NRR) logic from the POS, as outlined in [NRR Lowest Price Calculation in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_low_price_calculation.htm&release=264.0.0&type=5 "Point of Sale calculates the lowest price based on these criteria: Store Historical Prices, Product Multi-Region Historical Prices, and Product Historical Prices. When the lowest price is found for a given number of days, that price is returned as the NRR lowest price."), factoring in the store's tax rate.

```
{
  "error": true,
  "errorCode": "INTERNAL_ERROR",
  "errorMessage": "Invalid request. Please check the request and try again.",
  "items": [
    {
      "eligibleForReturn": true,
      "externalReferenceId": "string",
      "price": 0,
      "productId": "string",
      "quantity": 0,
      "taxAmount": 0
    }
  ]
}
```

#### Search Gift Registries

This API fetches a list of gift registries from the merchant's external system based on the search criteria, allowing customers to select products from the registry to add to the order.

`/merchant/spi/sample/endpoint/giftregistry/searchRegistries`

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Example Request

```
{
  "email": "string",
  "firstName": "string",
  "lastName": "string",
  "phone": "string",
  "registryId": "string",
  "storeId": "string"
}
```

Example Response

```
{
  "error": true,
  "errorCode": "INTERNAL_ERROR",
  "errorMessage": "Invalid request. Please check the request and try again.",
  "giftRegistries": [
    {
      "coRegistrantName": "string",
      "eventDate": 0,
      "eventType": "string",
      "firstName": "string",
      "imageUrl": "string",
      "lastName": "string",
      "registryId": "string",
      "state": "string"
    }
  ]
}
```

#### Retrieve Products of Specific Registry ID

This API retrieves a list of products of a registry ID.

`/merchant/spi/sample/endpoint/giftregistry/{identifier}`

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

Example Response

```
{
  "coRegistrantName": "string",
  "error": true,
  "errorCode": "INTERNAL_ERROR",
  "errorMessage": "Invalid request. Please check the request and try again.",
  "eventDate": 0,
  "eventType": "string",
  "firstName": "string",
  "lastName": "string",
  "postEventAddress": {
    "addressLine1": "string",
    "addressLine2": "string",
    "city": "string",
    "countryCode": "string",
    "emailAddress": "string",
    "firstName": "string",
    "lastName": "string",
    "phone": "string",
    "postalCode": "string",
    "state": "string",
    "storeId": "string"
  },
  "preEventAddress": {
    "addressLine1": "string",
    "addressLine2": "string",
    "city": "string",
    "countryCode": "string",
    "emailAddress": "string",
    "firstName": "string",
    "lastName": "string",
    "phone": "string",
    "postalCode": "string",
    "state": "string",
    "storeId": "string"
  },
  "productList": [
    {
      "inStoreAvailability": false,
      "postEventAvailability": false,
      "preEventAvailability": false,
      "productId": "string",
      "quantity": 0,
      "quantityPurchased": 0,
      "quantityWanted": 0
    }
  ],
  "registryId": "string"
}
```

## Configure Deep Links

Configure a deep link to access the registry on the POS app.

1. In CMS, edit a layout or hamburger menu.
2. Using the deep link picker, go to **More** | **Gift Registry**.
3. Set the deep link and save your changes. ![The select a deep link dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_deep_links.png)

## Configure Receipts

You can print the registry ID on both print and email receipts.

- For print receipts, add `:ps_p_registryId`
- For email receipts, add `{product_registry_id}`

## POS Behavior

### Access Registries

Tap the Gift Registry deep link to open a modal where you can search for a registry by ID, registrant's first name, or last name.

![The POS app shows the search registry feature.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_access_1.png)

A list of matching registries will be displayed, each showing the registrant's name and event details. To perform another search, tap the filter icon at the bottom of the screen.

![The POS app shows a list of registries.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_access_2.png)

Select a registry to view its details and the products listed. To add a product to the cart, toggle Add This Product.

![The POS app shows a list of products in a registry.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_access_3.png)

### Purchase Items From Registries

Items can be purchased directly from the registry by toggling Add This Product. Optionally, the quantity can be adjusted using the dropdown menu. Additional items can be added to the registry by searching the product catalog (magnifying glass icon) or scanning it (scan icon).

![The POS app shows a list of registry products with the option make a purchase highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_purchase_1.png)

When an item is added to the cart from the registry, it can be taken home immediately (Take With) or shipped to a specified address (Ship to Home).

![The POS app shows the option to choose between taking and shipping purchased registry items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_purchase_2.png)

On the cart screen, the product cell in the cart will display the registry ID. After purchase, the registry ID for each item will also be included in the order posting.

![The POS app shows purchased items with the ID of the associated registry highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_purchase_3.png)

Multiple items from different registries can be purchased in the same order. For deliverable products, the available addresses are the Before Event and After Event addresses from the Registry Details SPI.

![The POS app shows the dialog enabling a shipping address to be selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_purchase_4.png)

Due to security protocols, the app will only display labels for the registrant's address and will not show the full address details. Additionally, PS tags related to shipping information (e.g., address, city, state, zip code, and phone) will not be printed on receipts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The concealment of address details applies only to registry items in the cart. If non-registry items are included, their address details will be displayed and printed as usual.

![The POS app shows a list of purchased registry items with the delivery address highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_purchase_5.png)

### Return Items Purchased From Registries

To initiate a registry return, tap the Gift Registry Return deep link. Enter the registry ID and then scan or search for the product to perform a non-receipted return (NRR) order. If [Reason Codes](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_reason_codes.htm&release=264.0.0&type=5 "Configure reason codes in Point of Sale (POS) to track the reasons behind actions, such as discounts or inventory adjustments.") are configured, select a reason for the return.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Products that are not on the registry cannot be returned as part of the registry. As Point of Sale is not the Master of Records, eligibility must be verified externally. If a product is deemed ineligible, it cannot be returned.

![The POS app shows the dialog for returning an item with the list of return reasons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_return_1.png)

Select items to return and tap Return Selected Products.

![The POS app showed a list of items selected for return.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_return_2.png)

Registry returns will only be processed to tenders specified in the NRR settings. The order posting will create a new order ID, similar to the non-receipted return flow, and include the original order ID (if provided) for each item at the item level, as well as the registry ID.

![The POS app shows returned items on a new order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_return_3.png)

This return process allows for multiple items from the same registry, even if they span multiple initial orders.

### Exchange Items In Registries

Exchanges are permitted if configured. Any return of an item obtained through an exchange of a registry return will adhere to the NRR return policy for supported tenders.

![The POS app shows details of an exchange item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_pos_exchange.png)

## Receipts

Once the order is completed, the receipt can be printed with product details and their associated Registry ID. The screenshots below show examples of the Registry ID in both return and sales transactions.

![Example receipts for a return and sale.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_pos_orders_special_types_gift_registries_receipt.png)

## Known Issues & Restrictions

Serial numbers of serialized products are not captured during gift registry items' sale and return processes.