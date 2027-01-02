---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8830d14afea0063e6935449a9dd861b79436bd425489d287a4666d0667f4ba62
title: GetRequestHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformHTTPPropertyGetRequestHeader.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetRequestHeader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8906960d122f859871554e62c597b162913bb1f56c753a187a7bd57cd68b79f
products:
  - Marketing Cloud Engagement
---
# GetRequestHeader

Retrieves the value of an HTTP request header.

## Syntax

`Platform.Request.GetRequestHeader(1)`

## Function Properties

| Ordinal | Type   | Description                              |
| ------- | ------ | ---------------------------------------- |
| `1`     | String | The name of the HTTP header to retrieve. |

## Example

To use this function, pass it the name of the HTTP header that you want to retrieve.

```js
<script runat="server">
  var requestData = Platform.Request.GetRequestHeader('Accept-Language');
  Platform.Response.Write(requestData);
</script>
```

The response contains the value of the specified header.

```
en-US,en;q=0.9
```
