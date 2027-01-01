---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2ffb692d8c57f44afd26047bcb20020bc673dd634be85021987dcd72105a80f
title: August 2024
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_com_api_aug_2024.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_com_api_aug_2024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4059df8b413b2ca8a6b6ab8381baf10d1d14a83dd98aca6a236475607ea4996b
description: "SCAPI release, SCAPI fixes, and SLAS Release with the B2C Commerce 24.9 release:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# August 2024

SCAPI release, SCAPI fixes, and SLAS Release with the B2C Commerce 24.9 release:

For more detailed release information, see [B2C Commerce API Release Notes](https://developer.salesforce.com/docs/commerce/commerce-api/references/about-commerce-api/about.html).

SCAPI/OCAPI Release

- Added support for Cross-Origin Resource Sharing (CORS). For details, see [CORS in SCAPI](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cors.html) and the [CORS API](https://developer.salesforce.com/docs/commerce/commerce-api/references/cors?meta=Summary).
- For the Shopper Products [getProduct](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products?meta=getProduct) and [getCategory](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products?meta=getCategory) endpoints and the Campaigns [getCampaign](https://developer.salesforce.com/docs/commerce/commerce-api/references/campaigns?meta=getCampaign) endpoint, you can now set a time window, called the Validity Period. The validity period is used for server-side cache expiration to prevent serving stale content. For additional details, see “Cache Expiration for Objects with a Validity Period” in [Server-Side Web-Tier Caching](https://developer.salesforce.com/docs/commerce/commerce-api/guide/server-side-web-tier-caching.html).
- Added response timeout handling for all instance types. For details, see [Error Response Codes](https://developer.salesforce.com/docs/commerce/commerce-api/guide/error-response-codes.html#504-gateway-timeout).
- Set cache expiration for objects with a Validity Period for the Shopper Products [getProduct](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products?meta=getProduct) and [getCategory](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-products?meta=getCategory) endpoints and the Campaigns [getCampaign](https://developer.salesforce.com/docs/commerce/commerce-api/references/campaigns?meta=getCampaign) endpoint. For details, see [Cache Expiration for Objects with a Validity Period](https://developer.salesforce.com/docs/commerce/commerce-api/guide/server-side-web-tier-caching.html#cache-expiration-for-objects-with-a-validity-period).
- For SCAPI / OCAPI calls using a SLAS JWT, added the `Disable the Modification of the Issuer Date` toggle to invalidate a customer JWT after a password change. When the toggle is set, a 401 `InvalidAccessTokenException` response code is returned when trying to use an existing request token after a password change. When the toggle is not set, the error response is only thrown if the time between the token issuer date and the password modification date exceeds 30 seconds.