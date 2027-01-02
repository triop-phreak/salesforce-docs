---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca4d727767f3bfb5f8dc400f07756d619ff38b23f7a2feb60985a7ee852fafaf
title: DescribeIcon
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeicon.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeicon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4d8cae37e36423ed8bb302d3316fa6ff28613d55c92d29d6255186074c7fae5
products:
  - Salesforce Platform
---

# DescribeIcon

DescribeIcon contains icon metadata information for a tab.

The [`describeTabs()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs.md) call returns an array of [DescribeTabSetResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult.md) values. Each DescribeTabSetResult contains an array of [DescribeTab](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult-describetab.md) values, and each DescribeTab contains an array of DescribeIcon values.

Icon information can also be retrieved via the [`describeTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetheme.md) and [`describeGlobalTheme()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobaltheme.md) calls. These calls return information on icons used for each object in your organization that can use theme icons and colors.

| Name          | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `contentType` | string | The tab icon’s content type, for example, “image/png.”                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `height`      | int    | The tab icon’s height in pixels. If the icon content type is an SVG type, height and width values are not used.                                                                                                                                                                                                                                                                                                                                                                  |
| `theme`       | string | The associated theme. Possible values include: <ul><li>_theme2_—Theme used prior to Spring ’10, called the “Salesforce Classic 2005 user interface theme”</li><li>_theme3_—Theme introduced in Spring ’10, called the “Salesforce Classic 2010 user interface theme”</li><li>_theme4_—Theme introduced in Winter ’14 for the mobile touchscreen version of Salesforce, and in Winter ’16 for Lightning Experience</li><li>_custom_—Theme associated with a custom icon</li></ul> |
| `url`         | string | The fully qualified URL for this icon.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `width`       | string | The tab icon’s width in pixels. If the icon content type is an SVG type, height and width values are not used.                                                                                                                                                                                                                                                                                                                                                                   |
