---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a41698041a55027eec0c68a70d0310e9486657fe6c5ba3afafa553e2e2364cc
title: HTTP.Get()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_httpGet.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_httpGet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9acd4403ac52feab76468d9b81e28eabbf04adb7637224cfa8b987c17364f26d
products:
  - Marketing Cloud Engagement
---
# HTTP.Get()

Performs an HTTP GET by using the provided name and value pairs against the passed URL, and it returns a JSON object that contains a status value and the HTTP response. You can include multiple pairs of header names and values. This function only works with HTTP on port 80 and HTTPS on port 443.

## Syntax

```
HTTP.Get(1, 2, 3)
```

## Properties

The `HTTP.Get()` function has the properties listed in this table.

| Ordinal | Type   | Description                                             |
| ------- | ------ | ------------------------------------------------------- |
| `1`     | String | Required. The destination URL for the HTTP GET request. |
| `2`     | Array  | An array of header names to include in the request.     |
| `3`     | Array  | An array of header values to include in the request.    |



## Usage

This sample code performs an HTTP GET and outputs the response object.

```js
<script runat="server">
  Platform.Load('Core','1');

  var url = "https://example.com/forms/myForm.html";
  var headerNames = ["MyTestHeader1", "MyTestHeader2"];
  var headerValues = ["MyTestValue1", "MyTestValue2"];

  try {
    var response = HTTP.Get(url, headerNames, headerValues);
    Write(Stringify(response));
  } catch(e) {
    Write(Stringify(e));
  }
</script>
```

The response is a JSON object that contains a numeric status value and the response body of the GET request.

```json
{
  "Status": 0,
  "Content": "{
    \"args\": {},
    \"headers\": {
      \"Host\": \"example.com\",
      \"Mytestheader1\": \"MyTestValue1\",
      \"Mytestheader2\": \"MyTestValue2\",
      \"X-Amzn-Trace-Id\": \"Root=1-67ae4eb9-4b57ee616f927d773ff4f5be\"
    },
    \"origin\": \"203.0.113.1\",
    \"url\": \"https://example.com/forms/myForm.html\"
  }"
}
```

## See Also

- [Platform.Function.HTTPGet()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationHTTPGet.md)
- [Script.Util.HttpGet()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpGet.md)
