---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 348474c5b3d76069956781ccab6bb03ba60f03985e69e9fc6d9226854aba0fd6
title: Write
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesWrite.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesWrite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e74cc8b4081dc518311acc712a9d9256e125cf17b2290201df49fa7b4cae5f9f
products:
  - Marketing Cloud Engagement
---
# Write

Outputs the specified string value.

## Syntax

`Write(1)`

## Properties

| Ordinal | Type   | Description                           |
| ------- | ------ | ------------------------------------- |
| `1`     | String | Required. The string value to output. |

## Usage

To use this function, pass the string that you want to output as a parameter.

```
Write("This is the string to display");
```

You can also combine this function with the `ContentAreaByName()` function to display content in your sites and messages.

```
Write(ContentAreaByName("myContentArea"));
```

## See Also

- [ContentAreaByName()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesContentAreaByName.md)
