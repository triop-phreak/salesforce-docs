---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8237b3fb71a52759b9598f366ae4a0ada72e4cfe245ddd008e2b17ebb3580577
title: Send Activities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/einstein/guides/einstein-activities/send-einstein-activities.md
canonical_url: https://developer.salesforce.com/docs/commerce/einstein-api/guide/send-einstein-activities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a870259605cebc00a6eb946eb9b2bb6b8058f74b0f32e1488be54c76ce0f0c54
products:
  - B2C Commerce
---
# Send Activities

When configuring Einstein Activities APIs, keep in mind these important call-related and identification-related API parameters.

## Important API Parameters

- Parameters needed for all API calls:
  - `siteId` - Your Einstein site ID, which can be found in the top right of the page on [Einstein Configurator](https://configurator.cquotient.com). It has the format `xxxx-<B2C Commerce Site ID>`
  - `clientId` - The API key. To use Einstein API, you must authenticate by passing a query parameter with your Account Manager client ID. Customer admins can [add an API Client ID](https://help.salesforce.com/s/articleView?id=cc.b2c_account_manager_add_api_client_id.htm&type=5) on the [Account Manager](https://account.demandware.com/) page.
  - `instanceType` - Optional, but required for Reports & Dashboards, which shows only data tagged `prd`. Set it to `prd` for production data and to `sbx` for nonproduction data, for example, a mock call. Einstein doesn't exclude activities based on this value.
- Identification-related parameters:
  - `userId` - Einstein does not handle cross-device management on our side. In order to link users across different devices, Commerce customers must collect and pass a shared ID through this `userId`. Typically, only if the shopper is logged in and the login parameter is passed through this field, can shoppers be identified across device. To comply with GDPR, this field must be obscured through hashing or some other method.
  - `cookieId` - Pass a unique identifier in this parameter so that subsequent activities can be linked to the same user.
  - `uuid` - If you cannot generate a consistent `cookieId` for a given user (don't have a way of distinguishing between people), you can use this parameter outputted by Einstein API instead. Each activity request returns a UUID representing the user, which can be stored and passed in subsequent calls.

## Activities and Einstein Recommendations

Primarily intended for B2C Commerce, the Einstein Recommendations API uses activities that it receives to output recommendations. The `viewProduct`, `viewReco`, `clickReco`, `addToCart` activities are required. The API calls send each activity to the Einstein engine when these events occur. The Einstein engine then uses the data gathered from these activities to generate recommendations that it returns to the site.

For more information about the Einstein Recommendations API and how to use it, see the [B2C Commerce Einstein API](https://developer.salesforce.com/docs/commerce/einstein-api/overview/).

## Einstein Activities and Composable Storefronts

Composable Storefronts (PWA Kit) are the only storefronts that call the Einstein API directly to track shopper activity. To configure Einstein Activities in a Composable Storefront, see [Reports & Dashboards](https://developer.salesforce.com/docs/pwa-kit-managed-runtime/guides/reports-and-dashboards.md). Storefront Next doesn't call the API. It tracks shopper activity automatically through an Einstein hook.

For how each storefront type generates Einstein events, see [Track Shopper Activity with Einstein Events](https://developer.salesforce.com/docs/b2c-commerce/guides/einstein-analytics-storefronts.md).
