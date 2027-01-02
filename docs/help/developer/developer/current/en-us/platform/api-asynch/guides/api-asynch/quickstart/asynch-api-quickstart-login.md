---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6be50d740776fcbadd8a89a9987106ef9d0c9589b1ca228f7144da6d8c9fa01f
title: "Step 1: Log In Using the SOAP API"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/quickstart/asynch-api-quickstart-login.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-quickstart-login.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5808ef9dd1911ef1a00f93348fcc6d0667f256707f2295f52aea961a4c1a04a
products:
  - Salesforce Platform
---

# Step 1: Log In Using the SOAP API

The Bulk API doesn't provide a login operation, so you must use SOAP API to log in.

**warning:** SOAP API `login()` is being retired. Integrations that use `X-SFDC-Session` or a session ID from `login()` must migrate to OAuth 2.0 through an external client app. See [Platform SOAP API login() Retirement & new Security Requirements](https://help.salesforce.com/s/articleView?id=005132110&type=1) in _Salesforce Help_.

For new integrations, get an OAuth access token instead and pass it in an `Authorization` header. See [Set an Authorization or Session Header](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-session-header.md).

To establish a session, you need to use SOAP API’s `login()` function as described in the _SOAP API Developer Guide_:

- [Step 4: Walk Through the Sample Code](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_steps_walk_through_code.htm).
- [login()](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_calls_login.htm).

The `login()` function returns an XML response that includes `<sessionId>` and `<serverUrl>` elements. Note the values of the `<sessionId>` element and the first part of the host name (instance), such as `yourInstance-api`, from the `<serverUrl>` element. Use these values in subsequent requests to the Bulk API.

**See Also**

- [Set an Authorization or Session Header](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-session-header.md)
- [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/)
