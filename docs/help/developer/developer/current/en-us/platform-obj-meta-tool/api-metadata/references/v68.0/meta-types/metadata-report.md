---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f72b51b69c09ddf57b1f83bee3fbf9a1c5e0ca4bdc7eb1a4369aaa8b14c2c83
title: Report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-report.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f541594d90bb64597cc103d96306c62c5ee93716720fbaab8b4fe8252d14c82e
products:
  - Salesforce Platform
---
# Report

Represents a custom report. This metadata type only supports custom reports; standard reports aren’t supported.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

Redeploying a report with the same `fullName` as a previously deleted report via Metadata API restores the deleted report instead of creating a new one, even if the report was removed from the Recycle Bin. The restored report keeps its original `Id`, `CreatedDate`, and `CreatedById`.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Reports are stored in the `reports` directory of the package directory. The file name consists of the report title with the extension `.report`.

## Retrieving Reports

You can’t use the wildcard (*) symbol with reports in `package.xml`.

To retrieve the list of explicit report names to populate `package.xml` with, first call `listMetadata(ListMetadataQuery[])` with a `ListMetadataQuery` entry with the `type` field set to `ReportFolder` and the ` folder` field to `*` (wildcard). This call returns an array of FileProperties objects with the names of report folders in the `fullName` field.

Now call `listMetadata` with `ListMetadataQuery` entries where the `type` field is Report and the `folder` fields are the full name values from the first `listMetadata` call. These calls return `FileProperties` objects where the `fullName` field is the combination of the folder name and report name. Use these values in the `package.xml` to designate the members for the Report metadata type.

ReportFolder isn’t returned as a type in `describeMetadata()`. Report is returned from `describeMetadata()` with an associated attribute of `inFolder` set to true. If that attribute is set to true, you can construct the type by using the component name with the word Folder, such as ReportFolder.

The following example shows folders in `package.xml`:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>MyDBFolder/MyDBName</members>
 <name>Dashboard</name>
 </types>
 <types>
 <members>MyDocumentFolder/MyDocumentName</members>
 <name>Document</name>
 </types>
 <types>
 <members>unfiled$public/MarketingProductInquiryResponse</members>
 <members>unfiled$public/SalesNewCustomerEmail</members>
 <name>EmailTemplate</name>
 </types>
 <types>
 <members>MyReportFolder/MyReportName</members>
 <name>Report</name>
 </types>
 <version>68.0</version>
 </Package>
```

To retrieve or deploy `ReportFolder`s, use the `Report` metadata type in your `package.xml`. When you reference a nested folder by itself (without its contents), the API can misinterpret the path as a report component.

For example, the API interprets `<members>TopLevel/SubLevel</members>` as a request for a report named `SubLevel`.

To correctly reference the nested folder, append a trailing slash (/) to its full name. This syntax explicitly identifies the member as a folder.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>TopLevel/SubLevel/</members>
 <members>TopLevel/SubLevel/MyReport</members>
 <name>Report</name>
 </types>
 <version>58.0</version>
</Package>
```

Omitting the trailing slash (/) for the folder causes the operation to fail with an error: "Entity of type 'Report' named 'TopLevel/SubLevel' cannot be found".

## Version

Introduced in API version 14.0.

## Fields

### aggregateFilters

- **Type:** [ReportAggregateFilter[]](#reportaggregatefilter-type)
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** List that defines filters on custom summary formulas for summary, matrix, and joined reports.

### aggregates

- **Type:** [ReportAggregate[]](#reportaggregate-type)
- **Required:** No
- **Description:** List that defines custom summary formulas for summary, matrix, and joined reports.

### block

- **Type:** [Report[]](./metadata-report.md)
- **Required:** No
- **Description:** Represents each block in a joined report where every block can be of a different report type.

### blockInfo

- **Type:** [ReportBlockInfo](#reportblockinfo-type)
- **Required:** No
- **Description:** Defines attributes for each block in a joined report.

### buckets

- **Type:** [ReportBucketField[]](#reportbucketfield-type)
- **Required:** No
- **Introduced:** API version 24.0
- **Description:** Defines a bucket field to be used in the report.

### chart

- **Type:** [ReportChart](#reportchart-type)
- **Required:** No
- **Description:** Defines a chart for summary and matrix reports.

### colorRanges

- **Type:** [ReportColorRange[]](#reportcolorrange-type)
- **Required:** No
- **Description:** List that specifies conditional highlighting for report summary data. Salesforce Classic only.

### columns

- **Type:** [ReportColumn[]](#reportcolumn-type)
- **Required:** No
- **Description:** List that specifies the fields displayed in the report. Fields appear in the report in the same order as they appear in the Metadata API file.

### crossFilters

- **Type:** [ReportCrossFilter[]](#reportcrossfilter-type)
- **Required:** No
- **Description:** Defines a cross filter's object, related object, and condition (WITH or WITHOUT). This field is available in API version 68.0 and later.

### currency

- **Type:** CurrencyIsoCode (enumeration of type string)
- **Required:** No
- **Description:** When using multiple currencies, some reports allow you to display converted amounts by selecting the appropriate column to display. For example, in opportunity reports, you can include the Amount (converted) column on the report. This field is an enumeration of type string that defines the currency in which to display converted amounts. Valid values: Must be one of the valid alphabetic, three-letter currency ISO codes defined by the ISO 4217 standard, such as `USD`, `GBP``SLE`, or `JPY`.

### customDetailFormulas

- **Type:** [ReportCustomDetailFormula[]](#reportcustomdetailformula-type)
- **Required:** No
- **Description:** Allows you to apply row-level formulas to reports.

### dataCategoryFilters

- **Type:** [ReportDataCategoryFilter[]](#reportdatacategoryfilter-type)
- **Required:** No
- **Description:** Specifies a filter according to the data category.

### description

- **Type:** string
- **Required:** No
- **Description:** Specifies a general description, which is displayed with the report name. Maximum characters: 255 characters.

### division

- **Type:** string
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** If your organization uses divisions to segment data and the Affected by Divisions permission is enabled, records in the report must match this division.

### filter

- **Type:** [ReportFilter](#reportfilter-type)
- **Required:** No
- **Description:** Limits report results to records with specific data. For example, you can limit report results to opportunities for which the amount is greater than $1,000:

```
<filter>
	<criteriaItems>
		<column>AMOUNT</column>
		<operator>greaterThan</operator>
		<value>1000</value>
	</criteriaItems>
</filter>
```

### folderName

- **Type:** string
- **Required:** No
- **Introduced:** API version 35.0
- **Description:** Name of the folder that houses the report.

### format

- **Type:** [ReportFormat (enumeration of type string)](#reportformat-type)
- **Required:** Yes
- **Description:** Defines the report format. For example, `Tabular` for a simple data list without subtotals.

### formattingRules

- **Type:** [ReportFormattingRule[]](#reportformattingrule-type)
- **Required:** No
- **Description:** List that specifies conditional highlighting for report data. Lightning Experience only.

### groupingsAcross

- **Type:** [ReportGrouping[]](#reportgrouping-type)
- **Required:** No
- **Description:** List that defines the fields by which you want to group and subtotal data across a matrix report (row headings). When grouping by a date field, you can further group the data by a specific time period such as days, weeks, or months. Maximum: 2 fields.

### groupingsDown

- **Type:** [ReportGrouping[]](#reportgrouping-type)
- **Required:** No
- **Description:** For Summary and Matrix reports: List that defines the fields by which you want to group and subtotal. For summary reports, choosing more than one sort field allows you to subsort your data. For matrix reports, specifies summary fields for column headings. When grouping by a date field, you can further group the data by a specific time period such as days, weeks, or months. Maximum for matrix reports: 2. Maximum for summary reports: 3

### historicalSelector

- **Type:** [ReportHistoricalSelector](#reporthistoricalselector-type)
- **Required:** No
- **Description:** Defines a date range for which historical trend reporting data is to be captured. Default is “Any Historical Date.”

Available in API version 29.0 and later.

### isSmartTotalDisabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** `false` displays smart totalling on the report.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The report name. For example, `Opportunity Pipeline`

### numSubscriptions

- **Type:** int
- **Required:** No
- **Introduced:** API version 38.0
- **Description:** Indicates whether a user has subscribed to this report Lightning Experience (1) or not (0). Tied to user context.

### params

- **Type:** [ReportParam[]](#reportparam-type)
- **Required:** No
- **Description:** List that specifies settings specific to each report type, in particular options that let you filter a report to obtain useful subsets. For example, the Activities report type lets you specify whether you want to see open or closed activities or both and whether you want to see tasks or events or both. Valid values depend on the report type.

### reportType

- **Type:** string
- **Required:** Yes
- **Description:** Required. Defines the type of data in the report. For example, `Opportunity` to create a report of opportunities data.

### reportTypeApiName

- **Type:** string
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Defines the API Name for the report type.

### roleHierarchyFilter

- **Type:** string
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** The role name for a report drill down. Some reports, such as opportunity and activity reports, display Hierarchy links that allow you to drill down to different datasets based on the role hierarchy.

### rowLimit

- **Type:** int
- **Required:** No
- **Description:** Defines the maximum number of rows that can be returned for the report.

### scope

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Defines the scope of data on which you run the report. For example, whether you want to run the report against all opportunities, opportunities you own, or opportunities your team owns. Valid values depend on the `reportType`. For example, for Accounts reports:
- **Possible values:**
  - **MyAccounts**
  - **MyTeamsAccounts**
  - **AllAccounts**

### showCommonRowsOnly

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 67.0
- **Description:** Indicates whether the report shows common rows only (`true)` or not (`false`). Default is `false`.

Available in API version 67.0 and later

.

### showCurrentDate

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Can be set to `true` for historical trending reports in matrix format.

### showDetails

- **Type:** boolean
- **Required:** No
- **Description:** `false` shows a collapsed view of the report with only the headings, subtotals, and total. Default: `true`

### showGrandTotal

- **Type:** boolean
- **Required:** No
- **Description:** `true` displays the calculated total for the full report.

### showSubTotals

- **Type:** boolean
- **Required:** No
- **Description:** `true` displays the calculated subtotals for sections of the report.

### sortColumn

- **Type:** string
- **Required:** No
- **Description:** Specifies the field on which to sort data in the report. Use `sortOrder` to specify the sort order.

### sortOrder

- **Type:** [SortOrder (enumeration of type string)](#sortorder-type)
- **Required:** No
- **Description:** Specifies the sort order. Use `sortColumn` to specify the field on which to sort.

### territoryHierarchyFilter

- **Type:** string
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** The territory name for a report drill down. If your organization uses territory management, some reports display Hierarchy links that allow you to drill down to different datasets based on the territory hierarchy.

### timeFrameFilter

- **Type:** [ReportTimeFrameFilter](#reporttimeframefilter-type)
- **Required:** No
- **Description:** Limits report results to records within a specified time frame.

### userFilter

- **Type:** string
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** The username for a report drill down. Some reports, such as opportunity and activity reports, display Hierarchy links that allow you to drill down to different datasets based on the user hierarchy.

## ChartAxis Type

An enumeration of type string that specifies the axis or axes to be used in charts.

## ChartPosition Type

An enumeration of type string that specifies the position of the chart in the report.

## ChartRangeType Type

An enumeration of type string that defines the report format.

## ChartSummary Type

ChartSummary defines how data in the chart is summarized. Valid values:

### Fields

#### aggregate

- **Type:** [ReportSummaryType (enumeration of type string)](#reportsummarytype-type)
- **Required:** No
- **Description:** Specifies the aggregation method—such as `Sum`, `Average`, `Min`, and `Max`—for the summary value. Use the `column` field to specify the summary value to use for the aggregation. You don't need to specify this field for RowCount or custom summary formulas.

#### axisBinding

- **Type:** [ChartAxis (enumeration of type string)](#chartaxis-type)
- **Required:** No
- **Description:** Specifies the axis or axes to use on the chart. Use the `column` field to specify the summary value to use for the axis.

#### column

- **Type:** string
- **Required:** Yes

## ChartType Type

An enumeration of type string that defines the chart type. For information on each of these chart types, see [Chart Types](https://help.salesforce.com/s/articleView?id=analytics.chart_types.htm&type=5) in Salesforce Help.

## CustomDetailFormulas Type

CustomDetailFormulas defines row-level formulas for reports.

### Fields

#### calculatedFormula

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom formula. For example, `AMOUNT:SUM + OPP_QUANTITY:SUM`

#### datatype

- **Type:** ReportCustomDetailFormulaDatatype
- **Required:** Yes
- **Description:** Required. Specifies the data type for formatting and display of the formula results.

#### description

- **Type:** string
- **Required:** No
- **Description:** The formula description. Maximum: 255 characters.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The internal development name of the formula, for example, `FORMULA1`. This name is used to reference custom formulas from other report components, including conditional highlighting.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name that identifies this formula.

#### scale

- **Type:** int
- **Required:** No
- **Description:** The formula result is calculated to the specified number of decimal places. Valid values `0` through `18`.

## ReportAggregate Type

ReportAggregate defines custom summary formulas on summary, matrix, and joined reports. For more information on these fields, see [Add a Summary Formula Column to a Report](https://help.salesforce.com/s/articleView?id=analytics.building_custom_summary_formulas.htm&type=5) in Salesforce Help.

### Fields

#### acrossGroupingContext

- **Type:** string
- **Required:** No
- **Description:** Defines the row grouping level at which you want your custom summary formula to be displayed. This field is available in API version 15.0.

#### calculatedFormula

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom summary formula. For example, `AMOUNT:SUM + OPP_QUANTITY:SUM`

#### datatype

- **Type:** [ReportAggregateDatatype (enumeration of type string)](#reportaggregatedatatype-type)
- **Required:** Yes
- **Description:** Required. Specifies the data type for formatting and display of the custom summary formula results.

#### description

- **Type:** string
- **Required:** No
- **Description:** The custom summary formula description. Maximum: 255 characters.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The internal development name of the custom summary formula, for example, `FORMULA1`. This name is used to reference custom summary formulas from other report components, including conditional highlighting.

#### downGroupingContext

- **Type:** string
- **Required:** No
- **Introduced:** API version 15.0
- **Description:** Defines the column grouping level at which you want your custom summary formula to be displayed.

#### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. `true` displays the formula result in the report. `false` doesn’t display the result in the report.

#### isCrossBlock

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 25.0
- **Description:** Determines whether the custom summary formula is a cross-block formula, which is available with joined reports. `true` indicates a cross-block custom summary formula. `false` indicates a standard custom summary formula.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom summary formula label (name).

#### reportType

- **Type:** string
- **Required:** No
- **Description:** Required for joined reports. Specifies the `reportType` of the blocks to which the `aggregate` can be added.

#### scale

- **Type:** int
- **Required:** No
- **Description:** The formula result is calculated to the specified number of decimal places. Valid values `0` through `18`.

## ReportAggregateDatatype Type

An enumeration of type string that specifies the data type for formatting and display of custom summary formula results.

## ReportAggregateFilter Type

ReportAggregateFilter defines custom summary formula filters on summary, matrix, and joined reports.

### Fields

#### aggregate

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the report aggregate to apply the filter to.

#### operator

- **Type:** string
- **Required:** Yes
- **Description:** Required. The filter operator.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The filter value.

## ReportAggregateReference Type

ReportAggregateReference defines the developer name used for custom summary formulas in joined reports.

### Fields

#### aggregate

- **Type:** string
- **Required:** Yes
- **Description:** Required. The `developerName` of the ReportAggregate, which specifies the custom summary formula used in a block of a joined report.

## ReportBlockInfo Type

ReportBlockInfo defines blocks in a joined report.

### Fields

#### aggregateReferences

- **Type:** [ReportAggregateReference[]](#reportaggregatereference-type)
- **Required:** No
- **Description:** Lists the `aggregates` that represent the custom summary formulas used in a joined report block.

#### blockId

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 25.0
- **Description:** Required. `blockId` is used in cross-block custom summary formulas and joined report charts to identify the block containing each summary field. `blockId` is assigned automatically. Valid values are B1 through B5.

#### joinTable

- **Type:** string
- **Required:** Yes
- **Description:** Required. Refers to the entity used to join blocks in a joined report. The entity provides a list of fields that are available for globally grouping across the blocks.

## ReportBucketField Type

ReportBucketField defines a bucket to be used in the report.

### Fields

#### bucketType

- **Type:** ReportBucketFieldType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Specifies the type of bucket. Valid values:

- text
- number
- picklist

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. A unique name used as the `<field>` value to display a bucket field in the column list and other report components, including sort, filter, list, group, and chart. Must be of the format `BucketField_name`. For example, `BucketField_BusinessSize`.

#### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The bucket field label. Maximum 40 characters. Any line breaks, tabs, or multiple spaces at the beginning or end of the label are removed. Any of these characters within the label are reduced to a single space.

#### nullTreatment

- **Type:** ReportFormulaNullTreatment (enumeration of type string)
- **Required:** No
- **Description:** For numeric bucket fields only. Specifies whether empty values are treated as zeros (`z`) or not (`n`).

#### otherBucketLabel

- **Type:** string
- **Required:** No
- **Description:** The label of the container for unbucketed values.

#### sourceColumnName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The source field that the bucket is applied to. For example, `SALES` or `INDUSTRY`.

#### useOther

- **Type:** boolean
- **Required:** No

#### values

- **Type:** [ReportBucketFieldValue[]](#reportbucketfieldvalue-type)
- **Required:** No
- **Description:** Defines one bucket value used in the bucket field.

While this name is plural, it represents a single bucket. In typical use, a bucket field contains multiple buckets.

## ReportBucketFieldSourceValue Type

### Fields

#### from

- **Type:** string
- **Required:** No

#### sourceValue

- **Type:** string
- **Required:** No

#### to

- **Type:** string
- **Required:** No

## ReportBucketFieldValue Type

ReportBucketFieldValue defines a bucket value used in the bucket field.

### Fields

#### sourceValues

- **Type:** [ReportBucketFieldSourceValue[]](#reportbucketfieldsourcevalue-type)
- **Required:** No
- **Description:** The value of a bucket in the bucket field.

In numeric buckets, the first value must only have `to` and last value must only have `from`. All other values must have both `to` and `from`.
- **Possible values:**
  - **sourceValue** — Used for picklist and text bucket fields. For picklists, describes the picklist item in the bucket. For example, the sourceValue of a bucket on `TYPE` could be `Customer`. For text, the full string for the item in the bucket. For example, the sourceValue of a bucket on `ADDRESS_STATE1` could be `NY`.
  - **from** — Used only on numeric bucket fields. A non-inclusive lower bound for a numeric bucket range. This value must be a number.
  - **to** — Used only on numeric bucket fields. The inclusive upper bound for a numeric bucket range. This value must be a number.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of a specific bucket value within the bucket field.

## ReportChart Type

ReportChart represents charts on summary, matrix, and joined reports.

### Fields

#### backgroundColor1

- **Type:** string
- **Required:** No
- **Description:** Specifies the beginning color (in HTML format) for a gradient color background.

#### backgroundColor2

- **Type:** string
- **Required:** No
- **Description:** Specifies the end color (in HTML format) for a gradient color background.

#### backgroundFadeDir

- **Type:** ChartBackgroundDirection (enumeration of type string)
- **Required:** No
- **Description:** Specifies the direction for a gradient color background. Use with `backgroundColor1` to specify the beginning color and `backgroundColor2` to specify the end color for the gradient design. Use white for both if you don’t want a background design.
- **Possible values:**
  - **Diagonal**
  - **LeftToRight**
  - **TopToBottom**

#### chartSummaries

- **Type:** [ChartSummary[]](#chartsummary-type)
- **Required:** No

#### chartType

- **Type:** [ChartType (enumeration of type string)](#charttype-type)
- **Required:** Yes

#### enableHoverLabels

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 17.0
- **Description:** Specifies whether to display values, labels, and percentages when hovering over charts. Hover details depend on chart type. Percentages apply to pie, donut, and funnel charts only.

#### expandOthers

- **Type:** boolean
- **Required:** No

#### groupingColumn

- **Type:** string
- **Required:** No
- **Description:** Specifies the field by which to group data. This data is displayed on the X-axis for vertical column charts and on the Y-axis for horizontal bar charts.

#### legendPosition

- **Type:** ChartLegendPosition (enumeration of type string)
- **Required:** No
- **Description:** Required.

The location of the legend with respect to the chart.
- **Possible values:**
  - **Bottom**
  - **OnChart**
  - **Right**

#### location

- **Type:** [ChartPosition (enumeration of type string)](#chartposition-type)
- **Required:** No
- **Description:** Required. Specifies whether the chart is displayed at the top or bottom of the report.

#### secondaryGroupingColumn

- **Type:** string
- **Required:** No
- **Description:** For grouped chart types: Specifies the field by which to group the data.

#### showAxisLabels

- **Type:** boolean
- **Required:** No
- **Description:** For bar and line charts: Specifies whether the chart displays names for each axis.

#### showPercentage

- **Type:** boolean
- **Required:** No

#### showTotal

- **Type:** boolean
- **Required:** No

#### showValues

- **Type:** boolean
- **Required:** No

#### size

- **Type:** [ReportChartSize (enumeration of type string)](#reportchartsize-type)
- **Required:** No
- **Description:** Required. Specifies the chart size.

#### summaryAggregate

- **Type:** [ReportSummaryType (enumeration of type string)](#reportsummarytype-type)
- **Required:** No
- **Description:** Defines how to summarize the chart data. For example, `Sum`. No longer supported in version API 17.0 and later. See `chartSummaries`.
- **Possible values:**
  - **Sum** — Total
  - **Average** — Average
  - **Maximum** — Largest value
  - **Minimum** — Smallest value
  - **Unique** — Unique values
  - **Median** — Median value
  - **Noop** — The summary is a no-op.
  - **None** — The field isn’t summarized.

#### summaryAxisManualRangeEnd

- **Type:** double
- **Required:** No
- **Description:** When specifying the axis range manually: Defines the ending value.

#### summaryAxisManualRangeStart

- **Type:** double
- **Required:** No
- **Description:** When specifying the axis range manually: Defines the starting value.

#### summaryAxisRange

- **Type:** [ChartRangeType (enumeration of type string)](#chartrangetype-type)
- **Required:** No
- **Description:** Required. For bar, line, and column charts: Defines whether to specify the axis range manually or automatically.

#### summaryColumn

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the field by which to summarize the chart data. Typically this field is displayed on the Y-axis. No longer supported in version API 17.0 and later. See `chartSummaries`.

#### textColor

- **Type:** string
- **Required:** No
- **Description:** The color (in HTML format) of the chart text and labels.

#### textSize

- **Type:** int (enumeration of type string)
- **Required:** No
- **Description:** The size of the chart text and labels.

The maximum size is 18. Larger values are shown at 18 points.
- **Possible values:**
  - **8**
  - **9**
  - **10**
  - **12**
  - **14**
  - **18**
  - **24**
  - **36**

#### title

- **Type:** string
- **Required:** No
- **Description:** The chart title. Max 255 characters.

#### titleColor

- **Type:** string
- **Required:** No
- **Description:** The color (in HTML format) of the title text.

#### titleSize

- **Type:** int (enumeration of type string)
- **Required:** No
- **Description:** The size of the title text.

The maximum size is 18. Larger values are shown at 18 points.
- **Possible values:**
  - **8**
  - **9**
  - **10**
  - **12**
  - **14**
  - **18**
  - **24**
  - **36**

## ReportChartSize Type

An enumeration of type string that specifies the chart size.

## ReportColorRange Type

ReportColorRange defines conditional highlighting for report summary data.

### Fields

#### aggregate

- **Type:** [ReportSummaryType (enumeration of type string)](#reportsummarytype-type)
- **Required:** No
- **Description:** Required. Defines how the field specified in `columnName` is summarized. For example, `Sum`.

#### columnName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the field whose value ranges are represented by background colors.

#### highBreakpoint

- **Type:** double
- **Required:** No
- **Description:** Required. Specifies the number that separates the mid color from the high color.

#### highColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the color (in HTML format) to represent data that falls into the high number range. This color spans from the `highBreakpoint` value.

#### lowBreakpoint

- **Type:** double
- **Required:** No
- **Description:** Required. Specifies the number that separates the low color from the mid color.

#### lowColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies a color (in HTML format) to represent data that falls into the low value range, below the `lowBreakpoint` value.

#### midColor

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies a color (in HTML format) to represent data that falls into the mid value range.

## ReportColumn Type

ReportColumn defines how fields (columns) are displayed in the report.

### Fields

#### aggregateTypes

- **Type:** [ReportSummaryType (enumeration of type string)[]](#reportsummarytype-type)
- **Required:** No
- **Description:** List that defines if and how each report field is summarized.

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field name. For example, `AGE` or `OPPORTUNITY_NAME`

#### isExtendedColumn

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** Indicates whether the column is extended (`true`) or not (`false`).

#### reverseColors

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** In historical trend reports, displays greater Date values as green and greater Amount values as red, reversing the default colors.

#### showChanges

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** In historical trend reports, adds a column displaying the difference between current and historical Date and Amount values.

## ReportCrossFilter Type

ReportCrossFilter represents the cross filter functionality in reports.

### Fields

#### criteriaItems

- **Type:** [ReportFilterItem[]](#reportfilteritem-type)
- **Required:** No
- **Description:** Represents the subfilters of a cross filter. There can be up to five subfilters. This field requires the following attributes.
- **Possible values:**
  - **Column**
  - **Operator**
  - **Value**

#### operation

- **Type:** ObjectFilterOperator (enumeration of type string)
- **Required:** Yes
- **Description:** The action indicating whether to include or exclude an object. Valid values: `with` and `without`.

#### primaryTableColumn

- **Type:** string
- **Required:** Yes
- **Description:** The field from the parent object used for the cross filter.

#### relatedTable

- **Type:** string
- **Required:** Yes
- **Description:** The child object used for the cross filter.

#### relatedTableJoinColumn

- **Type:** string
- **Required:** Yes
- **Description:** The field from the child object that is used to join the parent.

## ReportCustomDetailFormula Type

### Fields

#### calculatedFormula

- **Type:** string
- **Required:** Yes

#### dataType

- **Type:** string
- **Required:** Yes

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of this component. The description should explain the component's purpose and behavior so that administrators and developers understand when to use it.

#### developerName

- **Type:** string
- **Required:** Yes
- **Description:** The unique developer name of this component. Used as an API reference and must follow Salesforce identifier rules.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** The label that identifies this component in the Salesforce UI and in metadata listings. Character limits and translation behavior follow the enclosing type.

#### scale

- **Type:** int
- **Required:** Yes

## ReportCustomDetailFormulaDatatype Type

An enumeration of type string that specifies the data type for formatting and display of row-level formula results.

## ReportDataCategoryFilter Type

### Fields

#### dataCategory

- **Type:** string
- **Required:** Yes

#### dataCategoryGroup

- **Type:** string
- **Required:** Yes

#### operator

- **Type:** DataCategoryFilterOperation (enumeration of type string)
- **Required:** Yes

## ReportFilter Type

ReportFilter limits the report results by filtering data on specified fields.

### Fields

#### booleanFilter

- **Type:** string
- **Required:** No
- **Description:** Specifies filter logic conditions.

#### criteriaItems

- **Type:** [ReportFilterItem[]](#reportfilteritem-type)
- **Required:** No
- **Description:** The criteria by which you want to filter report data, either by comparing historical values or by applying a date range.

```
<criteriaItems>
   criteriaItems ReportFilterItem
   <column>Opportunity.Opportunity__hd$Amount__hst</column>
   <columnToColumn>false</columnToColumn>
   <operator>equals</operator>
   <snapshot>N_DAYS_AGO:90</snapshot>
   <value>100</value>
</criteriaItems>
```

#### language

- **Type:** Language (enumeration of type string)
- **Required:** No
- **Description:** The language used when a report filters against a picklist value using the operators `contains` or `startsWith`. For a list of valid language values, see [Language](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-translations.md).

## ReportFilterItem Type

ReportFilterItem limits the report results by filtering data on specified fields.

### Fields

#### column

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field in which to filter data. For example, `AMOUNT`

#### columnToColumn

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Indicates whether the filter is a column-to-column (field-to-field) filter.

Available in API version 29.0 and later for historical trending reports. Available in API version 48.0 and later for general reports.

#### isUnlocked

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 38.0
- **Description:** Optional. Indicates whether the report filter is unlocked (`true`) or locked (`false`). You can edit unlocked filters on the report run page in Lightning Experience. If unspecified, the default value is `false`.

#### operator

- **Type:** FilterOperation (enumeration of type string)
- **Required:** Yes
- **Description:** Required. An enumeration of type string that defines the operator used to filter the data, for example, `greaterThan`.
- **Possible values:**
  - **equals**
  - **notEqual**
  - **lessThan**
  - **greaterThan**
  - **lessOrEqual**
  - **greaterOrEqual**
  - **contains**
  - **notContain**
  - **startsWith**
  - **includes**
  - **excludes**
  - **within** — (`DISTANCE` criteria only)

#### snapshot

- **Type:** string
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Represents the date value, either relative (in the format `N_DAYS_AGO:2`) or absolute (in the format `yyyy-MM-dd`).

#### value

- **Type:** string
- **Required:** No
- **Description:** The value by which you want to filter the data, for example, `1000`. The Metadata API filter condition values don’t always match the values that you enter in the report wizard. For example, in the Metadata API dates are always converted to the US date format and values entered in a non-US English language can be converted to a standard US English equivalent.

## ReportFormat Type

An enumeration of type string that defines the report format.

## ReportFormattingRule Type

Defines conditional highlighting for report summary data. You can specify up to 5 formatting rules per report.

### Fields

#### aggregate

- **Type:** [ReportSummaryType (enumeration of type string)](#reportsummarytype-type)
- **Required:** No
- **Description:** Defines how the field specified in `columnName` is summarized. For example, `Sum`.

#### columnName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the field whose value ranges are represented by colors.

#### values

- **Type:** [ReportFormattingRuleValue[]](#reportformattingrulevalue-type)
- **Required:** No
- **Description:** Required. Specifies the background colors and associated ranges for formatted data values.

## ReportFormattingRuleValue Type

Specifies the background colors and associated ranges for formatted data values. You can specify up to 3 background colors and 0–3 range upper bounds. Valid values:

### Fields

#### backgroundColor

- **Type:** string
- **Required:** No
- **Description:** (Required) Specifies a highlighting color for the field in `columnName`. Must be a valid hex color string such as #54C254. At least one color is required. You can optionally specify a different color for up to 3 ranges as determined by `rangeUpperBound`. If you don’t specify a color for a particular range, the background is transparent.

#### rangeUpperBound

- **Type:** double
- **Required:** No
- **Description:** Delineates a range to which a background color applies. If you don’t specify an upper bound for a particular range, the bound is assumed to be plus infinity. The following example sets the background color for the Sales column to #B50E03 for aggregate sales less than or equal to 100, sets no background for sales from 100 to 1000, and sets the background color to #006714 for sales greater than 1000.

```
<formattingRules>
	<aggregate>Sum</aggregate>
	<columnName>Sales</columnName>
        <values>
            <backgroundColor>#B50E03</backgroundColor> 
            <rangeUpperBound>100.0</rangeUpperBound>
        </values>
        <values>
            <rangeUpperBound>1000.0</rangeUpperBound>
        </values>
        <values>
            <backgroundColor>#006714</backgroundColor>
        </values>
</formattingRules>
```

## ReportFormattingSummaryType Type

An enumeration of type string that defines how report fields are summarized.

## ReportGrouping Type

ReportGrouping defines how to group, subtotal, and sort data for summary, matrix, and joined reports.

### Fields

#### aggregateType

- **Type:** ReportAggrType (enumeration of type string)
- **Required:** No
- **Description:** The type of aggregate value to sort by.
- **Possible values:**
  - **Sum**
  - **Average**
  - **Maximum**
  - **Minimum**
  - **RowCount**
  - **Unique**
  - **Median**
  - **Noop**

#### dateGranularity

- **Type:** [UserDateGranularity (enumeration of type string)](#userdategranularity-type)
- **Required:** No
- **Description:** When grouping by a date field, the time period by which to group.

#### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The field by which you want to summarize data. For example, `CAMPAIGN_SOURCE`

#### hierarchyApiName

- **Type:** string
- **Required:** No
- **Description:** The hierarchy API name for this report.

#### sortByName

- **Type:** string
- **Required:** No
- **Description:** The API name of the column, aggregate, or custom summary field used to order the grouping.

#### sortOrder

- **Type:** [SortOrder (enumeration of type string)](#sortorder-type)
- **Required:** Yes
- **Description:** Required. Whether to sort data in ascending or descending alphabetical and numerical order.

#### sortType

- **Type:** ReportSortType (enumeration of type string)
- **Required:** No
- **Description:** Indicates if the grouping is sorted by a column, aggregate, or custom summary field.
- **Possible values:**
  - **Column**
  - **Aggregate**
  - **CustomSummaryFormula**

## ReportHistoricalSelector Type

ReportHistoricalSelector defines a date range for historical data.

### Fields

#### snapshot

- **Type:** string[]
- **Required:** No
- **Introduced:** API version 29.0
- **Description:** Represents the date value to apply a historical filter, either relative (in the format `N_DAYS_AGO:2`) or absolute (in the format `yyyy-MM-dd`). If unspecified, it’s assumed that the filter is applied to all the columns the user sees.

## ReportParam Type

ReportParam represents settings specific to a report type, especially options that let you filter a report to certain useful subsets.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies a specific `reportType` setting.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required. The setting value.

## ReportSummaryType Type

An enumeration of type string that defines how report fields are summarized.

## ReportTimeFrameFilter Type

ReportTimeFrameFilter represents the report time period.

### Fields

#### dateColumn

- **Type:** string
- **Required:** Yes
- **Description:** Required. The date field on which to filter data. For example, `CLOSE_DATE`

#### endDate

- **Type:** date
- **Required:** No
- **Description:** When `interval` is `INTERVAL_CUSTOM`, specifies the end of the custom time period.

#### interval

- **Type:** [UserDateInterval (enumeration of type string)](#userdateinterval-type)
- **Required:** Yes
- **Description:** Required. Specifies the period.

#### startDate

- **Type:** date
- **Required:** No
- **Description:** When `interval` is `INTERVAL_CUSTOM`, specifies the start of the custom time period.

## SortOrder Type

An enumeration of type string that defines the order in which data is sorted in the report fields.

## UserDateGranularity Type

An enumeration of type string that defines the time period by which to group data.

## UserDateInterval Type

An enumeration of type string that defines the period.

## Declarative Metadata Sample Definition

A sample XML snippet using cross filters to build an Accounts report for cases where case status isn’t closed:

```
    <crossFilters>
        <criteriaItems>
            <column>Status</column>
            <operator>notequal</operator>
            <value>Closed</value>
        </criteriaItems>
        <operation>with</operation>
        <primaryTableColumn>ACCOUNT_ID</primaryTableColumn>
        <relatedTable>Case</relatedTable>
        <relatedTableJoinColumn>Account</relatedTableJoinColumn>
    </crossFilters>
```

**note:** This sample was generated using the API version 23.0.

## Declarative Metadata Sample Definition

A sample XML report definition:

```
<?xml version="1.0" encoding="UTF-8"?>
<Report xmlns="http://soap.sforce.com/2006/04/metadata">
    <aggregates>
        <acrossGroupingContext>CRT_Object__c$Id</acrossGroupingContext>
        <calculatedFormula>PREVGROUPVAL(CRT_Object__c.Currency__c:AVG, CRT_Object__c.Id) *
                PARENTGROUPVAL(CRT_Object__c.Number__c:MAX, CRT_Object__c.CreatedBy.Name, 
                COLUMN_GRAND_SUMMARY)/RowCount</calculatedFormula>
        <datatype>number</datatype>
        <developerName>FORMULA1</developerName>
        <downGroupingContext>CRT_Object__c$CreatedBy</downGroupingContext>
        <isActive>true</isActive>
        <masterLabel>CurrCSF</masterLabel>
        <scale>2</scale>
    </aggregates>
    <aggregates>
        <acrossGroupingContext>CRT_Object__c$LastModifiedDate</acrossGroupingContext>
        <calculatedFormula>IF(RowCount&gt;10, 
                BLANKVALUE(ROUND(PREVGROUPVAL(CRT_Object__c.Currency__c:SUM, 
                CRT_Object__c.LastModifiedDate),3), 
                PARENTGROUPVAL(CRT_Object__c.Number__c:SUM, ROW_GRAND_SUMMARY, 
                CRT_Object__c.Id))  , 1000)</calculatedFormula>
        <datatype>number</datatype>
        <developerName>FORMULA2</developerName>
        <downGroupingContext>GRAND_SUMMARY</downGroupingContext>
        <isActive>true</isActive>
        <masterLabel>numCSF</masterLabel>
        <scale>2</scale>
    </aggregates>
    <buckets>
        <bucketType>number</bucketType>
        <developerName>BucketField_BusinessSize</developerName>
        <masterLabel>NumericBucket</masterLabel>
        <nullTreatment>z</nullTreatment>
        <sourceColumnName>SALES</sourceColumnName>
        <values>
            <sourceValues>
                <to>10000</to>
            </sourceValues>
            <value>low</value>
        </values>
        <values>
            <sourceValues>
                <from>10000</from>
                <to>25000</to>
            </sourceValues>
            <value>mid</value>
        </values>
        <values>
            <sourceValues>
                <from>25000</from>
            </sourceValues>
            <value>high</value>
        </values>
    </buckets>
    <buckets>
        <bucketType>text</bucketType>
        <developerName>BucketField_Region</developerName>
        <masterLabel>TextBucket</masterLabel>
        <nullTreatment>n</nullTreatment>
        <otherBucketLabel>Other</otherBucketLabel>
        <sourceColumnName>ADDRESS1_STATE</sourceColumnName>
        <values>
            <sourceValues>
                <sourceValue>CA</sourceValue>
            </sourceValues>
            <value>west</value>
        </values>
        <values>
            <sourceValues>
                <sourceValue>NY</sourceValue>
            </sourceValues>
            <sourceValues>
                <sourceValue>Ontario</sourceValue>
            </sourceValues>
            <value>east</value>
        </values>
    </buckets>
    <chart>
        <backgroundColor1>#FFFFFF</backgroundColor1>
        <backgroundColor2>#FFFFFF</backgroundColor2>
        <backgroundFadeDir>Diagonal</backgroundFadeDir>
        <chartSummaries>
            <axisBinding>y</axisBinding>
            <column>FORMULA1</column>
        </chartSummaries>
        <chartSummaries>
            <axisBinding>y</axisBinding>
            <column>FORMULA2</column>
        </chartSummaries>
        <chartSummaries>
            <aggregate>Maximum</aggregate>
            <axisBinding>y</axisBinding>
            <column>CRT_Object__c$Number__c</column>
        </chartSummaries>
        <chartSummaries>
            <axisBinding>y</axisBinding>
            <column>RowCount</column>
        </chartSummaries>
        <chartType>VerticalColumn</chartType>
        <groupingColumn>CRT_Object__c$LastModifiedDate</groupingColumn>
        <legendPosition>Right</legendPosition>
        <location>CHART_TOP</location>
        <size>Medium</size>
        <summaryAxisRange>Auto</summaryAxisRange>
        <textColor>#000000</textColor>
        <textSize>12</textSize>
        <titleColor>#000000</titleColor>
        <titleSize>18</titleSize>
    </chart>
    <columns>
        <field>CRT_Object__c$Name</field>
    </columns>
    <columns>
        <aggregateTypes>Average</aggregateTypes>
        <field>CRT_Object__c$Currency__c</field>
    </columns>
    <columns>
        <aggregateTypes>Maximum</aggregateTypes>
        <field>CRT_Object__c$Number__c</field>
    </columns>
    <columns>
        <field>BucketField__Region</field>
    </columns>
    <format>Matrix</format>
    <groupingsAcross>
        <dateGranularity>Day</dateGranularity>
        <field>CRT_Object__c$Id</field>
        <sortOrder>Asc</sortOrder>
    </groupingsAcross>
    <groupingsAcross>
        <dateGranularity>Year</dateGranularity>
        <field>CRT_Object__c$LastModifiedDate</field>
        <sortOrder>Asc</sortOrder>
    </groupingsAcross>
    <groupingsDown>
        <dateGranularity>Day</dateGranularity>
        <field>CRT_Object__c$CreatedBy</field>
        <sortOrder>Asc</sortOrder>
    </groupingsDown>
    <groupingsDown>
        <dateGranularity>Day</dateGranularity>
        <field>CRT_Object__c$Currency__c</field>
        <sortOrder>Desc</sortOrder>
    </groupingsDown>
    <name>CrtMMVC</name>
    <reportType>CRT1__c</reportType>
    <scope>organization</scope>
    <showDetails>false</showDetails>
    <timeFrameFilter>
        <dateColumn>CRT_Object__c$CreatedDate</dateColumn>
        <interval>INTERVAL_CUSTOM</interval>
    </timeFrameFilter>
</Report>
```

## Declarative Metadata Sample Definition for a Joined Report

A sample XML report definition:

```
<?xml version="1.0" encoding="UTF-8"?>
<Report xmlns="http://soap.sforce.com/2006/04/metadata">
<!-- This is a cross-block custom summary formula. Note that the calculated formula reference for a blocks reference uses the BlockId#Aggregate. -->
    <aggregates>
        <calculatedFormula>B1#AMOUNT:SUM+B2#EMPLOYEES:SUM</calculatedFormula>
        <datatype>number</datatype>
        <developerName>FORMULA</developerName>
        <isActive>true</isActive>
        <isCrossBlock>true</isCrossBlock>
        <masterLabel>Cross-Block CSF Example</masterLabel>
        <scale>2</scale>
    </aggregates>
<!-- This is a standard custom summary formula. Note that the calculated formula reference does not have block reference but just the aggregate name of the report type associated (Opportunity).-->
    <aggregates>
        <calculatedFormula>AMOUNT:SUM</calculatedFormula>
        <developerName>FORMULA2</developerName>
        <isActive>true</isActive>
        <isCrossBlock>false</isCrossBlock>
        <masterLabel>Standard CSF Example</masterLabel>
        <reportType>Opportunity</reportType>
        <scale>2</scale>
    </aggregates>
    <block>
      <blockInfo>
<!-- This is how the block defines that the custom summary formula should be referenced. In this example, it’s the in standard FORMULA 2 defined above. This block report has blockID B1.-->
        <aggregateReferences>    
          <aggregate>FORMULA2</aggregate>
        </aggregateReference>
        <blockId>B1</blockId>
        <joinTable>a</joinTable>
      </blockInfo>
      <columns>
        <field>TYPE</field>
      </columns>
      <format>Summary</format>
      <name>Opportunities BLock 3</name>
      <params>
        <name>role_territory</name>
        <value>role</value>
      </params>
      <params>
        <name>terr</name>
        <value>all</value>
      </params>
      <params>
        <name>open</name>
        <value>all</value>
      </params>
      <params>
        <name>probability</name>
        <value>0</value>
      </params>
      <params>
        <name>co</name>
        <value>1</value>
      </params>
      <reportType>Opportunity</reportType>
      <scope>organization</scope>
      <timeFrameFilter>
        <dateColumn>CLOSE_DATE</dateColumn>
        <interval>INTERVAL_CUSTOM</interval>
      </timeFrameFilter>
    </block>
    <block>
      <blockInfo>
<!-- This is how the block defines that the custom summary formula should be referenced. In this example, it’s the cross-block custom summary formula FORMULA 1 defined above. This block report has blockId B2.-->
        <aggregateReferences>
          <aggregate>FORMULA1</aggregate>
        </aggregateReferences>
        <blockId>B2</blockId>
        <joinTable>a</joinTable>
      </blockInfo>
      <columns>
        <field>USERS.NAME</field>
      </columns>
      <columns>
        <field>TYPE</field>
      </columns>
      <columns>
         <field>DUE_DATE</field>
      </columns>
      <columns>
        <field>LAST_UPDATE</field>
      </columns>
      <columns>
        <field>ADDRESS1_STATE</field>
      </columns>
      <format>Summary</format
      <name>Accounts block 5</name>
      <params>
        <name>terr</name>
        <value>all</value>
      </params>
      <params>
        <name>co</name>
        <value>1</value>
      </params>
      <reportType>AccountList</reportType>
      <scope>organization</scope>
      <timeFrameFilter>
        <dateColumn>CREATED_DATE</dateColumn>
        <interval>INTERVAL_CUSTOM</interval>
      </timeFrameFilter>
    </block>
    <blockInfo>
      <blockId xsi:nil="true"/>
      <joinTable>a</joinTable>
    </blockInfo>
<chart>
        <backgroundColor1>#FFFFFF</backgroundColor1>
        <backgroundColor2>#FFFFFF</backgroundColor2>
        <backgroundFadeDir>Diagonal</backgroundFadeDir>
        <chartSummaries>
            <axisBinding>y</axisBinding>
<!-- This is how chart aggregates are designed in multiblock. We're using RowCount from Block 1.-->
            <column>B1#RowCount</column>
        </chartSummaries>
        <chartType>HorizontalBar</chartType>
        <enableHoverLabels>false</enableHoverLabels>
        <expandOthers>true</expandOthers>
        <groupingColumn>ACCOUNT_NAME</groupingColumn>
        <location>CHART_TOP</location>
        <showAxisLabels>true</showAxisLabels>
        <showPercentage>false</showPercentage>
        <showTotal>false</showTotal>
        <showValues>false</showValues>
        <size>Medium</size>
        <summaryAxisRange>Auto</summaryAxisRange>
        <textColor>#000000</textColor>
        <textSize>12</textSize>
        <titleColor>#000000</titleColor>
        <titleSize>18</titleSize>
    </chart>
    <format>MultiBlock</format>
    <groupingsDown>
        <dateGranularity>Day</dateGranularity>
        <field>ACCOUNT_NAME</field>
        <sortOrder>Asc</sortOrder>
    </groupingsDown>
    <name>mb_mbapi</name>
    <reportType>Opportunity</reportType>
    <showDetails>true</showDetails>
</Report>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

