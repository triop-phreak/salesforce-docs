---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b036bfe65cc4ecf52939b00efc807f713e584de1e270a104545cb239e438464
title: October 2024
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_com_api_oct_2024.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_com_api_oct_2024.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08bf0de07bf6b9e0c5620649f6becdd2eacfb226666f355d1b08bc4a60912051
description: "SCAPI release, SCAPI fixes, and SLAS Release with the B2C Commerce 24.10 release:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# October 2024

SCAPI release, SCAPI fixes, and SLAS Release with the B2C Commerce 24.10 release:

For more detailed release information, see [B2C Commerce API Release Notes](https://developer.salesforce.com/docs/commerce/commerce-api/references/about-commerce-api/about.html).

SLAS:

- With B2C Commerce version 24.10, the SLAS 4xx error logs are available in Log Center, which provides multiple benefits, including a single URL for all realms, up to 14 days of log data, and improved search capabilities. For details, see \[View SLAS Error Logs in Log Center\](https://help.salesforce.com/guides/slas.md#view-slas-error-logs-in-log-center).
- [Trusted Agent on Behalf (TAOB) authorization](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-trusted-agent.html):
    - By default, shopper tracking preferences are disabled, which means the Do Not Track `dnt` parameter is set to `true`. This differs from other SLAS token requests, for which the default `dnt` value is `false`.
    - Now allows an agent to perform actions on behalf of guest shoppers.
- SLAS Service Protection:
    
    - Additional service protection has been implemented for the upcoming holiday season.
    - To enhance security for the Shopper Login API Access Service (SLAS), a channel\_id (site) parameter is now required when requesting a guest access token with a grant\_type of client\_credentials.
    - Refined documentation, including best practices and sample code for [validating SLAS JWTs with JWKS](https://developer.salesforce.com/docs/commerce/commerce-api/guide/slas-validate-jwt-with-jwks.html), to simplify key management and enhance security.
    
    Server-Side Web-Tier Caching has been enabled for a select few realms where it was previously disabled. For the list of cached APIs and other details, see [Server-Side Web-Tier Caching](https://developer.salesforce.com/docs/commerce/commerce-api/guide/server-side-web-tier-caching.html).