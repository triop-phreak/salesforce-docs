---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0135e79b086f94070c6d9af9b9c3353687ed3bad22d4294440159540f24674e0
title: DescribeTabSetResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describetabs-describetabsetresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b3ec50a69b837dcff8085f7524c7f3b0f0a78033c77008463887e87ec9457f1
products:
  - Salesforce Platform
---

# DescribeTabSetResult

The `describeTabs()` call returns an array of DescribeTabSetResult objects.

A DescribeTabSetResult object has these properties.

| Name          | Type                                                                                                                                  | Description                                                                                                                                                                                                                                                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `description` | string                                                                                                                                | The description for this standard or custom app.                                                                                                                                                                                                                                                                                                                   |
| `label`       | string                                                                                                                                | The display label for this standard or custom app. This value changes when tabs are renamed in the Salesforce user interface. See Salesforce Help for more information.                                                                                                                                                                                            |
| `logoUrl`     | string                                                                                                                                | A fully qualified URL to the logo image associated with the standard or custom app.                                                                                                                                                                                                                                                                                |
| `namespace`   | string                                                                                                                                | If using a custom app, and a set of tabs in the custom app was installed as part of a managed package, the value of this attribute is the developer namespace prefix that the creator of the package chose when the Developer Edition organization was enabled to allow publishing a managed package. This attribute identifies elements of a AppExchange package. |
| `selected`    | [boolean](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/primitive_data_types.htm#i1435021) | If `true`, then this standard or custom app is the user’s currently selected app in Salesforce Classic.                                                                                                                                                                                                                                                            |
| `tabs`        | [DescribeTab](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describetabs-describetabsetresult-describetab.md)                                                      | An array of tabs that are displayed for the specified standard app or custom app.                                                                                                                                                                                                                                                                                  |
