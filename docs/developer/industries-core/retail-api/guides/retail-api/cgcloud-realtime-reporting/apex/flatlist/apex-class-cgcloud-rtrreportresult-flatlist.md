---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34d0bf6dd10eafe0a5a1dccc8521635e777a22a19cfeaf9b569b9014c813a198
title: FlatList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/apex/flatlist/apex-class-cgcloud-rtrreportresult-flatlist.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-class-cgcloud-rtrreportresult-flatlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f304d0fda857659eb6200c99cc699722d643c3630644a65ee7c35efa173f00a4
products:
  - Consumer Goods
---

# FlatList Class

Represents a Real Time Reporting (RTR) report UI Flatlist component. This class extends the `ReportComponent` class.

## Namespace

[CGCloud](https://developer.salesforce.com/docs/industries/retail-api/apex-namespace-cgcloud.md)

## Usage

The `RTRReportResult.FlatList` class is used to access Flatlist information from RTR reports.

## Example

Here’s an example of how to extract the Flatlist data from the `RTRReportResult` object.


```apex
// Extract the Flatlist from the result
// - The component name must match its 'uimapping' name
// - The result must be casted to the correct type.
cgcloud.RTRReportResult.Flatlist flatlist = (cgcloud.RTRReportResult.Flatlist) 
    reportResult.getComponent('FlatList');
    
// Retrieve the rows Iterable object
// All rows can be retrieved with the parameter-less "getRows"
cgcloud.RTRReportResult.FlatlistRowIterable iterator = flatlist.getRows('Promo-Product');

// Iterate over all the rows
while (iterator.hasNext()) {
    cgcloud.RTRReportResult.FlatlistRow row = iterator.next();
    
    // Extract column data. We assume the specified columns are in the report
    
    // Dimension information can be extracted with <dimension name>.<field>
    String promotionId = String.valueOf(row.getColumnValue('promotiondimension.id'));
    // KPI Value information can be extracted by querying the KPI Name
    Decimal kpiValue = (Decimal) row.getColumnValue('ProPlanIncrVolume');
    
    system.debug('Values: ' + promotionId + ' ' + kpiValue);
}
```

-   **[FlatList Methods](#flatlist-methods)**  


## FlatList Methods

The following are methods for `FlatList`.

-   **[getRows()](#getrows)**  


    Returns an instance of a `FlatlistRowIterable` object with all the rows contained in the Flatlist.

-   **[getRows(String rowTypeFilter)](#getrowsstring-rowtypefilter)**  


    Returns an instance of a `FlatlistRowIterable` object with all the rows that match the specified row type filter. The available values for the row type filter can be extracted with the `getRowTypes` method.

-   **[getColumns()](#getcolumns)**  


    Returns a set that includes all the available column names in the Flatlist.

-   **[getRowTypes()](#getrowtypes)**  


    Returns all the available row type filters present in the Flatlist. The row type filters can be used to filter the dataset.


### getRows()

Returns an instance of a `FlatlistRowIterable` object with all the rows contained in the Flatlist.

#### Signature

`static RTRReportResult.FlatList getRows()`

#### Return Value

Type:[FlatlistRowIterable](https://developer.salesforce.com/docs/industries/retail-api/flatlistrowiterable/apex-class-cgcloud-rtrreportresult-flatlistrowiterable.md#flatlistrowiterable-class)

### getRows(String rowTypeFilter)

Returns an instance of a `FlatlistRowIterable` object with all the rows that match the specified row type filter. The available values for the row type filter can be extracted with the `getRowTypes` method.

#### Signature

`static RTRReportResult.FlatList getRows(String rowTypeFilter)`

#### Parameters

-   **_rowTypeFilter_**: Type:String. The value of the row type to filter the rows.

#### Return Value

Type:[FlatlistRowIterable](https://developer.salesforce.com/docs/industries/retail-api/flatlistrowiterable/apex-class-cgcloud-rtrreportresult-flatlistrowiterable.md#flatlistrowiterable-class)

### getColumns()

Returns a set that includes all the available column names in the Flatlist.

The method returns the following:

-   Dimension attributes—Include the name of the dimension and a report field separated by a dot. For example, `productdimension.id`, `promotiondimension.id`, and `promotiondimension.phase`.
-   KPI columns—Include the KPI name. For example, ProPlanIncrVolume.

#### Signature

`static RTRReportResult.FlatList getColumns()`

#### Return Value

Type:Set\<String>

### getRowTypes()

Returns all the available row type filters present in the Flatlist. The row type filters can be used to filter the dataset.

#### Signature

`static RTRReportResult.FlatList getRowTypes()`

#### Return Value

Type:Set\<String>

