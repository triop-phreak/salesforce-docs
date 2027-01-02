---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d85e0ddcad9d9bcea3227b44d1108e850b8e47c32543d7ba11f1d15b086f0465
title: DescribeTab
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describetabs-describetabsetresult-describetab.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult-describetab.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 466547ebc1989e5f9bac065a3730673943cd34eab9b39e150cb97c30e4b4bddc
products:
  - Salesforce Platform
---

# DescribeTab

The `describeTabs()` call returns an array of DescribeTabSetResult objects, of which DescribeTab is a property.

A DescribeTab object has these properties.

| Name          | Type                                                 | Description                                                                                                                                                                                                                                                                                                                                  |
| ------------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `colors`      | [DescribeColor](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecolor.md)[] | Array of color information used for a tab. This field is available in API version 29.0 and later.                                                                                                                                                                                                                                            |
| `custom`      | boolean                                              | `true` if this field is a custom tab, `false` if it’s a standard tab.                                                                                                                                                                                                                                                                        |
| `iconUrl`     | string                                               | The URL for the main 32x32 pixel icon for a tab. This icon appears next to the heading at the top of most pages. This icon URL corresponds to the 32x32 icon used for the Salesforce Classic 2010 user interface theme.                                                                                                                      |
| `icons`       | [DescribeIcon](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeicon.md)[]   | Array of icon information used for a tab. This field is available in API version 29.0 and later.                                                                                                                                                                                                                                             |
| `label`       | string                                               | The display label for this tab.                                                                                                                                                                                                                                                                                                              |
| `miniIconUrl` | string                                               | The URL for the 16x16 pixel icon that represents a tab. This icon appears in related lists and other locations. This icon URL corresponds to the 16x16 icon used for the current Salesforce theme, introduced in Spring '10.                                                                                                                 |
| `name`        | string                                               | The API name of the tab.                                                                                                                                                                                                                                                                                                                     |
| `sobjectName` | string                                               | The name of the [sObject](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) that is primarily displayed on this tab (for tabs that display a particular sObject). For a list of objects, see [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm). |
| `url`         | string                                               | A fully qualified URL for viewing this tab.                                                                                                                                                                                                                                                                                                  |

**See Also**

- [DescribeColor](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecolor.md)
- [DescribeIcon](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeicon.md)
