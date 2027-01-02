---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 397de3368efee93b312a672d0e571b55f79098f4014b8f365b173f4ed7bb3269
title: Platform.Function.HTTPPost()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentSyndicationHTTPPost.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationHTTPPost.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fefde8a03cf0251363fcd2533455fd401464a941514b92a2d1e321bf7a74fe7
products:
  - Marketing Cloud Engagement
---
# Platform.Function.HTTPPost()

Posts content to the specified URL. This function works only with HTTP on port 80 and HTTPS on port 443. Non-standard port assignments cause this function to throw an error.

Marketing Cloud Engagement honors any character sets specified in the `content-type` header. For example, you can use a UTF-8 encoded HTML file with `content-type: text/html; charset=utf-8` included in the header. If the header doesn’t specify the encoding, the function assumes that all returned data uses the Windows-1252 character set.

This function times out after 30 seconds.

## Syntax

`Platform.Function.HTTPPost(1, 2, 3, 4, 5, 6)`

## Function Properties

The function has the properties listed in this table.

| Ordinal | Type   | Description                                                                                                                                |
| ------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `1`     | String | Required. The URL to send data to.                                                                                                         |
| `2`     | String | Required. The `content-type` header value to use in the request.                                                                           |
| `3`     | Object | Required. The payload of the POST request.                                                                                                 |
| `4`     | Array  | An array of header names to include in the POST request. If you include this ordinal in your call, you must also include ordinals 5 and 6. |
| `5`     | Array  | An array of header values to include in the POST request.                                                                                  |
| `6`     | Array  | An array that holds the response data for the POST request.                                                                                |

This function accepts either 3 or 6 arguments. If you specify ordinal 4, then ordinals 5 and 6 are required.

## Return Values

The function returns a numeric HTTP status code. For example, if the request is successfully received, the return value is `200`.

## Usage

This example sends a simple JSON object to https://example.com by issuing a POST request.

```js
<script runat="server">
  var url = "https://example.com";
  var contentTypeHeader = "application/json";
  var requestPayload = '{"name","value"}';
  var headerNames = ["header1", "header2"];
  var headerValues = ["value1", "value2"];

  var response = [0];

  try {
    var statusCode = Platform.Function.HTTPPost(
        url,
        contentTypeHeader,
        requestPayload,
        headerNames,
        headerValues,
        response
    );

    if (statusCode == 200) {
      Platform.Response.Write(response[0]);
    }
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  }
</script>
```

## See Also

- [HTTP.Post()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_httpPost.md)
- [Script.Util.HttpRequest](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpRequest.md)
