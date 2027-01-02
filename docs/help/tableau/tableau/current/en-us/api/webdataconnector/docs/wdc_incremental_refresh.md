---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1451f9c304610ed81b58cb533bd751fbe3b2b2898ac1a9091a92e330a38b683
title: WDC Incremental Refresh
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/docs/wdc_incremental_refresh.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/docs/wdc_incremental_refresh.html
source_site: help.tableau.com
content_type: documentation
content_hash: 788ba0f428f0ffceaf8fdfa87d55c51cea011f9e4f5fb525f802c24fd9b141bc
description: Documentation for the Tableau Web Data Connector
---
**Deprecated** - This repository will be removed with the Tableau 26.3 release.

The Web Data Connector 3.0 framework is deprecated and will not receive further updates. Migrate to the [REST API Connector on Tableau Exchange](https://exchange.tableau.com/products/1111)—built by Tableau, supports JSON and CSV over HTTP GET, Basic/Bearer/OAuth authentication, and runs on Tableau 2023.3 and later. Note: this connector is extract-only and requires a JDBC driver installation.

# WDC Incremental Refresh

  

Tableau uses web data connectors to fetch data and store that data in an extract. You can always refresh the entire extract. However, if you implement incremental refresh, you can also fetch only the new data for the extract, which can greatly reduce the time required to download the data.

It’s possible to enable incremental refresh functionality for any table that is brought back by the web data connector.

To enable incremental refresh functionality on a table, you must set the [tableInfo.incrementColumnId](https://help.tableau.com/current/api/webdataconnector/en-us/docs/api_ref#webdataconnectorapi.tableinfo-1.incrementcolumnid) property on the tableInfo object for that table as defined in your [getSchema](https://help.tableau.com/current/api/webdataconnector/en-us/docs/api_ref#webdataconnectorapi.webdataconnector.getschema) function. The incrementColumnId property should be set to the ID of the column that will be used as the key for the incremental refresh.

For example, suppose you had a table with an ID field. For every new record in the table, the ID is incremented by 1, and no previous data is ever deleted or overwritten. In that scenario, you would want the ID column to be referenced by incrementColumnID. That way, when gathering data, you can fetch only the records that have an ID that’s larger than the largest ID you’ve fetched during the last gather data phase.

For example, here’s the getSchema method of the IncrementalRefreshConnector dev sample:

```
myConnector.getSchema = function(schemaCallback) {
    var cols = [
        { id: "id", dataType: tableau.dataTypeEnum.int },
        { id: "x", dataType: tableau.dataTypeEnum.string },
        { id: "day", dataType: tableau.dataTypeEnum.datetime },
        { id: "day_and_time", dataType: tableau.dataTypeEnum.datetime },
        { id: "true_or_false",  dataType: tableau.dataTypeEnum.bool  },
        { id: "color", dataType: tableau.dataTypeEnum.string }
    ];

    var tableInfo = {
        alias: "Incremental Refresh Connector",
        id: "mainTable",
        columns: cols,
        incrementColumnId: "id"
    };

    schemaCallback([tableInfo]);
};
```

When Tableau calls the getData method of the connector, it passes in a table object. If an incremental refresh is being requested by the end user in Tableau, and if the [tableInfo.incrementColumnId](https://help.tableau.com/current/api/webdataconnector/en-us/docs/api_ref#webdataconnectorapi.tableinfo-1.incrementcolumnid) was set during the getSchema function for that table, then the table object will contain a value in the [table.incrementValue](https://help.tableau.com/current/api/webdataconnector/en-us/docs/api_ref#webdataconnectorapi.table.incrementvalue) property. This value will contain the current largest value from the increment column.

For example, this is how this property is used in the IncrementalRefreshConnector dev sample:

```
myConnector.getData = function(table, doneCallback) {
    var lastId = parseInt(table.incrementValue || -1);

    // Gather only the most recent data with an ID greater than 'lastId'
    // ......

    table.appendRows(dataArray);
    doneCallback();
};
```

The WDC API supports three data types for the incremental refresh column: DateTime, Date, and integer. For incremental refresh, you typically use a field that represents a date, a timestamp, or a row number.