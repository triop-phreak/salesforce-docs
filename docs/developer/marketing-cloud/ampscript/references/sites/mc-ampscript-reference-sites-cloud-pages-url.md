---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31b2b8a2a97955b75b521d8c3ca079c833169c086b0f6c628436a92a08029512
title: CloudPagesURL()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/sites/mc-ampscript-reference-sites-cloud-pages-url.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sites/mc-ampscript-reference-sites-cloud-pages-url.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 797f327f74935951fdba6e985de6e7d344b0175f419741e4a416202c42182ff5
products:
  - Marketing Cloud Engagement
---
# CloudPagesURL()

Returns a CloudPages URL with an AES-GCM encrypted query string. Use this function to link to landing pages from emails.

**note:** If you use this function with SMS or push messages, the landing page returns an error if the subscriber isn’t a member of the All Subscribers list.

Use this function to pass customer data as encrypted text rather than plain text. The query string includes a reference to the email so that you can use [personalization strings](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/guide/mc-ampscript-guide-language-basics-personalization-strings-recipient.html) on the landing page to reference values associated with the email.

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
CloudPagesURL(pageId,
              parameterName1, parameterValue1,
              [parameterName2, parameterValue2] ... )
```

The `CloudPagesURL()` function has these parameters:

- `pageId` (number): Required. The page identifier of a CloudPages landing page.
- `parameterName1` (string): Required. The name of the item that you want to include as an encrypted query parameter.
- `parameterValue1` (string): Required. The value of the item that you want to include as an encrypted query parameter.

You can pass multiple query string parameters by appending their names and values to the end of the function. You can include as many query string parameters as necessary.

These names are reserved and can’t be used as query parameter names:

- `PAGEID`
- `MID`
- `JID`
- `LID`
- `SID`
- `JSB`
- `URLID`

## Usage

To use this function, pass it the ID of the landing page that you want to link to, and the names and values of the items that you want to include in the URL query string. You can find the landing page ID on the content details page of the landing page.

This example shows how to include multiple name-value pairs in a URL query string that links to a landing page.

```
<a href="%%=CloudPagesURL(314, 'firstName', @firstName, 'itemName', @itemName)=%%">Purchase confirmation</a>
```

If you use the Google Analytics integration to append tags to your links, we recommend that you combine this function with the [RedirectTo()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/fun_http/mc-ampscript-reference-http-redirect-to.md) and [Concat()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/string/mc-ampscript-reference-string-concat.md) functions. This example shows how to combine these functions to include dynamic attributes and Google Analytics attributes. This step is necessary to prevent the additional analytics query parameters from creating broken links.

```
<a href="%%=RedirectTo(Concat(CloudPagesURL(123, 'firstName', @firstname, 'itemName', @itemName), '&'))=%%">Purchase confirmation</a>
```

Use the `QueryParameter()` or `RequestParameter()` functions on the landing page to retrieve the values of parameters that you pass by using this function.

## See Also

- [RedirectTo()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/fun_http/mc-ampscript-reference-http-redirect-to.md)
- [Concat()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/string/mc-ampscript-reference-string-concat.md)
- [QueryParameter()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sites/mc-ampscript-reference-sites-query-parameter.md)
- [RequestParameter()](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-sites/mc-ampscript-reference-sites-request-parameter.md)
