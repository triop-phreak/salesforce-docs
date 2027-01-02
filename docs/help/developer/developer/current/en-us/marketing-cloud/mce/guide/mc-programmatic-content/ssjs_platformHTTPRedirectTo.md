---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddd0c5a2068f7ad6c01fc2cb3762127c49f2f7c41245c0115373239d763b9e7f
title: RedirectTo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformHTTPRedirectTo.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPRedirectTo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffe31d5f266d915588e9c731a7748a05831a40eb4038e455b7943ed08e4326c5
products:
  - Marketing Cloud Engagement
---
# RedirectTo

Specify the target of a link as a complete URL stored in an attribute, data extension field, or variable.

Use this function only in HTML emails within the `href` attribute of an anchor tag. In text emails, add the `http://` prefix and don't include any spaces within the parentheses. To retain tracking information for clicked links, include the anchor tags within the email itself and not the link retrieved by using this function.

The function returns the URL that you pass to it as a string. It doesn't redirect the browser itself. For a similar function that redirects the browser, use [Platform.Response.Redirect()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformClientBrowserRedirect.md).

## Syntax

`Platform.Function.RedirectTo(1)`

## Function Properties

| Ordinal | Type   | Description                                   |
| ------- | ------ | --------------------------------------------- |
| **1**   | String | Required. The URL to redirect the browser to. |

## Example

This example combines a base URL, an email address, and a name into one URL and passes the URL to the function.

```js
<script runat="server">
  var email = "aruiz@example.com"; var firstName = "Angela"; var baseUrl =
  "https://example.com?email="; var nameJoin = "&name=";
  Platform.Function.RedirectTo(baseUrl.concat(email,nameJoin,firstName));
</script>
```

The function returns the URL `https://www.example.com?email=aruiz@example.com&name=Angela`.
