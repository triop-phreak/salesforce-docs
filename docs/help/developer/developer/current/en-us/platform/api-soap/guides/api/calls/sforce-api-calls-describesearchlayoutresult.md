---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe6b0a0502d50039e23bfd7434f126f200b523b9b62009e4696479eb6dcf8f8d
title: DescribeSearchLayoutResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesearchlayoutresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchlayoutresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94268457ba33b71d71c6b2555677d3c54574861342a8fa585980b0724198bbfa
products:
  - Salesforce Platform
---

# DescribeSearchLayoutResult

The describeSearchLayouts() call returns an array of DescribeSearchLayoutResult objects.

Each `DescribeSearchLayoutResult` object represents the search layout configuration for each object queried for. The `DescribeSearchLayoutResult` object has the following properties.

| Name            | Type                                            | Description                                                                                                                      |
| --------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | string                                          | The browser title used for the search results page.                                                                              |
| `limitRows`     | int                                             | The maximum number of rows to be displayed in the first page of search results. This number can be changed by the administrator. |
| `searchColumns` | [DescribeColumn](#describesearchlayoutresult)[] | The columns associated with the search results for this object.                                                                  |

## DescribeColumn

Represents the columns in the search layout configuration for each DescribeSearchLayoutResult object returned by the [`describeSearchLayouts()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchlayout.md) call.

|          |        |                                                                                                  |
| -------- | ------ | ------------------------------------------------------------------------------------------------ |
| Name     | Type   | Description                                                                                      |
| `field`  | string | Field reference in relation to the object it belongs to. For example, “Lead.Phone.”              |
| `format` | string | Field data format. For example, “date”. This value can be null.                                  |
| `label`  | string | Display text for this field in the user interface. For example, “Company Phone” or just “Phone.” |
| `name`   | string | Field name. Use this in your SOQL query or code. For example, “Name.”                            |
