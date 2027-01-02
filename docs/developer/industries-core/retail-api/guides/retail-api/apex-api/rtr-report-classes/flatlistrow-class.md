---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5a1f522a87044f01c87b96ca2a267e82834f0ec31104b1ca4d141ea66dde96b
title: RTRReportResult.FlatlistRow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/flatlistrow-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/flatlistrow-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80490e98db4ab49dfd06e03f6ec2c28f638136fc103e59b810422271fdc8fb69
products:
  - Consumer Goods
---

# RTRReportResult.FlatlistRow

This class represents a single row in an RTR Report UI Flatlist component. 

The supported modifiers are `global` and `virtual`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`Object getColumnValue(String columnName)`|Extracts the column value of the given column name for the current row. <br/>`columnName`: String. The name of the column to retrieve the value.<br/> The dimension attribute column values are returned in this format: `<Dimension Name.Report Field>`. For example, `productdimension.id`, `promotiondimension.phase`.<br/> The KPI column values are returned with the KPI names. For example, `ProPlanIncrVolume`.|60.0|
|`String getRowType()`|Returns the Type of the Flatlist row.|60.0|

## Example Implementation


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

