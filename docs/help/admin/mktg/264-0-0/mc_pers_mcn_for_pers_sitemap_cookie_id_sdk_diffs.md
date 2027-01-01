---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db871aa1318d01628ce3d1fb63e63d9823972bd6d040d17256b3c351f3e4be10
title: Cookie and Identity SDK Differences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_sitemap_cookie_id_sdk_diffs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_cookie_id_sdk_diffs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3332026f4e86e1005bdb7bccdbac8258143d36d90a8ff482041ae748de8e692
description: The Marketing Cloud Personalization and Salesforce Personalization SDK differ in what identity cookies they use and how cookie security is configured. Anonymous ID management configuration is identical for both SDKs.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Cookie and Identity SDK Differences

The Marketing Cloud Personalization and Salesforce Personalization SDK differ in what identity cookies they use and how cookie security is configured. Anonymous ID management configuration is identical for both SDKs.

## SDK Identity Cookies

The Marketing Cloud Personalization SDK uses various identity cookies, whereas the Salesforce Personalization uses only `_sfic_*` identity cookies. When configuring the Data 360 sitemap, make sure to update any cookie management logic referencing `_evga_*` or `_evgn_*` cookies.

```javascript
Example: Marketing Cloud Personalization Web SDK Cookies_sfid_xxxx    // Primary identity cookie (SalesforceInteractions module)
_evga_xxxx    // MCIS visitor cookie (account/dataset specific)
_evgn_xxxx    // MCIS secondary cookie
```

```javascript
Example: Data 360 Web SDK Cookie_sfid_xxxx    // Single, unified identity cookie
```

## SDK Cookie Security Settings

This table describes how cookie security settings differ between the two SDKs.

 
| Marketing Cloud Personalization Web SDK | Data 360 Web SDK |
| --- | --- |
| Sets `_sfid_*` with `nosameSiteattribute`, and sets `secure: true` only when explicitly configured. | Sets `_sfid_*` with `secure: true` and `sameSite: "strict"` by default. Both settings are configurable. |

## Anonymous ID Management

Both the Marketing Cloud Personalization and Data 360 Web SDKs use the same configuration for getting and setting anonymous identification.

```javascript
// Get anonymous ID
const anonId = SalesforceInteractions.getAnonymousId();
```

```javascript
// Set anonymous ID
SalesforceInteractions.setAnonymousId('custom-id');
```