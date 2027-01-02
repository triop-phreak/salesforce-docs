---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 272ad503f365de84d6e7e381922ac093bdec5acdb7fada0f8504dc9b79517e8b
title: HttpPost2()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/fun_http/mc-ampscript-reference-http-post2.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-http/mc-ampscript-reference-http-post2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79178ba2b5c2e3db51127002b0265da6963c777e01795480972170eac3d4516a
products:
  - Marketing Cloud Engagement
---
# HttpPost2()

Posts content to the specified URL. This function only works with HTTP on port 80 and HTTPS on port 443. Nonstandard port assignments cause this function to fail.

The function honors any character set returned in the `content-type` HTTP header. For example, you can use a UTF-8 encoded HTML file if you specify `Content-Type: text/html; charset=utf-8` in the header. If the header doesn’t specify encoding, the application assumes all returned data uses the character set WindowsCodePage 1252. To change this default setting, contact Salesforce support.

**note:** You can’t change the `host` and `content-length` headers of POST requests that are sent using this function. The value of `host` is always set to the domain of the URL that the request was sent to. The value of `content-length` is always set to the length of the content in the request.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>❌ No</td>
  </tr>
</table>

## Syntax

```
HttpPost2(urlEndpoint,
         contentTypeHeader,
         contentToPost,
         boolExceptionOnError,
         response,
         responseRowSet,
         headerName1, headerValue1,
         [headerName2, headerValue2...] )
```

The `HttpPost2()` function has six parameters:

- `urlEndpoint` (string): Required. The URL to post the specified content to.
- `contentTypeHeader` (string): Required. The content-type header to use in the POST request.
- `contentToPost` (string): Required. The content to send to the specified URL in the POST request.
- `boolExceptionOnError` (boolean): If `true`, the function produces an exception if it encounters an error. If `false`, the function continues after it encounters an error.
- `response` (variable): A variable that is used to store the status of the POST request.
- `responseRowSet` (variable): A variable that is used to store the response as a rowset.
- `headerName1` (string): The name of an additional header to include in the request.
- `headerValue1` (string): The value of an additional header to include in the request.

You can pass multiple name-value pairs for parameters by appending them to the end of the function (`headerName2`, `headerValue2`, ...).

## Usage

To call the function, pass it the required parameters. This example posts a simple JSON object to a specified URL. The function call uses the application/json `content-type` header, and stores the status of the request in a variable called `@callStatus`.

```
%%[
  Var @callStatus, @callStatusRowSet, @exampleContent
  Set @exampleContent = '{
    "FirstName": "Tom",
    "LastName": "Santos",
    "Age": 41,
    "Interests": [
      "Golfing",
      "Cooking",
      "Travel"
    ]
  }'

  HttpPost2("http://example.com", "application/json", @exampleContent, true, @callStatus, @callStatusRowSet)
  Output(@callStatus)
]%%

```

The function stores the HTTP status code and a rowset that contains the results of the request in the specified variables.

## See Also

- [HttpPost()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-http/mc-ampscript-reference-http-post.md)
