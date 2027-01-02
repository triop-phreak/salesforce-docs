---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdae145b79e644fc46df3269bbec3b8ed1cdd6675e96d009d9f44f41016f2d57
title: HttpGet()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/fun_http/mc-ampscript-reference-http-get.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-http/mc-ampscript-reference-http-get.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12e0a53160dcc2159a6b1be4322e9bbe9b93c41df552b5c54b029d970988cfeb
products:
  - Marketing Cloud Engagement
---
# HttpGet()

Retrieves data from a URL using the GET method. If the URL is the same for multiple subscribers in a send, Marketing Cloud Engagement makes one call per unique URL. The response is then cached and used for each subscriber.

This function only works with HTTP on port 80 and HTTPS on port 443. Non-standard port assignments cause this function to fail.

**note:** In older accounts, Marketing Cloud Engagement assumes that all returned data uses the WindowsCodePage 1252 character set. Recently created accounts use UTF-8. You can change this default by contacting Salesforce support.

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
HttpGet(httpGetUrl, boolContinueOnError, enumAllowEmptyContent, functionStatus)
```

The `HttpGet()` function has four parameters:

- `httpGetUrl` (string): Required. The URL to perform the HTTP GET operation on.
- `boolContinueOnError` (boolean): If `true`, the function ignores errors that it encounters while performing the HTTP GET operation. If `false`, the function exits when it encounters an error. The default value is `false`.
- `enumAllowEmptyContent` (integer): Specifies how the function handles empty content. Accepted values:
  - `0`: Allow empty content. This is the default behavior.
  - `1`: Return an error when the function encounters empty content.
  - `2`: Skip sending an email to a subscriber when you use the function in an email.
- `functionStatusOutput` (integer): A variable that holds the status of the function. Possible values:
  - `0`: Indicates that the function completed successfully.
  - `-1`: Indicates that the function failed because the specified wasn’t found.
  - `-2`: Indicates that the function failed because of an HTTP request error.
  - `-3`: Indicates that the function completed successfully but didn’t return any content.

## Usage

To use the function, pass it the URL of a site that you want to retrieve.

```
%%=HttpGet('https://www.example.com')=%%
```

The function returns the content of `http://www.example.com`.

You can use conditional logic to handle errors. In this example, the function continues if it encounters an error, and it allows empty content. The result of the function is stored in the variable `@callStatus`.

```
%%[
  Var @httpGetExample, @callStatus, @test123
  Set @httpGetExample = HttpGet('https://www.example.com', true, 0, @callStatus)
  If @callStatus == 0 then
]%%
<p>%%=v(@httpGetExample)=%%</p>
%%[
  Else
]%%
<p>The requested content isn't available right now. Try again later.</p>
%%[EndIf]%%
```

The function returns the content of `http://www.example.com` if it’s available, and a message if it isn’t available.
