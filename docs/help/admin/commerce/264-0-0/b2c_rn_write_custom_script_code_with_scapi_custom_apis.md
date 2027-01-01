---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae4ea7a88f5e2ef8bedabc62f006be7c481ee9f42f26a90bcaf660fbd68caae9
title: Write Custom Script Code with SCAPI Custom APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_write_custom_script_code_with_scapi_custom_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_write_custom_script_code_with_scapi_custom_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0c06ac6076f57f1ec30af65b78ebafdce77acc77b3d11c240a6a2f554f0aec2
description: SCAPI Custom APIs are now generally available. SCAPI Custom APIs provide a framework enabling developers to write custom script code and expose this functionality as a custom REST API under the SCAPI framework.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Write Custom Script Code with SCAPI Custom APIs

SCAPI Custom APIs are now generally available. SCAPI Custom APIs provide a framework enabling developers to write custom script code and expose this functionality as a custom REST API under the SCAPI framework.

**What:** Feature updates for GA include the following. Some require special attention as they can break existing implementations.

- Introduction and enforcement of custom scopes to address security compliance. This can potentially a break an implementation. See [Authentication and Authorization](https://developer.salesforce.com/docs/commerce/commerce-api/guide/custom-api-authentication.html).
    - Both supported security schemes (ShopperToken and AmOauth2) use custom scopes.
    - Configure each endpoint with exactly one scope. The scope must be included in the corresponding auth token.
- Storefront quota limits are now checked. This could break existing implementations.
- The Script API has been enhanced with methods that allow developers to create success and error responses conveniently.
- The API contract (OAS schema file) supports local references of shared objects that can be reused at different places in the schema.
- Circuit breaker mechanism
    - This protective measure blocks API requests when the error rate is too high.

To learn more about Custom APIs see [Custom APIs](https://developer.salesforce.com/docs/commerce/commerce-api/guide/custom-apis.html).