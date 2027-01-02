---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2104fd616df64484943f9771cbdeb902546abe639b40b896774e558f465938f2
title: Platform.Function.UrlEncode()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformHTTPUrlEncode.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPUrlEncode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 843ab2a3830e42e395d375f2b4b1efe14e60d35d581565d450b016902ece0e44
products:
  - Marketing Cloud Engagement
---
# Platform.Function.UrlEncode()

Performs percent-encoding on a URL.

These reserved characters serve a specific purpose in the context of a URL: `! # $ & ' ( ) * + , / : ; = ? @ [ ]`. If you include a reserved character in a URL for another purpose, encode that character first. For example, query strings use the question mark (`?`) character to separate the base URL from the query string. If the text that's specified within the query string includes a question mark character, encode that character. The function doesn't encode all of these reserved characters.

This function performs character encoding. It doesn't encrypt the query parameters in the URL. To encrypt values in a query string for use on a CloudPages page, use the AMPscript [CloudPagesURL()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sites/mc-ampscript-reference-sites-cloud-pages-url.html) function.

## Syntax

`Platform.Function.UrlEncode(1, 2)`

## Properties

| Ordinal | Type    | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `1`     | String  | Required. The URL to encode. The function encodes only the query string, which is the part of the URL after the first question mark (`?`). The function doesn't change the part of the URL before the question mark, including any spaces. If the value doesn't contain a question mark, the function returns the string unchanged.                                                                                                                                                                                                                                                                                                                   |
| `2`     | Boolean | Specifies how much of the query string the function encodes. If the value is `true`, the function percent-encodes every printable ASCII character in the query string except letters, numbers, and these characters: `- _ . ! * ( )`. This encoding includes non-reserved characters, including these characters: `` " % < > \ ^ { } ~ ` \| ``. The function uses a plus sign (`+`) to encode space characters. It uses lowercase hexadecimal digits in percent-encoded values, such as `%3d`. If the value is `false`, the function converts spaces to `%20` but doesn't convert any other printable ASCII characters. The default value is `false`. |

## Example

This example shows how the function encodes the URL depending on whether the value of the second operand is `true` or `false`.

```js
<script runat="server">
  var baseURL = "http://www.example.com?value=12+3 12;3";
  var urlEncodeDefault = Platform.Function.UrlEncode(baseURL);
  var urlEncodeOperand2True = Platform.Function.UrlEncode(baseURL, true);
</script>

<table>
  <tr>
    <th>Description</th>
    <th>Value</th>
  </tr>
  <tr>
    <td>Base URL</td>
    <td><ctrl:var name="baseURL" /></td>
  </tr>
  <tr>
    <td>Value when operand 2 equals false (default)</td>
    <td><ctrl:var name="urlEncodeDefault" /></td>
  </tr>
  <tr>
    <td>Value when operand 2 equals true</td>
    <td><ctrl:var name="urlEncodeOperand2True" /></td>
  </tr>
</table>
```

The example outputs these values.

| Description                               | Value                                        |
| ----------------------------------------- | -------------------------------------------- |
| Base URL                                  | http://www.example.com?value=12+3 12;3       |
| Value when operand 2 is `false` (default) | http://www.example.com?value=12+3%2012;3     |
| Value when operand 2 is `true`            | http://www.example.com?value%3d12%2b3+12%3b3 |
