---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6503c60ccbcbed3582d08889c55c72381a9b8c6718914df63ba4c903d6113fc2
title: GetQueryStringParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformHTTPPropertyGetQueryStringParameter.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetQueryStringParameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d553a7b842de77e47b6939cae475a5958118b9f6837abc95d3bbc054e6b00658
products:
  - Marketing Cloud Engagement
---
# GetQueryStringParameter

Retrieves information from specified query string parameters, such as data included in GET requests. If the parameter isn't present, the function returns `null`.

## Syntax

`Platform.Request.GetQueryStringParameter(1)`

## Function Properties

| Ordinal | Type   | Description                                       |
| ------- | ------ | ------------------------------------------------- |
| **1**   | String | Required. The name of the query string parameter. |

## Example

This example gets the value of the query string parameter named `parameterName`.

```js
<script runat="server">
  var QSParam = Platform.Request.GetQueryStringParameter('parameterName');
</script>
```
