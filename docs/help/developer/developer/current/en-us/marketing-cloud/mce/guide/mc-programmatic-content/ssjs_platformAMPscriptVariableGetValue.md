---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dafafa99931283a63ac898e25c27f9e1fb6a72f850e03e39d3ef0dc6071e378d
title: GetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAMPscriptVariableGetValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAMPscriptVariableGetValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8026db32e030f011b609dbc605bc365d0f63aa159a8bd62cb7716412dcf2a4a3
products:
  - Marketing Cloud Engagement
---
# GetValue

Returns the value from the specified AMPscript variable in the current script context.

Numbers and Booleans keep their data types. If the named variable isn't set, the function returns `null`.

## Syntax

`GetValue(1)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                          |
| ------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The AMPscript variable from which to return the value. The at (`@`) sign prefix in the name of the variable is optional, and the name is case-insensitive. |

## Example

This example gets the value of the AMPscript variable `@AMPscriptValue` and stores it in the `example` variable.

```js
%%[
  /* Declare and set the AMPscript variable. */
  VAR @ampHeadline
  SET @ampHeadline = "Shop the best deals of the season now!"
]%%

<script runat="server">
  // Set an SSJS variable to the value of the AMPscript variable.
  Platform.Load("core","1.1.5");
  var ssjsHeadline = Platform.Variable.GetValue("ampHeadline")
  Platform.Response.Write(ssjsHeadline);
</script>
```

The function uses [Platform.Response.Write()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformClientBrowserWrite.md) to output the content of the AMPscript variable.

```text
Shop the best deals of the season now!
```

## See Also

- [Platform.Variable.SetValue()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAMPscriptVariableSetValue.md)
