---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52d0c471fc46bdb4eacb19a8e85a0a5c53c77efae8036c70119542c009e8d3ca
title: ReportChartComponentLayoutItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-metadata/reportchartcomponentlayoutitem/apex-class-metadata-reportchartcomponentlayoutitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-metadata-reportchartcomponentlayoutitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75940a8ff03464774e370d828dcbe5b31ee46c8c88e351674c8937b88cff2ff5
products:
  - Salesforce Platform
---

# ReportChartComponentLayoutItem Class

Represents the settings for a report chart on a standard or custom page.

## Namespace

[Metadata](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-metadata.md)

## Usage

Use this class when accessing [`Metadata.Layout`](https://developer.salesforce.com/docs/platform/apex-ref/references/layout/apex-class-metadata-layout.md#layout-class) metadata components. For more information, see “ReportChartComponentLayoutItem” in the *[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)*.

-   **[ReportChartComponentLayoutItem Properties](#reportchartcomponentlayoutitem-properties)**  

-   **[ReportChartComponentLayoutItem Methods](#reportchartcomponentlayoutitem-methods)**  


## ReportChartComponentLayoutItem Properties

The following are properties for `ReportChartComponentLayoutItem`.

-   **[cacheData](#cachedata)**  


    Indicates whether to use cached data when displaying the chart. When the attribute is set to true, data is cached for 24 hours. When the attribute is set to false, the report is run every time the page is refreshed.

-   **[contextFilterableField](#contextfilterablefield)**  


    Unique development name of the field by which a report chart is filtered to return data relevant to the page. If set, the ID field for the parent object of the page or report type is the chart data filter. The parent object for the report type and the page must match for a chart to return relevant data.

-   **[error](#error)**  


    Error string that is populated only when an error occurs in the underlying report.

-   **[hideOnError](#hideonerror)**  


    Controls whether users see a chart that has an error. When an error occurs and this attribute is not set, the chart doesn’t show any data except the error. Set the attribute to true to hide the chart from a page on error.

-   **[includeContext](#includecontext)**  


    If true, filters the report chart to return data that’s relevant to the page.

-   **[reportName](#reportname)**  


    Unique development name of a report that includes a chart.

-   **[showTitle](#showtitle)**  


    If true, applies the title from the report to the chart.

-   **[size](#size)**  


    Size of the displayed chart. The default is medium.


### cacheData

Indicates whether to use cached data when displaying the chart. When the attribute is set to true, data is cached for 24 hours. When the attribute is set to false, the report is run every time the page is refreshed.

#### Signature

`public Boolean cacheData {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### contextFilterableField

Unique development name of the field by which a report chart is filtered to return data relevant to the page. If set, the ID field for the parent object of the page or report type is the chart data filter. The parent object for the report type and the page must match for a chart to return relevant data.

#### Signature

`public String contextFilterableField {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### error

Error string that is populated only when an error occurs in the underlying report.

#### Signature

`public String error {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### hideOnError

Controls whether users see a chart that has an error. When an error occurs and this attribute is not set, the chart doesn’t show any data except the error. Set the attribute to true to hide the chart from a page on error.

#### Signature

`public Boolean hideOnError {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### includeContext

If true, filters the report chart to return data that’s relevant to the page.

#### Signature

`public Boolean includeContext {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### reportName

Unique development name of a report that includes a chart.

#### Signature

`public String reportName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### showTitle

If true, applies the title from the report to the chart.

#### Signature

`public Boolean showTitle {get; set;}`



#### Property Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### size

Size of the displayed chart. The default is medium.

#### Signature

`public Metadata.ReportChartComponentSize size {get; set;}`



#### Property Value

Type: [Metadata.ReportChartComponentSize](https://developer.salesforce.com/docs/platform/apex-ref/references/reportchartcomponentsize/apex-enum-metadata-reportchartcomponentsize.md#reportchartcomponentsize-enum)

## ReportChartComponentLayoutItem Methods

The following are methods for `ReportChartComponentLayoutItem`.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the `Metadata.ReportChartComponentLayoutItem`.


### clone()

Makes a duplicate copy of the `Metadata.ReportChartComponentLayoutItem`.

#### Signature

`public Object clone()`



#### Return Value

Type: Object

