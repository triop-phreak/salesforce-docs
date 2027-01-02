---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 556c9a35e4d00f344f8b0f5a76e4ad385f65ebda5043a04d384aca48e22e1c8f
title: FlatListRow Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/apex/flatlistrow/apex-class-cgcloud-rtrreportresult-flatlistrow.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-class-cgcloud-rtrreportresult-flatlistrow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c19ced15df0242e116c0317c8983249050137744f0cef1575cccd3ca074a37d9
products:
  - Consumer Goods
---

# FlatListRow Class

Represents a Real Time Reporting (RTR) report UI Flatlist component single rows.

## Namespace

[CGCloud](https://developer.salesforce.com/docs/industries/retail-api/apex-namespace-cgcloud.md)

-   **[FlatListRow Methods](#flatlistrow-methods)**  


## FlatListRow Methods

The following are methods for `FlatListRow`.

-   **[getColumnValue(String columnName)](#getcolumnvaluestring-columnname)**  


    Extracts the column value specified for the column name Row type filters can be used to filter the dataset.


### getColumnValue(String columnName)

Extracts the column value specified for the column name Row type filters can be used to filter the dataset.

#### Signature

`public RTRReportResult.FlatListRow getColumnValue(String columnName)`

#### Parameters

-   **_columnName_**: Type:String. The name of the column whose value is to be retrieved.

    The column name has the following format:

    -   Dimension attributes—Include the name of the dimension and a report field separated by a dot. For example, `productdimension.id`, `promotiondimension.id`, and `promotiondimension.phase`.
    -   KPI columns—Include the KPI name. For example, ProPlanIncrVolume.

#### Return Value

Type:Object

