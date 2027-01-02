---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a593be421c3056a56b548f357c15017b1426ea2705a714a8632c5f00a2c3ecb6
title: SetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformAMPscriptVariableSetValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAMPscriptVariableSetValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1107c0889f84f2598f059dd251e131f25ee11be28bb4ef14b0534a3e48dcbc23
products:
  - Marketing Cloud Engagement
---
# SetValue

Sets the value of the specified AMPscript variable in the current script context.

Numbers and Booleans keep their data types. The function returns `null`.

## Syntax

`SetValue(1, 2)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | string | Required. The AMPscript variable containing the value. The at (`@`) sign prefix in the name of the variable is optional, and the name is case-insensitive. |
| **2**   | string | Required. The value to pass to the AMPscript variable.                                                                                                     |

## Example

This example sets the value of the AMPscript variable `@exampleVariable` to `exampleValue`.


```js
%%[
  /* Declare the AMPscript variable but don't set it. */
  VAR @ampHeadline
]%%

<script runat="server">
  // Set the value in SSJS.
  Platform.Load("core","1.1.5");
  var ssjsHeadline = Platform.Variable.SetValue("ampHeadline", "Shop the best deals of the season now!")
</script>

<!-- Output the value of the variable. -->
%%=v(@ampHeadline)=%%
```

## See Also

- [Platform.Variable.GetValue()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformAMPscriptVariableGetValue.md)
