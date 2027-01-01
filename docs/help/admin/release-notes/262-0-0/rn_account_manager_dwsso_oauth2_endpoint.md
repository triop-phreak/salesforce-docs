---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 014089a41421f163423a5d64b06f51cec82f759d13bce4ab7e36dc869053588e
title: Update API Integration to Use /dwsso/oauth2 Endpoint
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_account_manager_dwsso_oauth2_endpoint.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_account_manager_dwsso_oauth2_endpoint.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acb7c66d1677c0a89caaab71e0dc128c405127b8f5c5add3a0f7a2524d926bb6
description: The /dw/oauth2 endpoint is now deprecated in favor of the more performant /dwsso/oauth2 endpoint. Salesforce plans to remove the /dw/oauth2 endpoint in February 2027. Until February 2027, plan for incremental reductions in rate limits for the /dw/oauth2 endpoint. To avoid service disruption, update your API integrations, including redirects from /dw/oauth2, to use the /dwsso/oauth2 endpoint before February 2027.
products:
  - Cross Cloud
release: "262"
---
# Update API Integration to Use /dwsso/oauth2 Endpoint

The `/dw/oauth2` endpoint is now deprecated in favor of the more performant `/dwsso/oauth2` endpoint. Salesforce plans to remove the `/dw/oauth2` endpoint in February 2027. Until February 2027, plan for incremental reductions in rate limits for the `/dw/oauth2` endpoint. To avoid service disruption, update your API integrations, including redirects from `/dw/oauth2`, to use the `/dwsso/oauth2` endpoint before February 2027.

**Where:** This change applies to B2C Commerce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Account Manager originally announced the deprecation of `/dw/oauth2` in the 1.46.4 release notes. See [Update Oauth Endpoints](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_tokenendpoint_disabled.htm&language=en_US).

#### See Also

- [_Knowledge Article_: Deprecation of /dw/oauth2 Endpoint](https://help.salesforce.com/s/articleView?id=000927357&type=1&language=en_US)