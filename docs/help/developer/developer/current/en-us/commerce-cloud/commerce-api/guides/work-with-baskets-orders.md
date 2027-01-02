---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 632441fcc75dd4033ef85f8190c721852957eea1155fd5a0e628fe38e8ad87e1
title: Build Baskets and Place Orders
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/work-with-baskets-orders.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/work-with-baskets-orders.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce76ac548e648a2942cb23f3738d69e064535de20f390e4dd8836b79069d39e3
products:
  - B2C Commerce
---
# Build Baskets and Place Orders

B2C Commerce API (SCAPI) supports checkout through the [Shopper Baskets](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets-v2?meta=Summary), [Shopper Customers](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-customers?meta=Summary), and [Shopper Orders](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-orders?meta=Summary) API families.

This topic outlines best practices for constructing and submitting baskets, and provides high-level guidance on how to approach payment processing with SCAPI.

**important:** Never pass payment card data to B2C Commerce. Instead, have the shopper provide payment card data directly to the payment provider using the provider's script/iframe, and pass the token returned from the provider to the API. Validate the token, and if the token is valid, accept the order, otherwise reject it.

This article assumes that you are interacting with a payment gateway from which you get a payment token.

**tip:** Only existing customers can access some of the links on this page. Visit [Salesforce Commerce Cloud GitHub Repositories and Access](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-github-repo-access.html) for information about how to get access to the repositories.


## Prerequisites

Make sure that you have implemented:

- A payment gateway
- A strategy for how you will create orders. In SCAPI, the recommended strategy is to create an order before you validate payment.
- A SLAS private client or SLAS public client. The code examples provided in this topic use a private client. For details, see [Create a SLAS Client](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html#create-a-slas-client).

## Build a Basket

You have two options for building baskets:

- Build a basket incrementally
- Build a basket with a single request

### Build a Basket Incrementally

When you build a basket incrementally, you enter the information as the shopper provides it. This persists the basket in the B2C Commerce backend, and is useful if you can’t easily persist the basket.
It also performs validation and returns API errors as you go, as shown in the following code examples. Note that the comments included in the code examples are provided for clarity and must be removed for the code to work.

```sh
#!/bin/bash
set -euo pipefail

CODE='kv7kzm78'
ORG='f_ecom_zzrf_001'
SITE='RefArchGlobal'
CLIENT=
SECRET=

BASE="https://$CODE.api.commercecloud.salesforce.com"
BASE_AUTH="$BASE/shopper/auth/v1/organizations/$ORG"
BASE_BASKETS="$BASE/checkout/shopper-baskets/v1/organizations/$ORG"

# 1. Get guest token (Note: The following code provides a rough flow using a private client. The commands for getting a token for a public client differ.)
TOKEN=$(
  curl "$BASE_AUTH/oauth2/token" \
    -sS --fail-with-body \
    -u "$CLIENT:$SECRET" \
    -d 'grant_type=client_credentials' | jq -r .'access_token'
)

# 2. Create basket (Note: When you create a basket, you store a reference to the basket, and use the reference in subsequent calls.)
BASKET=$(
  curl "$BASE_BASKETS/baskets?siteId=$SITE" \
    -sS --fail-with-body \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{ "productItems": [{ "quantity": 1, "productId": "682875090845M"}]}' | jq -r '.basketId'
)

# 3. Set basket customer
curl "$BASE_BASKETS/baskets/$BASKET/customer?siteId=$SITE" \
  -sS --fail-with-body -o /dev/null \
  -X 'PUT' \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "email": "shopper@salesforce.com" }'

# 4. Set shipping address. All baskets have a shipment called `me`. For multiple shipments, you must create those shipments yourself. See [createShipmentForBasket](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-baskets?meta=createShipmentForBasket).
curl "$BASE_BASKETS/baskets/$BASKET/shipments/me?siteId=$SITE" \
  -sS --fail-with-body -o /dev/null \
  -X 'PATCH' \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
        "shippingAddress": {
          "firstName": "Joe",
          "lastName": "Shopper",
          "address1": "415 Mission St.",
          "city": "San Francisco",
          "postalCode": "94105",
          "stateCode": "CA",
          "countryCode": "US"
        }
      }'

# 5. Get applicable shipping methods (Note: This example defaults to the first shipping method that is available.)
SHIPPING_METHOD=$(
  curl "$BASE_BASKETS/baskets/$BASKET/shipments/me/shipping-methods?siteId=$SITE" \
    -sS --fail-with-body \
    -H "Authorization: Bearer $TOKEN" | jq -r '.applicableShippingMethods[0].id'
)

# 6. Set shipping method
curl "$BASE_BASKETS/baskets/$BASKET/shipments/me/shipping-method?siteId=$SITE" \
  -sS --fail-with-body -o /dev/null \
  -X 'PUT' \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"id": "'$SHIPPING_METHOD'"}'

# 7. Set payment instrument (Note: This example uses PayPal.)
curl "$BASE_BASKETS/baskets/$BASKET/payment-instruments?siteId=$SITE" \
  -sS --fail-with-body -o /dev/null \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "paymentMethodId": "PayPal" }'

# 8. Set billing address
curl "$BASE_BASKETS/baskets/$BASKET/billing-address?siteId=$SITE&useAsShipping=false" \
  -sS --fail-with-body -o /dev/null \
  -X 'PUT' \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
        "firstName": "Joe",
        "lastName": "Shopper",
        "address1": "415 Mission St",
        "city": "San Francisco",
        "postalCode": "94105",
        "stateCode": "CA",
        "countryCode": "US"
      }'

# 9. Submit order
curl "$BASE/checkout/shopper-orders/v1/organizations/$ORG/orders?siteId=$SITE" \
  -sS --fail-with-body \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{ "basketId": "'$BASKET'"}' | jq
```

### Build Basket with a Single Request

Create the basket with just one request, and provide the relevant parts you want to fill.
The following example builds an entire basket and its nested documents with one request:

```sh
#!/bin/bash
set -euo pipefail

CODE='kv7kzm78'
ORG='f_ecom_zzrf_001'
SITE='RefArchGlobal'
CLIENT=
SECRET=

BASE="https://$CODE.api.commercecloud.salesforce.com"
BASE_AUTH="$BASE/shopper/auth/v1/organizations/$ORG"
BASE_BASKETS="$BASE/checkout/shopper-baskets/v1/organizations/$ORG"

# 1. Get guest token
TOKEN=$(
    curl "$BASE_AUTH/oauth2/token" \
        -sS --fail-with-body \
        -u "$CLIENT:$SECRET" \
        -d 'grant_type=client_credentials' | jq -r .'access_token'
)

# 2. Create a basket
BASKET=$(
    curl "$BASE_BASKETS/baskets?siteId=$SITE" \
        -sS --fail-with-body \
        -H "Authorization: Bearer $TOKEN" \
        -H "Content-Type: application/json" \
        -d '{
              "productItems": [{ "quantity": 1, "productId": "682875090845M" }],
              "customerInfo": { "email": "shopper@salesforce.com" },
              "shipments": [
                {
                  "shipmentId": "me",
                  "shippingAddress": {
                    "firstName": "Joe",
                    "lastName": "Shopper",
                    "address1": "415 Mission St.",
                    "city": "San Francisco",
                    "postalCode": "94105",
                    "stateCode": "CA",
                    "countryCode": "US"
                  },
                  "shippingMethod": { "id": "GBP001" }
                }
              ],
              "paymentInstruments": [{ "paymentMethodId": "PayPal" }],
              "billingAddress": {
                "firstName": "Joe",
                "lastName": "Shopper",
                "address1": "415 Mission St",
                "city": "San Francisco",
                "postalCode": "94105",
                "stateCode": "CA",
                "countryCode": "US"
              }
            }' | jq -r '.basketId'
)

# 3. Submit order
curl "$BASE/checkout/shopper-orders/v1/organizations/$ORG/orders?siteId=$SITE" \
    -sS --fail-with-body \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{ "basketId": "'$BASKET'"}'
```

## Retrieve an Existing Basket

To retrieve an existing basket, use the Shopper Customers API `getCustomerBaskets` endpoint.

The following example retrieves customer baskets using a customer ID:

```sh
curl  "$BASE/customer/shopper-customers/v1/organizations/$ORG/customers/$CUSTOMERID/baskets?siteId=$SITE' \
  -sS --fail-with-body \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
```

The following example retrieves a basket using a basket ID:

```sh
curl  "$BASE_BASKETS/baskets/$BASKETID?siteId=$SITE' \
  -sS --fail-with-body \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
```
