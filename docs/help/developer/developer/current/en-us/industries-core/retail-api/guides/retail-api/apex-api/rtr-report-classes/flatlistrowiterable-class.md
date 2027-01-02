---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee0a107fb7bc8ce67f3d6b0ea05828834d5321da9abfdead93957b1199ecab16
title: RTRReportResult.FlatlistRowIterable
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/rtr-report-classes/flatlistrowiterable-class.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/flatlistrowiterable-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f52be07ddee9cbe6d9d89e33e064e76a11af8a148aac8f426ed16cc52cb7d1f0
products:
  - Consumer Goods
---

# RTRReportResult.FlatlistRowIterable

This class represents a set of rows in an RTR Report UI Flatlist component.

The `RTRReportResult.FlatlistRowIterable` class implements the `Iterator<FlatlistRow>` interface. You can use this class in batch processes.

The supported modifiers are `global` and `virtual`.

## Namespace


```nolang
cgcloud
```

## Supported Methods

|Method signature|Description|Version|
|----------------|-----------|-------|
|`boolean hasNext()`|Returns true if a record is retrievable.|60.0|
|`FlatlistRow next()`|Returns the next record in the dataset. If no more records are present, it throws an exception.|60.0|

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

