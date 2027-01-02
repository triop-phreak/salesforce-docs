---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d52f947897bd0379e6c57fda667fe4b65e0f296964a0cfb5bd0a54357d5e7d00
title: Get Data - Best Practices
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/docs/wdc_get_data.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/docs/wdc_get_data.html
source_site: help.tableau.com
content_type: documentation
content_hash: ef2a2fd26ad6b2cdbc3bd2793033136f91bdffa49effa06750620cd789d14ee3
description: Documentation for the Tableau Web Data Connector
---
**Deprecated** - This repository will be removed with the Tableau 26.3 release.

The Web Data Connector 3.0 framework is deprecated and will not receive further updates. Migrate to the [REST API Connector on Tableau Exchange](https://exchange.tableau.com/products/1111)—built by Tableau, supports JSON and CSV over HTTP GET, Basic/Bearer/OAuth authentication, and runs on Tableau 2023.3 and later. Note: this connector is extract-only and requires a JDBC driver installation.

# Get Data - Best Practices

  

🕐 _5 min read_

In the WDC Gather Data Phase, it’s a best practice to insert data into the extract you create in manageable amounts. This is often called _data chunking_ or _paging_ and it can help improve performance and can keep the WDC from overloading Tableau, and can provide a better experience for end users because they can see regular progress indicators. This best practice is important when you’re working with large data sets.

**Note:** In Tableau 2019.4 and later, Web Data Connectors use Qt WebEngine as the internal browser. The version of the Qt WebEngine we currently use has a limitation in its data communication channel of approximately 128 MB. If your WDC appends more data than can be transmitted at one time, the WDC is created and initialized, but no data is added. To avoid this problem, be sure to insert your data in chunks that are less than 128 MB. For more information about this issue, see [Troubleshoot WDC WebEngine Issues in Tableau 2019.4 and later](https://help.tableau.com/current/api/webdataconnector/en-us/docs/wdc_webengine.html).

This topic describes an approach that could be used to add data in chunks during the WDC Gather Data Phase.

* * *

**In this section:**

* * *

## Append rows in the WDC Gather Data Phase

You might recall from the WDC lifecyle diagram shown in [WDC Lifecyle and Phases](https://help.tableau.com/current/api/webdataconnector/en-us/docs/wdc_phases.html), the WDC Gather Data Phase includes the call to `getData`, which is called once for each schema (or table). Within that `getData` function call, you can call `table.appendRows` as many times as you need to append data to the table that is created. The `appendRows` function allows you to insert your data in manageable chunks.

![](/current/api/webdataconnector/en-us/assets/wdc_flow_data.png)

The diagram legend is as follows.

![](/current/api/webdataconnector/en-us/assets/wdc_flow_legend.png)

## Determine how to split your data

How you determine the amount of data to append at a time depends upon the overall size of your data. If your data is large (over 128 MB, for example), you’ll need to break it down in to smaller chunks. If your data set is small, you might not need to chunk it at all.

The `appendRows` function has one parameter, which can be an array of arrays or an array of objects. A common way to split the data is by having the same number of rows in each chunk. Some rows may be larger in size than others, so you may have to iterate to find an appropriate number of rows.

The following `appendRows` example shows how you might create a size variable and use that with a row count variable to iterate through the data. Rather than building the extract all at once with the call to `table.appendRows`, the WDC uses a `while` loop to call the `appendRows` function iteratively based on the row index and the size we chose to increment. In this example, we use a size variable that is an arbitrary integer that determines how much of the data to append. It represents the number of items in the array to add at one time. In this example, we use the JavaScript `slice` function to split the `tableData` array into smaller chunks. The size we use is 100, so 100 rows from the `tableData` array are added to the extract at a time. For large data sets, you would probably want to use a larger value to improve the performance. Be sure to use a size value that keeps amount of data added in each `appendRows` call under 128 MB.

```

    //  called inside the getData function 
    //  after we populate the tableData 

       var row_index = 0;
       var size = 100;
       while (row_index < tableData.length){
            table.appendRows(tableData.slice(row_index, size + row_index));
            row_index += size;
            tableau.reportProgress("Getting row: " + row_index);
        }

```

## Use the reportProgress function to log your commits

The `appendRows` example also uses the `reportProgress` function. This function allows you to follow the progress of the Gather Data phase in Tableau. It’s a best practice to call this function as you add your data to the extract.

Note that the `reportProgress` function is intended to inform Tableau Desktop users. Tableau Server users won’t see the message, and calling the `reportProgress` function with a high frequency could adversely affect performance. Note also that calling `console.log` or `tableau.log` in a similar manner with high frequency could also affect performance.

```
    tableau.reportProgress("Getting row: " + row_index);

```

The progress is displayed in Tableau. For example, when you first load your WDC you’re taken to the **Data Source** pane. When you click the **Sheet 1** tab for the first time, the worksheet opens and the Create Extract dialog box appears and reports the progress. This can be helpful when you’re loading a large data set. With a small data set, the extract creation process goes quickly, so you might not see the progress dialog if the size increment you use is large.

![](/current/api/webdataconnector/en-us/assets/wdc_tableau.reportProgress.png)

* * *

## Example code: EarthquakeUSGS

The following example is based on the [Tutorial](https://help.tableau.com/current/api/webdataconnector/en-us/docs/wdc_data_tutorial.html) and the EarthquakeUSGS sample. It’s a slightly modified version of the `earthquakeUSGS.js` file you created in the tutorial. In this case, rather than building the extract all at once with the call to `table.appendRows`, the WDC uses a `while` loop to call the `appendRows` function iteratively based on the row index and the size we chose to increment. The example also looks at a larger data set, in this case all the earthquakes (of any size) reported in the last month.

In this example, we create a function called _chunkData_ that is a wrapper for the `while` loop we used in the previous example. Our _chunkData_ function is called from the WDC `getData` function. You could create a function similar to this in your own WDC. Our _chunkData_ function takes `table` and `tableData` as arguments. In our function, we use a _size_ variable, which is an arbitrary integer value that we use to determine how much of the data we want to append. The data set we’re using isn’t large (less than 8 MB). In this case, we chose 100 but you might need to use a larger value in your own function for better performance. Progress is reported as each row is added.

* * *

```

(function() {
    // Create the connector object
    var myConnector = tableau.makeConnector();

    // Define the schema
    myConnector.getSchema = function(schemaCallback) {
        var cols = [{
            id: "id",
            dataType: tableau.dataTypeEnum.string
        }, {
            id: "mag",
            alias: "magnitude",
            dataType: tableau.dataTypeEnum.float
        }, {
            id: "title",
            alias: "title",
            dataType: tableau.dataTypeEnum.string
        }, {
            id: "location",
            dataType: tableau.dataTypeEnum.geometry
        }];

        var tableSchema = {
            id: "earthquakeFeed",
            alias: "All earthquakes in the last 30 days",
            columns: cols
        };

        schemaCallback([tableSchema]);
    };

    // Download the data
    myConnector.getData = function(table, doneCallback) {
        $.getJSON("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_month.geojson", function(resp) {
            var feat = resp.features,
                tableData = [];

            // Iterate over the JSON object
            for (var i = 0, len = feat.length; i < len; i++) {
                tableData.push({
                    "id": feat[i].id,
                    "mag": feat[i].properties.mag,
                    "title": feat[i].properties.title,
                    "location": feat[i].geometry
                });
            }
            // add the data 
            chunkData(table, tableData);
            doneCallback();
        });
    };

    // add the data in manageable chunks
    function chunkData(table, tableData){
       var row_index = 0;
       var size = 100;
       while (row_index < tableData.length){
            table.appendRows(tableData.slice(row_index, size + row_index));
            row_index += size;
            tableau.reportProgress("Getting row: " + row_index);
        }
    }

    tableau.registerConnector(myConnector);

     // Create event listeners for when the user submits the form
    $(document).ready(function() {
        $("#submitButton").click(function() {
            tableau.connectionName = "USGS Earthquake Feed"; // This will be the data source name in Tableau
            tableau.submit(); // This sends the connector object to Tableau
        });
    });
})();


```