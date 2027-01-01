---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b49fa1263b00efcd8793127ef7d81e27358db497bf6b0c531c0dbf0499c86a4b
title: July 2024
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_com_api_july_2024.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_com_api_july_2024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fb3481c74aa1ab875d9fc18ac52288413a9577daaca83cbfcfd0aacc8dab053
description: "SCAPI release, SCAPI fixes, and SLAS Release with the B2C Commerce 24.8 release:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# July 2024

SCAPI release, SCAPI fixes, and SLAS Release with the B2C Commerce 24.8 release:

For more detailed release information, see [B2C Commerce API Release Notes](https://developer.salesforce.com/docs/commerce/commerce-api/references/about-commerce-api/about.html).

SCAPI Release

With B2C Commerce version 24.8.0

- Server-side Web0Tier Caching is automatically turned on for:
    - All (1) SBX and ODS instances
    - PRD instances that don't use use hooks in their [Shopper Search API](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=Summary) `productSearch` and `getSearchSuggestions` endpoints. For details, see: [Server-Side Web-Tier Caching](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=Summary).

SCAPI Release

With B2C Commerce version 24.7.2

- [Preferences API](https://developer.salesforce.com/docs/commerce/commerce-api/references/preferences?meta=Summary)
    - Returns the value of the most recent custom preference ID version if the preference ID definition is changed.

SLAS Release

With B2C Commerce version 24.7.2

- SLAS infrastructure updated in preparation for the holiday season.
- To enhance security for the Shopper Login API Access Service (SLAS), a channel\_id (site) parameter is now required when requesting a guest access token with a grant\_type of client\_credentials . This change prevents unauthorized access across different storefronts. Existing customers must update their implementation to include the channel\_id parameter in the client credential call in guest flows by 7/31/2024. For details, see [Guest Tokens](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas.html#guest-tokens).
- Total number of scopes is now limited to 85 entries, which is enforced in both the SLAS API and SLAS Admin UI.
- Added client credentials to the POST body when refreshing an access\_token from IDP. You can control this using a flag in the SLAS-IDP configuration. For details, refer to the documentation for the SLAS Admin IdentityProvider endpoint.