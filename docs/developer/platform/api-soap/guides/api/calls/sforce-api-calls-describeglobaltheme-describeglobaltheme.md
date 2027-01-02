---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 274bcad995dd7b54b98b3b916ce33a9652ecae86916dd814917cce23d43dfc73
title: DescribeGlobalTheme
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeglobaltheme-describeglobaltheme.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobaltheme-describeglobaltheme.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3440130939dcece937a70289bbec6151064f175c1a172bf66acac201c77d5f19
products:
  - Salesforce Platform
---

# DescribeGlobalTheme

Returns a DescribeGlobalTheme object.

The [`describeGlobalTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobaltheme.md) call returns DescribeGlobalTheme, which contains a [DescribeThemeResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeresult.md) and a [DescribeGlobalResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobal-describeglobalresult.md).

| Name     | Type                                                                            | Description         |
| -------- | ------------------------------------------------------------------------------- | ------------------- |
| `global` | [DescribeGlobalResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobal-describeglobalresult.md) | Object information. |
| `theme`  | [DescribeThemeResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme-describethemeresult.md)    | Theme information.  |
