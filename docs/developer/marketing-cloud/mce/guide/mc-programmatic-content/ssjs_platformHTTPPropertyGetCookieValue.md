---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 687e16b892a1a3b86a12a8e0d02b13c83e4d853d22ba9b2b2047199f8c147c0b
title: GetCookieValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformHTTPPropertyGetCookieValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetCookieValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ced9a3a239aa8d322c4a9ffa7a85612b93ed9c6de121f05f3edb0f760c3df322
products:
  - Marketing Cloud Engagement
---
# GetCookieValue

Retrieves information from specified cookies. If you don't specify the cookie property, the function returns `null`.

## Syntax

`Platform.Request.GetCookieValue(1)`

## Function Properties

| Ordinal | Type   | Description                       |
| ------- | ------ | --------------------------------- |
| **1**   | String | Required. The name of the cookie. |

## Example

This example gets the value of the cookie named `cookieName`.

```js
<script runat="server">var cookie = Platform.Request.GetCookieValue('cookieName');</script>
```
