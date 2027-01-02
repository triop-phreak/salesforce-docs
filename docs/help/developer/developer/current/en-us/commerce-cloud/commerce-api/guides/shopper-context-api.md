---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62bd74a40af1722f9298162508f6615c67ea2d4757474faeda08b82a175c8c90
title: Shopper Context
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/shopper-context-api.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/shopper-context-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cddb7e6fad225b36af0199e55d4ab2bcc5e2411e088f7433b814dd44e76e00df
products:
  - B2C Commerce
---
# Shopper Context

SCAPI provides the following capabilities for personalizing headless storefront shopper experiences:

- Shopper Context API
- Hooks/Script API

This topic describes how to work with the Shopper Context API.

## Shopper Context API Benefits

The Shopper Context API provides the following benefits versus using hooks and Script API:

- You don't need to write hooks or deploy a cartridge.
- You don't need to understand the qualification rules and corresponding Script API.
- You can set qualifiers, including `effectiveDate` and `couponCodes`, that aren't available in the Script API.
- You can set context one time and have it respected across all SCAPI calls, with state maintained for several days.

The following table provides shopper personalization example use cases:

| Example Use Case                               | Preferred Personalization Method        | Qualifier Used                                          | Cache Support |
| ---------------------------------------------- | --------------------------------------- | ------------------------------------------------------- | ------------- |
| Shop the Store                                 | Shop the Future Shopper Context "store" | "effectiveDateTime"                                     | No            |
| All Salesforce employees get employee pricing. | Native SCAPI                            | Dynamic Customer Group – Email endswith @salesforce.com | Yes           |

Use the [Shopper Context API](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-context?meta=Summary) to personalize shopping experiences:

- [Send promotions on store selection](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api-store-specific.html)
- [Track contextual information about a shopper, such as location, device type](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api-personalized.html)
- [Give special pricing to shoppers who use a source code](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api-source-code.html)
- [Preview your storefront as it would look like in the future](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-api-future.html)

**warning:** Access tokens whose scope includes the Shopper Context API are powerful: they can activate specific promotions and be used to see how a storefront would appear in the future. Don't share them with untrusted clients like web browsers or client apps.

It is highly recommended to use Shopper Context calls with a private client and to only make setting Shopper Context calls through a secure backend channel. Users of Shopper Context should avoid making direct calls through a browser or similar clients where the data can be viewed to prevent potential misuse.

As part of this, when creating a new public client in SLAS for a tenant, if adding Shopper Context scope is attempted, a warning message is displayed to make sure that the user is aware of the pitfalls of doing so.

Let’s look at a shopper’s personalized journey while browsing for jackets in the Northern Trail Outfitters shopping app:

1. She visits the shopping app and starts as a guest shopper
2. She’s from Seattle and notices that signing up to receive email promotions gets 15% off her purchase.
3. After signing up, she logs in to the shopping app. The two contexts reveal that:
   - She’s browsing from the city of Seattle.
   - She’s logged in to the shopping app.
4. She takes advantage of the 15% off and makes a purchase!

![Shopper context data flow throughout customer journey](https://developer.salesforce.com/docs/media/commerce-api/shopper-context-journey.png)

## Shopper Context Lite

To personalize the first Shopper API request without first creating shopper context and waiting for the response, use [Shopper Context Lite](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-lite.html). It applies a lightweight subset of context (`clientIp`, `sourceCode`, and up to two `customQualifiers`) through the `sfdc_shopper_context` request header, so a storefront can skip a separate context-setup call on the critical path.

Use Shopper Context Lite for context that's available when a shopper arrives. For all other context, such as customer groups, coupon codes, assignment qualifiers, effective dates, and geolocation, use the Shopper Context API described on this page.

## Set and Retrieve Shopper Context

To set and retrieve shopper context with the Shopper Context API:

1. Enable Shopper Context in Business Manager:
   1. Log in to Business Manager.
   2. Go to **Merchant Tools** | **_site_** | **Site Preferences** | **Hybrid Auth Settings**.
   3. Enable **Shopper Context**.
2. Add the `sfcc.shopper-context.rw` to a [SLAS API Client](https://developer.salesforce.com/docs/commerce/commerce-api/guide/authorization-for-shopper-apis.html).
3. Request a SLAS access token.
4. Call the PUT Shopper Context API (in the scope of USID returned with the SLAS access token). Provide the shopper's USID and context you would like to set, using [createShopperContext](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-context?meta=createShopperContext) or [updateShopperContext](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-context?meta=updateShopperContext) endpoints:

```bash
curl "https://$SHORTCODE.api.commercecloud.salesforce.com/shopper/shopper-context/v1/organizations/$ORG/shopper-context/$USID" \
    --method 'PUT' \
    --header "Authorization: Bearer $TOKEN" \
    --header 'Content-Type: application/json' \
    --data '{
        "customQualifiers": {
            "deviceType": "mobile"
        },
        "effectiveDateTime": "1999-12-31T23:59:59Z",
        "assignmentQualifiers": {
            "storeId": "boston"
        },
        "sourceCode": "email"
    }'
```

5. After the shopper context is set, make a call to retrieve shopper context information, for example: `GET products`.

## Constraints

- After the shopper is logged out, the shopper’s context is deleted.
- For PRD instances, context is stored for one day for guest shoppers and seven days for registered shoppers. For other instances, a context is stored for one day for both guest and registered shoppers. As a best practice, extend the context periodically by creating a new one.
- The number of contexts that can be stored per instance is limited. By default, the PRD instances can store five million contexts. Other instances can store five thousand. If the limit is reached, subsequent requests to create a context return an HTTP 400 response. For quota limits best practices, see [Update Shopper Context](https://developer.salesforce.com/docs/commerce/commerce-api/guide/shopper-context-best-practices.html#update-shopper-context).

| B2C Instance Type | Guest Shopper TTL | Registered Shopper TTL | Context Quota limit |
| ----------------- | ----------------- | ---------------------- | ------------------- |
| PRD               | 1 day             | 7 days                 | 5,000,000           |
| Non-PRD           | 1 day             | 1 day                  | 5,000               |

- The Shopper Context API doesn't support custom fields and objects.
- Shopper Context is only compatible with OCAPI that use a `ShopperToken` (or SLAS). OCAPI can work with other authentication schemes, but Shopper Context is only supported with the `ShopperToken` authentication scheme.
