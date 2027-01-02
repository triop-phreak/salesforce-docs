---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 504ecd54c3354a844e2e2f14a8a523b73b18308b36ac9bd3cbdbfe3e4f69acce
title: Variable.SetValue
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesVariableSetValue.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesVariableSetValue.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5babaf59fb7889b5a7fe845fc8a7dce4567d302d08ceb1e51fe12004ee55183a
products:
  - Marketing Cloud Engagement
---
# Variable.SetValue

Assigns a value to a specified variable. The at (`@`) sign prefix is optional, and the name is case-insensitive. Numbers and Booleans keep their data type. This function returns `undefined`.

## Syntax

`Variable.SetValue(1, 2)`

## Function Properties

| Ordinal | Type   | Description                                    |
| ------- | ------ | ---------------------------------------------- |
| **1**   | String | Required. The name of the variable.            |
| **2**   | String | Required. The value to assign to the variable. |

## Example

This sample code assigns the specified value to a variable.

```js
Variable.SetValue("@myVariable", "myValue");
```
