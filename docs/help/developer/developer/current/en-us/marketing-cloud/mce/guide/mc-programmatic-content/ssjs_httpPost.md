---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 266f0da8e8fd779cf0e4a9cd097f265f6e421a4f93b4646c474ec3ecd563b982
title: HTTP.Post()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_httpPost.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_httpPost.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b71de5e79c3aa4c8d38a2388acefb6e5debb74dc0cdecccc36c1b0f036dd27d
products:
  - Marketing Cloud Engagement
---
# HTTP.Post()

Issues an HTTP POST request to the provided URL. The function returns an object that contains a status value and the HTTP response.

This function works only with HTTP on port 80 and HTTPS on port 443.

## Syntax

`HTTP.Post(destinationUrl, contentType, content, headerNames[], headerValues[])`

The `HTTP.Post()` function has these parameters.

- `destinationUrl` (string): Required. The destination URL for the HTTP POST request.
- `contentType` (string): Required. The value to pass for the Content-Type header.
- `content` (string): Required. The content of the POST request.
- `headerNames` (array): Required. An array of header names to include in the request.
- `headerValues` (array): Required. An array of header values to include in the request.

**note:** HTTP requests created by this function automatically include the `host` and `content-length` headers. The value of `host` is always the domain of the URL that the request was sent to. The value of `content-length` is always the length of the content in the request.

The returned object has these properties.

- `StatusCode` (number): The status code of the request.
- `Response` (array): An array whose first element, `Response[0]`, contains the body of the response.

## Usage

This example issues an HTTP POST request and outputs the resulting JSON object.

```js
<script runat="server">
  Platform.Load('Core','1');
  var url = "https://example.com/forms/myForm.html";
  var contentType = "text/xml";
  var payload = "<test>test123</test>";
  var headerNames = ["MyTestHeader1", "MyTestHeader2"];
  var headerValues = ["MyTestValue1", "MyTestValue2"];
  var result = HTTP.Post(url, contentType, payload, headerNames, headerValues);

  Write(result.StatusCode + "<br>");
  Write(result.Response[0]);
</script>
```
