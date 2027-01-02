---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1044cb6d1b521f36870e95c476fc1612cb1aeb24362ad79150c5775746095830
title: Trade Planning Account Plan View Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-trade-planning-ui-customization/tpm-trade-planning-component-reference.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-trade-planning-component-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8241e9d604937eeafd808c291b33821ebfaf351374a6a378fd36b6264c7eefc
products:
  - Consumer Goods
---

# Trade Planning Account Plan View Reference

The Trade Planning component exposes the `exportKPIs(options)` method to export the KPI values of the active Account Plan View. This method is separate from the `exportKPIs` method of the `tpm-account-plan` LWC, which exports the P&L of a Customer Business Plan (CBP). See [Account Plan LWC Reference](https://developer.salesforce.com/docs/industries/retail-api/tpm-account-plan-ui-customization/tpm-account-plan-component-referance.md).

**important:** The content in this Consumer Goods Cloud Trade Promotion Management documentation is confidential and may be viewed only by customers or partners as authorized by Salesforce, and copying and further distribution is prohibited without prior written consent from Salesforce. The content is the highly confidential and proprietary information of Salesforce and is protected under the confidentiality obligations of your Agreement with Salesforce. Accordingly, the content may be used only as necessary in order to implement the Consumer Goods Cloud Trade Promotion Management functionality.

## Trade Planning Component Methods

-   **[exportKPIs](#exportkpis)**  


    This method returns a promise resolving to the values of the KPIs for the active Account Plan View.

### exportKPIs

This method returns a promise resolving to the values of the KPIs for the selected KPI subset, levels, and period types of the active Account Plan View. The method returns data only. It doesn’t create or download a file. Use the returned data to build your own export.

#### API Version

68.0

#### Prerequisites

-   An Account Plan must be active.
-   The business object of the Account Plan must be available.
-   The calculation status of the Account Plan must be `VALID`.

The method rejects if Trade Calendar is active, or if the Account Plan data is unavailable or invalid.

#### Signature

`exportKPIs(options)`

#### Properties

|Name|Type|Description|Required or Optional|
|----|----|-----------|--------------------|
|`options.subsets`|List\<String>|List of loaded KPI subsets to retrieve data from. You must provide exactly one subset, and it must be the subset loaded by the active Account Plan.|Required|
|`options.levels`|List\<String>|List of loaded levels to retrieve data from.|Optional|
|`options.periods`|List\<String>|List of loaded period types to retrieve data.|Optional|
|`options.format`|String|Format in which the response is returned. <br/>Possible formats are:<br/><ul><li>JSON: The response is an array of JavaScript objects.</li><li>Serialized: The response is a JSON string of JavaScript objects.</li><li>CSV: The response is a CSV string.</li></ul><br/>The default format is JSON.|Optional|
|`options.rounding`|String|Rounding mode to apply to the KPI values that the export returns. Supported values are `ui` and `none`. If you omit this option or provide an unsupported value, the value is `ui`. See [Rounding Behavior](#rounding-behavior).<br/>This option is available in API version 68.0 and later.|Optional|

#### Rounding Behavior

The `rounding` option controls the rounding of the KPI values at export time. It doesn’t change the values displayed in the Account Plan View or how the KPIs are calculated.

-   `ui` (default): Uses the existing UI rounding behavior. When a display precision or measure precision applies, the exported values use that precision. If neither a display precision nor an enabled measure precision is available, values are rounded to at most six decimal places.
-   `none`: Skips export-time UI rounding. Values are still rounded to at most six decimal places. Any measure precision that was applied during calculation remains in the value. The `none` option doesn’t reverse rounding that happened earlier, and it doesn’t return values with unrestricted precision.

Rounding changes numeric values only. It doesn’t change which rows or columns are returned, the identifiers, or the structure of the response. The method returns the data. You map identifiers, build the file, choose labels and formatting, and implement the download action.

The six-decimal limit aligns export precision with the default precision used when calculation results are generated for writeback. Exported values can differ from values persisted through the Integration API when calculation snapshots or upstream rounding differ.

This table shows how the modes handle a calculated value of `2.6666666666666665`.

|Configuration|Exported Value|
|-------------|--------------|
|Display precision 2, `rounding: "ui"`|`2.67`|
|Same calculation, `rounding: "none"`|`2.666667`|
|Measure precision 3 applied during calculation, `rounding: "none"`|`2.667`|

Values aren’t padded with trailing zeros. Percentage values keep the units from the calculation engine. Export rounding doesn’t multiply values by 100 or add a percent sign.

#### Example Implementation


```nolang
const data = await tradePlanning.exportKPIs({
    subsets: ["Planning"],
    levels: ["Total"],
    periods: ["Total"],
    format: "json",
    rounding: "none"
});

// Your code creates and downloads the file.
await buildCustomerExport(data);
```
