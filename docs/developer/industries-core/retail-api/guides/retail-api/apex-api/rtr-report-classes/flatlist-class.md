---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8705b92d37436a752b63a7d67f083798e2cb525fd2c5950964053dee7c7b9dd6
title: RTRReportResult.Flatlist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/flatlist-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/flatlist-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07b60e2b4a106349f90ac0f2204f0c76345590b450ca7bee2a0f6c3a7a18ce66
products:
  - Consumer Goods
---

# RTRReportResult.Flatlist

This class represents an RTR Report UI Flatlist component.

The `RTRReportResult.Flatlist` class extends `RTRReportResult.ReportComponent`.

The supported modifiers are `global` and `virtual`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`FlatlistRowIterable getRows()`|Returns an `FlatlistRowIterable` instance with all the Flatlist rows.|60.0|
|`FlatlistRowIterable getRows(String rowTypeFilter)`|Returns an `FlatlistRowIterable` instance with all the rows matching the specified row type filter. <br/>`rowTypeFilter`: String. The available values for the row type filter can be extracted with the `getRowTypes` method. If a non-existent row type filter is specified, the method throws an exception.|60.0|
|`Set<String> getColumns()`|Returns a set of all the available column names in the flat list. <br/>The dimension attribute column values are returned in this format: `<Dimension Name.Report Field>`. For example, `productdimension.id`, `promotiondimension.phase`.<br/>The KPI column values are returned with the KPI names. For example, `ProPlanIncrVolume`.<br/> Use these column names to request specific values for each row.|60.0|
|`Set<String> getRowTypes()`|Returns all the available row type filters present in the flat list. The wow type filters can be used to filter the dataset.|60.0|

## Example Implementation

After the report is executed, extract the Flatlist data from the `RTRReportResult` object.


```nolang
// Extract the Flatlist from the result
// - The component name must match its 'uimapping' name
// - The result must be casted to the correct type.
cgcloud.RTRReportResult.Flatlist flatlist = (cgcloud.RTRReportResult.Flatlist) reportResult.getComponent('FlatList');
    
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

