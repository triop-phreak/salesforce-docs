---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1f4685d322217c4009c66d6870ff7489ff7096fcf0246c6c47121c94475825c
title: DescribeThemeItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describetheme-describethemeitem.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc5052018d3313d3558ceca3e22c612307170435c2db9740fc17288e4cc463ed
products:
  - Salesforce Platform
---

# DescribeThemeItem

Returns a DescribeThemeResult object, which contains an array of DescribeThemeItem values.

The [`describeTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme.md) and [`describeGlobalTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobaltheme.md) calls return [DescribeThemeResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeresult.md), which contains an array of DescribeThemeItem values. Each DescribeThemeItem contains an array of colors and icons used for themes, and the name of the object the theme information applies to.

| Name     | Type                                                 | Description                                                             |
| -------- | ---------------------------------------------------- | ----------------------------------------------------------------------- |
| `colors` | [DescribeColor](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecolor.md)[] | Array of colors.                                                        |
| `icons`  | [DescribeIcon](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeicon.md)[]   | Array of icons.                                                         |
| `name`   | string                                               | Name of the object that the theme colors and icons are associated with. |
