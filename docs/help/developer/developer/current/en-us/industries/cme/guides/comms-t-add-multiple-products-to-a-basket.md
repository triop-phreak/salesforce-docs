---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: badf6a5a26049838aacc8538316b96b0cf0496465401c69b0469ca42b5c3dc34
title: Add Multiple Products to a Basket
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-add-multiple-products-to-a-basket.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-add-multiple-products-to-a-basket.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f575371902e611cb6a4705cdbe124262658bf3715bb173413724b9352cdae9e6
products:
  - Industry Solutions
---
# Add Multiple Products to a Basket

You can add multiple products to a basket at one time using the Basket API. For example, a user might select multiple products and add them to the Basket using a single transaction.

Multi-add functionality works for both known and anonymous users. The basket is validated after the products are added.

## Prerequisites

- The Catalog should have CatalogCode**c populated; spaces are not allowed in CatalogCode**c.

- Products should have ProductCode populated; spaces are not allowed in ProductCode.

- The product catalog should be present with products attached to it as records under the CatalogProductRelationship\_\_c object.

- The product catalog should be attached to a default pricelist through the DefaultPriceList**c field on the Catalog**c object.

- Price list entries should exist for all products attached to the catalog.

- Create a custom setting called CacheAPIFields' with the value set to True in the CPQ Configuration Setup.

- Ensure you have run the following batch jobs to populate the cache:

  - Context combinations

  - Offer Details

  - Pricing results

**note:** - The API cache is generated incrementally with successive calls for this API, and is not pre-generated as is the case with some of the other APIs.
- Multi-add promotion in a single basket API call is not supported in Classic DC APIs. Customers requiring this capability must migrate to Standard DC.

## URI

/services/apexrest/{_namespace_}/v3/catalogs/{_catalogcode_}/basket/{_cartContextKey_}

## HTTP Method

POST

## Parameters

| Parameter      | Description                                                                                                                                                      |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CatalogCode    | The code of the catalog whose product is being queried.                                                                                                          |
| cartContextKey | A persistent cartContext hash key to maintain existing basket. Leave blank to create a new basked. For example: /v3/catalogs/{CATALOGCODE}/basket?urlParam=value |

## Required POST Body Parameters

- basketAction

  - : Choose an action type.

    AddWithNoConfig If adding directly from offerCode; supplied to the offer parameter.
    AddAfterConfig If adding from configured offerDetails; supplied to the productConfig parameter.

- isDebug

  - : Set this parameter to true for debugging.

## Optional POST Body Parameters

| Parameter     | Description                                                                                                                                        |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| context       | Provide context dimensions as part of context param; examples given at the end                                                                     |
| productConfig | Provide configured offer details taken from response of configure API to add configured offer to cart. It will contain array in case of multi-add. |
| sessionKey    | Persisting session Key that contains the combination of Order and BasketKey for fresh basket, don't pass anything                                  |
| offer         | Offer code of the product being added has to be passed. It will contain array in case of multi-add.                                                |

## Runtime Behavior

This API provides the ability for a user to add offers to a virtual basket maintained by the user interface. The basket is tracked using the cartContextKey in the URL. For an empty basket, there is no need to pass the cartContextKey.

```nolang
/v3/catalogs/{CATALOGCODE}/basket?urlParam=value
```

Depending upon the parameters passed along in the POST body the Orders are either picked from the Session else the pseudo Accounts and Orders are created. This changes the time for processing.

For an existing basket with COMPLETECACHEMISS, if the sessionKey is passed in the POST body params the existing Order is used to process else a new Account and Order are created.

- The cartContextKey is returned as part of the response of a successful basket operation.

- The sessionKey is returned as a part of a successful basket operation. The sessionKey is used to track the Order used for the current basket.

- The API uses cartContext to track existing basket contents and appropriate context parameters to price products and run context rules.

- The API uses the sessionKey to store the Order Id used to create the basket against the Basket ID. This provides performance improvement by avoiding creation of new Account and Order for every API call for a CACHE MISS scenario.

- If pre-cached result is present, that will be returned in case it isn't, this will be treated as a cache-miss and handled (also resulting in a corresponding cache entry)

## Example

When the basket is empty, add an item to a basket without configuring.

```nolang
Method:
POST

URL:
/services/apexrest/cacheableapis/v3/catalogs/Mobiles/basket

Post body:
{"offer":["iPhone11","iphone12"],"basketAction":"addWithNoConfig"}
```

Response body (truncated):

```nolang
{
  "cartContextKey": "d48b4abf50f9f98b132202df490f1e62",
  "createCartAction": {
    "rest": {
      "params": {
        "cartContextKey": "d48b4abf50f9f98b132202df490f1e62"
      },
      "link": "/v3/carts",
      "method": "createCartAction"
    }
  },
  "sessionKey": "749b6aba422601cf548cd36401059956",
  "result": {
    "totals": {
      "EffectiveOneTimeTotal__c": 200,
      "EffectiveRecurringTotal__c": 100
    },
    "records": [
      {
        "actions": {
          "deleteFromBasketAction": {
            "rest": {
              "params": {
                "basketAction": "deleteFromBasket",
                "lineItemKey": "dc4aaedd6a85c60ce7e857925c6bfcf1",
                "bundleContextKey": "dc4aaedd6a85c60ce7e857925c6bfcf1"
              },
              "link": "/v3/catalogs/Mobiles/basket/d48b4abf50f9f98b132202df490f1e62?contextKey=99914b932bd37a50b983c5e7c90ae93b",
              "method": "deleteFromBasketAction"
            }
          },
          "updateBasketAction": {
            "rest": {
              "params": {
                "basketAction": "updateBasket",
                "lineItemKey": "dc4aaedd6a85c60ce7e857925c6bfcf1",
                "bundleContextKey": "dc4aaedd6a85c60ce7e857925c6bfcf1"
              },
              "link": "/v3/catalogs/Mobiles/basket/d48b4abf50f9f98b132202df490f1e62?contextKey=99914b932bd37a50b983c5e7c90ae93b",
              "method": "updateBasketAction"
            }
          }
        },
        "lineItemKey": "dc4aaedd6a85c60ce7e857925c6bfcf1",
        "bundleContextKey": "dc4aaedd6a85c60ce7e857925c6bfcf1",
        "productCategories": {
          "messages": [],
          "totalSize": 0
        },
        "pricingLogValue": {
          "LastPricingTime": "2020-12-15T05:33:27.713Z",
          "PriceAsOfDateTime": "2020-12-15T05:33:27.713Z",
          "LogVersion": "3.0",
          "PricingVariableCodeBaseValues": {
            "REC_MNTH_STD_PRC": 50,
            "OT_STD_PRC": 100
```

## Example

When basket is empty, add an item to a basket after configuring.

```nolang
Method:
POST

URL:
/services/apexrest/cacheableapis/v3/catalogs/Mobiles/basket

POST Body (truncated)
{
  "productConfig": [
    {
      "offerDetails": {
        "offer": {
          "priceResult": [
            {
              "adjustments": [],
              "overrides": [],
              "chargeamount": 100,
              "baseamount": 100,
              "Amount__c": 100,
              "IsVirtualPrice__c": false,
              "IsBasePrice__c": true,
              "effectiveuntildatespec": null,
              "effectivefromdatespec": null,
              "SubType__c": "Standard",
              "Type__c": "Price",
              "RecurringFrequency__c": null,
              "ChargeType__c": "One-time",
              "DisplayText__c": "100$ one time",
              "UnitPrice": 100
            },
            {
              "adjustments": [],
              "overrides": [],
              "chargeamount": 50,
              "baseamount": 50,
              "Amount__c": 50,
              "IsVirtualPrice__c": false,
              "IsBasePrice__c": true,
              "effectiveuntildatespec": null,
              "effectivefromdatespec": null,
              "SubType__c": "Standard",
              "Type__c": "Price",
              "RecurringFrequency__c": "Monthly",
              "ChargeType__c": "Recurring",
              "DisplayText__c": "50$ recurring"
            }
          ],
          "addtocart": {
            "rest": {
              "params": {
                "context": "{}",
                "basketAction": "AddWithNoConfig",
                "offer": "iPhone11"
              },
              "link": "v3/catalogs/Mobiles/basket",
              "method": "POST"
            }
          },
```

## Example

When basket is empty, add one offer with configuration and another without configuration.

```nolang
Method:
POST

URL:
/services/apexrest/cacheableapis/v3/catalogs/Mobiles/basket

Post body (truncated):
{
  "offer": "iPhone12",
  "productConfig": [
    {
      "offerDetails": {
        "offer": {
          "priceResult": [
            {
              "adjustments": [],
              "overrides": [],
              "chargeamount": 100,
              "baseamount": 100,
              "Amount__c": 100,
              "IsVirtualPrice__c": false,
              "IsBasePrice__c": true,
              "effectiveuntildatespec": null,
              "effectivefromdatespec": null,
              "SubType__c": "Standard",
              "Type__c": "Price",
              "RecurringFrequency__c": null,
              "ChargeType__c": "One-time",
              "DisplayText__c": "100$ one time",
              "UnitPrice": 100
            },
            {
              "adjustments": [],
              "overrides": [],
              "chargeamount": 50,
              "baseamount": 50,
              "Amount__c": 50,
              "IsVirtualPrice__c": false,
              "IsBasePrice__c": true,
              "effectiveuntildatespec": null,
              "effectivefromdatespec": null,
              "SubType__c": "Standard",
              "Type__c": "Price",
              "RecurringFrequency__c": "Monthly",
              "ChargeType__c": "Recurring",
              "DisplayText__c": "50$ recurring"
            }
          ],
```

Here is the response, truncated:

```nolang
{
  "offer": "iPhone12",
  "productConfig": [
    {
      "offerDetails": {
        "offer": {
          "priceResult": [
            {
              "adjustments": [],
              "overrides": [],
              "chargeamount": 100,
              "baseamount": 100,
              "Amount__c": 100,
              "IsVirtualPrice__c": false,
              "IsBasePrice__c": true,
              "effectiveuntildatespec": null,
              "effectivefromdatespec": null,
              "SubType__c": "Standard",
              "Type__c": "Price",
              "RecurringFrequency__c": null,
              "ChargeType__c": "One-time",
              "DisplayText__c": "100$ one time",
              "UnitPrice": 100
            },
            {
              "adjustments": [],
              "overrides": [],
              "chargeamount": 50,
              "baseamount": 50,
              "Amount__c": 50,
              "IsVirtualPrice__c": false,
              "IsBasePrice__c": true,
              "effectiveuntildatespec": null,
              "effectivefromdatespec": null,
              "SubType__c": "Standard",
              "Type__c": "Price",
              "RecurringFrequency__c": "Monthly",
              "ChargeType__c": "Recurring",
              "DisplayText__c": "50$ recurring"
            }
          ],
          "addtocart": {
            "rest": {
              "params": {
                "context": "{}",
                "basketAction": "AddWithNoConfig",
                "offer": "iPhone11"
              },
```
