---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4c9eda054bb62a44370da555c131ffcc285642c0fe0f62a50b627283491d0a6
title: DescribeThemeResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describetheme-describethemeresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d130e2676ba7a7dccdbb121af29781fa08ac68ca3b0cc00ccad99f2a8e798a09
products:
  - Salesforce Platform
---

# DescribeThemeResult

Returns a DescribeThemeResult object.

The [`describeTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme.md) and [`describeGlobalTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobaltheme.md) calls return DescribeThemeResult, which contains an array of [DescribeThemeItem](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeitem.md) values.

| Name     | Type                                                                       | Description                                                                                                             |
| -------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `themes` | [DescribeThemeItem](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeitem.md)[] | Array of themes. Theme information is provided for each object in the organization that can use theme icons and colors. |
