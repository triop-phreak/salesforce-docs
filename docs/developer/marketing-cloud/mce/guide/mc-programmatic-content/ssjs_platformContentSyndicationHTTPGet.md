---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c6b9ab63ea5c32538f1622da199766deba5db305609cf903b13eca9b2890172
title: Platform.Function.HTTPGet()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformContentSyndicationHTTPGet.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationHTTPGet.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 215b5d87282e6cb98cd2295358c3808a1fc23b040f21eb4b865ad82fffff5c2e
products:
  - Marketing Cloud Engagement
---
# Platform.Function.HTTPGet()

Retrieves information from a URL by issuing an HTTP GET request. The function returns the body of the response as a string.

This function works only with HTTP on port 80 and HTTPS on port 443. It times out after 30 seconds.

## Syntax

`Platform.Function.HTTPGet(1, 2, 3, 4, 5, 6)`

## Properties

The function accepts either one argument (the URL) or all six arguments.

The function has the properties listed in this table.

| Ordinal | Type    | Description                                                                                                                                                                                                                    |
| ------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `1`     | String  | Required. The URL to retrieve content from.                                                                                                                                                                                    |
| `2`     | Boolean | Required. Indicates whether the request continues if an error occurs during the process. If the value is `true`, the request terminates if an error occurs. If the value is `false`, the request continues if an error occurs. |
| `3`     | Numeric | Required. Indicates how the function handles a URL that returns empty content. A value of `0` allows empty content. A value of `1` returns an error. A value of `2` skips the subscriber.                                      |
| `4`     | Array   | Required. An array of header names to include in the GET request.                                                                                                                                                              |
| `5`     | Array   | Required. An array of header values that correspond to the header names defined in ordinal 4.                                                                                                                                  |
| `6`     | Array   | Required. An array that receives the status code for the request. The array must contain at least one element. The function writes the status code to the first element. See [Status Codes](#status-codes).                    |

## Status Codes

When you pass an array that contains at least one element as ordinal 6, the function writes one of these status codes to the first element of the array.

- A value of `0` indicates that the request completed successfully.
- A value of `-1` indicates that the URL wasn't found.
- A value of `-2` indicates that an error occurred in the HTTP request.
- A value of `-3` indicates that the function completed successfully but didn't return any content.

## Usage

This example retrieves data from a URL by using a GET request.

```js
<script runat="server">
  var status = [0];

  try {
    var content = Platform.Function.HTTPGet(
      "https://example.com",
      false,
      0,
      ["x-request-id"],
      ["sampleValue"],
      status);
    if(status[0] == 0) {
      Platform.Response.Write(content);
    };
  } catch(e) {
    Platform.Response.Write(Platform.Function.Stringify(e));
  };
</script>
```

## See Also

- [HTTP.Get](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_httpGet.md)
- [Script.Util.HttpGet](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformContentSyndicationScriptUtilHttpGet.md)
