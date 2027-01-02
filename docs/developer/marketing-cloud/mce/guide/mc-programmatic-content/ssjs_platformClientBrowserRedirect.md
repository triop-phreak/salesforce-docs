---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2668e3fea6fc67e8b4668519de396d08aab5ec1e528437885cc12994ee3cf43f
title: Platform.Response.Redirect()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformClientBrowserRedirect.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformClientBrowserRedirect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba3f67dfa6923ce610edca821368e8482ceac053398a95b0dabef34dc6077eb3
products:
  - Marketing Cloud Engagement
---
# Platform.Response.Redirect()

Redirect the browser to a specified address and terminate the processing of the current web content. Statements after the redirect don't run.

## Syntax

`Redirect(1,2)`

## Function Properties

| Ordinal | Type    | Description                                                                                                                                                                                                          |
| ------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `1`     | String  | Required. The address to direct the user's browser to.                                                                                                                                                               |
| `2`     | Boolean | Indicates whether the redirect is temporary or permanent. A value of `true` results in an HTTP `301 Moved Permanently` redirect. A value of `false` results in a `302 Found` redirect. The default value is `false`. |

## Example

This example redirects the browser to http://www.example.com.

```js
<script runat="server">Platform.Response.Redirect("http://www.example.com");</script>
```

If you include a `try`/`catch` block in your SSJS code, and the `try` block contains a redirect, it triggers the `catch` block. In this code example, the `try` block contains a redirect to https://salesforce.com. However, the result is a redirection to https://example.com.

To avoid this behavior, don't call the redirect function inside a `try` block.

```js
<script runat="server">
  try {
    Platform.Response.Redirect("https://salesforce.com");
  } catch(e) {
    Platform.Response.Redirect("https://example.com");
  }
</script>
```
