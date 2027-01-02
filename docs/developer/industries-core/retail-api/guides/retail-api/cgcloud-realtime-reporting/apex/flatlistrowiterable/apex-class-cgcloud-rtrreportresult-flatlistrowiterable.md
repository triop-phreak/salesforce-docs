---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecf9e639c435b3ae5741a9ef7f81cff2d202e48fd960c2aff63d0694a52d503c
title: FlatListRowIterable Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-realtime-reporting/apex/flatlistrowiterable/apex-class-cgcloud-rtrreportresult-flatlistrowiterable.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-class-cgcloud-rtrreportresult-flatlistrowiterable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b506cb832db1505f9b18c278de4502683cafe844b5b94f54e4bebd8dd48501c8
products:
  - Consumer Goods
---

# FlatListRowIterable Class

Represents a Real Time Reporting (RTR) report UI Flatlist component set of rows. This class implements the [`Iterable`](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_iterable.htm) interface that allows it to be used in batch processes.

## Namespace

[CGCloud](https://developer.salesforce.com/docs/industries/retail-api/apex-namespace-cgcloud.md)

-   **[FlatlistRowIterable Methods](#flatlistrowiterable-methods)**  


## FlatlistRowIterable Methods

The following are methods for `FlatlistRowIterable`.

-   **[hasNext()](#hasnext)**  


    Returns true if a record can be retrieved.

-   **[next()](#next)**  


    Returns the next record in the dataset.


### hasNext()

Returns true if a record can be retrieved.

#### Signature

`public RTRReportResult.FlatlistRowIterable hasNext()`

#### Return Value

Type:Boolean

### next()

Returns the next record in the dataset.

**note:** If no more records are present in the dataset, this method returns an error.

#### Signature

`public RTRReportResult.FlatlistRowIterable hasNext()`

#### Return Value

Type:[FlatlistRow](https://developer.salesforce.com/docs/industries/retail-api/flatlist/apex-class-cgcloud-rtrreportresult-flatlist.md#flatlist-class)

