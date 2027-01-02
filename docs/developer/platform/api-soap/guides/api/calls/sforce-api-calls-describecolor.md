---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60b3bac2b83950d2e73fb5c1d22be37d8d59cd19ce232d7f2582c39b2746fed1
title: DescribeColor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describecolor.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecolor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6133934f26c7b8bde6699aceb465ec466ea9063cf315c913ccc86b91fd7bbfe7
products:
  - Salesforce Platform
---

# DescribeColor

DescribeColor contains color metadata information for a tab.

DescribeColor contains color metadata information for a tab. The [`describeTabs()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs.md) call returns an array of [DescribeTabSetResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult.md) values. Each DescribeTabSetResult contains an array of [DescribeTab](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult-describetab.md) values, and each DescribeTab contains an array of DescribeColor values.

Each DescribeColor is associated with a Salesforce user interface theme. For more information on themes, see [Identifying the Salesforce Style Your Users See](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_styling_salesforce.htm) in the Visualforce Developer’s Guide.

Color information can also be retrieved via the [`describeTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme.md) and [`describeGlobalTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobaltheme.md) calls. These calls return information on colors used for each object in your organization that can use theme icons and colors.

| Name      | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `color`   | string | The color described in web color RGB format—for example, “00FF00”.                                                                                                                                                                                                                                                                                                                                                                                                               |
| `context` | string | The color context, which determines whether the color is the main color (or primary) for the tab.                                                                                                                                                                                                                                                                                                                                                                                |
| `theme`   | string | The associated theme. Possible values include: <ul><li>_theme2_—Theme used prior to Spring ’10, called the “Salesforce Classic 2005 user interface theme”</li><li>_theme3_—Theme introduced in Spring ’10, called the “Salesforce Classic 2010 user interface theme”</li><li>_theme4_—Theme introduced in Winter ’14 for the mobile touchscreen version of Salesforce, and in Winter ’16 for Lightning Experience</li><li>_custom_—Theme associated with a custom icon</li></ul> |
