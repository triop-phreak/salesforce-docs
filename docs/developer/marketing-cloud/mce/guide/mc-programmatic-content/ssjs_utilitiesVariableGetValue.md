---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 725d6a05951bd61cbdb0d353369dd9c463f17da334652349407cb06a3d70af2c
title: Variable.GetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesVariableGetValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesVariableGetValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c55e9cec8b12b3b67ddeb9fc8ff23876f7c5d717964ec2ca79371464c12fa5b8
products:
  - Marketing Cloud Engagement
---
# Variable.GetValue

Retrieves the value of a specified variable. The @ prefix is optional, and the name is case-insensitive. Numbers and Booleans keep their data type. If the variable isn't set, the function returns `null`.

## Syntax

`Variable.GetValue(1)`

## Function Properties

| Ordinal | Type   | Description                         |
| ------- | ------ | ----------------------------------- |
| **1**   | String | Required. The name of the variable. |

## Example

This sample code retrieves the value of the specified variable.

```js
Variable.GetValue("@myAmpVariable");
```
