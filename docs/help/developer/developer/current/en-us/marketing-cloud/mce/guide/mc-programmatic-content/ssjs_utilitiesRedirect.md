---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cbc58ec1ae24a69e0edf632b97ba13748b59148eca3885ec638bd58fe34141d
title: Redirect()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesRedirect.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesRedirect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc0e0f46753fc8514c9beadf8669761069f662cd35fd92ef317f11f559f05bfb
products:
  - Marketing Cloud Engagement
---
# Redirect()

Redirect the browser to a specified address. The execution of the script ends with the redirect, so statements after the redirect don't run.

## Syntax

`Redirect(1,2)`

## Function Properties

| Ordinal | Type    | Description                                                                                                                                                                                      |
| ------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `1`     | String  | Required. The address to direct the user's browser to.                                                                                                                                           |
| `2`     | Boolean | Required. Indicates whether the redirect is temporary or permanent. A value of `true` results in an HTTP `301 Moved Permanently` redirect. A value of `false` results in a `302 Found` redirect. |

## Usage

To use this function, provide the destination address and indicate whether the redirect is temporary or permanent. This example redirects the user to https://www.example.com.

```js
<script runat="server">
  Platform.Load("Core", "1"); Redirect("https://www.example.com", false);
</script>
```

If you include a `try`/`catch` block in your SSJS code, and the `try` block contains a redirect, it triggers the `catch` block. In this code example, the `try` block contains a redirect to https://salesforce.com. However, the result is a redirection to https://example.com.

To avoid this behavior, don't call the redirect function inside a `try` block.
