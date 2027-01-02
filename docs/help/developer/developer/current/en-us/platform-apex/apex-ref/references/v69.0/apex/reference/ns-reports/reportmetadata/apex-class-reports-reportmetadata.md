---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 573d4a64e310e775e9c44db8fed9389f819189b97ef7e22161931cf031226395
title: ReportMetadata Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportmetadata/apex-class-reports-reportmetadata.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportmetadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22faa7674fa5568c2251bb3054dfda4c010889338dccfb39596e2b76cadc654a
products:
  - Salesforce Platform
---

# ReportMetadata Class

Contains report metadata for a tabular, summary, or matrix report.

## Namespace

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

Report metadata gives information about the report as a whole, such as the report type, format, summary fields, row or column groupings, and filters that are saved to the report. You can use the `ReportMetadata` class to retrieve report metadata and to set metadata that can be used to filter a report.

## ReportMetadata Methods

The following are methods for `ReportMetadata`. All are instance methods.

-   **[getAggregates()](#getaggregates)**  


    Returns unique identifiers for summary or custom summary formula fields in the report.

-   **[getBuckets()](#getbuckets)**  


    Returns a list of bucket fields in the report.

-   **[getCrossFilters()](#getcrossfilters)**  


    Returns information about cross filters applied to a report.

-   **[getCurrencyCode()](#getcurrencycode)**  


    Returns report currency, such as USD, EUR, or GBP, for an organization that has multicurrency enabled. The value is `null` if the organization does not have multicurrency enabled.

-   **[getCustomSummaryFormula()](#getcustomsummaryformula)**  


    Returns information about custom summary formulas in a report.

-   **[getDescription()](#getdescription)**  


    Returns the description of the report.

-   **[getDetailColumns()](#getdetailcolumns)**  


    Returns unique API names (column names) for the fields that contain detailed data. For example, the method might return the following values: “OPPORTUNITY_NAME, TYPE, LEAD_SOURCE, AMOUNT.”

-   **[getDeveloperName()](#getdevelopername)**  


    Returns the report API name. For example, the method might return the following value: “Closed_Sales_This_Quarter.”

-   **[getDivision()](#getdivision)**  


    Returns the division specified in the report.

-   **[getGroupingsAcross()](#getgroupingsacross)**  


    Returns column groupings in a report.

-   **[getGroupingsDown()](#getgroupingsdown)**  


    Returns row groupings for a report.

-   **[getHasDetailRows()](#gethasdetailrows)**  


    Indicates whether the report has detail rows.

-   **[getHasRecordCount()](#gethasrecordcount)**  


    Indicates whether the report shows the total number of records.

-   **[getHistoricalSnapshotDates()](#gethistoricalsnapshotdates)**  


    Returns a list of historical snapshot dates.

-   **[getId()](#getid)**  


    Returns the unique report ID.

-   **[getName()](#getname)**  


    Returns the report name.

-   **[getReportBooleanFilter()](#getreportbooleanfilter)**  


    Returns logic to parse custom field filters. The value is `null` when filter logic is not specified.

-   **[getReportFilters()](#getreportfilters)**  


    Returns a list of each custom filter in the report along with the field name, filter operator, and filter value.

-   **[getReportFormat()](#getreportformat)**  


    Returns the format of the report.

-   **[getReportType()](#getreporttype)**  


    Returns the unique API name and display name for the report type.

-   **[getScope()](#getscope)**  


    Returns the API name for the scope defined for the report. Scope values depend on the report type.

-   **[getShowGrandTotal()](#getshowgrandtotal)**  


    Indicates whether the report shows the grand total.

-   **[getShowSubtotals()](#getshowsubtotals)**  


    Indicates whether the report shows subtotals, such as column or row totals.

-   **[getSortBy()](#getsortby)**  


    Returns the list of columns on which the report is sorted. Currently, you can sort on only one column.

-   **[getStandardDateFilter()](#getstandarddatefilter)**  


    Returns information about the standard date filter for the report, such as the start date, end date, date range, and date field API name.

-   **[getStandardFilters()](#getstandardfilters)**  


    Returns a list of standard filters for the report.

-   **[getTopRows()](#gettoprows)**  


    Returns information about a row limit filter, including the number of rows returned and the sort order.

-   **[setAggregates(aggregates)](#setaggregatesaggregates)**  


    Sets unique identifiers for standard or custom summary formula fields in the report.

-   **[setBuckets(buckets)](#setbucketsbuckets)**  


    Creates bucket fields in a report.

-   **[setCrossFilters(crossFilters)](#setcrossfilterscrossfilters)**  


    Applies cross filters to a report.

-   **[setCurrencyCode(currencyCode)](#setcurrencycodecurrencycode)**  


    Sets the currency, such as USD, EUR, or GBP, for report summary fields in an organization that has multicurrency enabled.

-   **[setCustomSummaryFormula(customSummaryFormula)](#setcustomsummaryformulacustomsummaryformula)**  


    Adds a custom summary formula to a report.

-   **[setDescription(description)](#setdescriptiondescription)**  


    Sets the description of the report.

-   **[setDetailColumns(detailColumns)](#setdetailcolumnsdetailcolumns)**  


    Sets the unique API names for the fields that contain detailed data—for example, `OPPORTUNITY_NAME`, `TYPE`, `LEAD_SOURCE`, or `AMOUNT`.

-   **[setDeveloperName(developerName)](#setdevelopernamedevelopername)**  


    Sets the report API name—for example, `Closed_Sales_This_Quarter`.

-   **[setDivision(division)](#setdivisiondivision)**  


    Sets the division of the report.

-   **[setGroupingsAcross(groupingInfo)](#setgroupingsacrossgroupinginfo)**  


    Sets column groupings in a report.

-   **[setGroupingsDown(groupingInfo)](#setgroupingsdowngroupinginfo)**  


    Sets row groupings for a report.

-   **[setHasDetailRows(hasDetailRows)](#sethasdetailrowshasdetailrows)**  


    Specifies whether the report has detail rows.

-   **[setHasRecordCount(hasRecordCount)](#sethasrecordcounthasrecordcount)**  


    Specifies whether the report is configured to show the total number of records.

-   **[setHistoricalSnapshotDates(historicalSnapshot)](#sethistoricalsnapshotdateshistoricalsnapshot)**  


    Sets a list of historical snapshot dates.

-   **[setId(id)](#setidid)**  


    Sets the unique report ID.

-   **[setName(name)](#setnamename)**  


    Sets the report name.

-   **[setReportBooleanFilter(reportBooleanFilter)](#setreportbooleanfilterreportbooleanfilter)**  


    Sets logic to parse custom field filters.

-   **[setReportFilters(reportFilters)](#setreportfiltersreportfilters)**  


    Sets a list of each custom filter in the report along with the field name, filter operator, and filter value.

-   **[setReportFormat(format)](#setreportformatformat)**  


    Sets the format of the report.

-   **[setReportType(reportType)](#setreporttypereporttype)**  


    Sets the unique API name and display name for the report type.

-   **[setScope(scopeName)](#setscopescopename)**  


    Sets the API name for the scope defined for the report. Scope values depend on the report type.

-   **[setShowGrandTotal(showGrandTotal)](#setshowgrandtotalshowgrandtotal)**  


    Specifies whether the report shows the grand total.

-   **[setShowSubtotals(showSubtotals)](#setshowsubtotalsshowsubtotals)**  


    Specifies whether the report shows subtotals, such as column or row totals.

-   **[setSortBy(column)](#setsortbycolumn)**  


    Sets the list of columns on which the report is sorted. Currently, you can only sort on one column.

-   **[setStandardDateFilter(dateFilter)](#setstandarddatefilterdatefilter)**  


    Sets the standard date filter—which includes the start date, end date, date range, and date field API name—for the report.

-   **[setStandardFilters(filters)](#setstandardfiltersfilters)**  


    Sets one or more standard filters on the report.

-   **[setTopRows(topRows)](#settoprowstoprows)**  


    Applies a row limit filter to a report.


### getAggregates()

Returns unique identifiers for summary or custom summary formula fields in the report.

#### Syntax

`public LIST<String> getAggregates()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

#### Usage

For example:

-   `a!Amount` represents the average for the `Amount` column.
-   `s!Amount` represents the sum of the `Amount` column.
-   `m!Amount` represents the minimum value of the `Amount` column.
-   `x!Amount` represents the maximum value of the `Amount` column.
-   `s!<customfieldID>` represents the sum of a custom field column. For custom fields and custom report types, the identifier is a combination of the summary type and the field ID.

### getBuckets()

Returns a list of bucket fields in the report.

#### Signature

`public List<Reports.BucketField> getBuckets()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.BucketField](https://developer.salesforce.com/docs/platform/apex-ref/references/bucketfield/apex-class-reports-bucketfield.md#bucketfield-class)>

### getCrossFilters()

Returns information about cross filters applied to a report.

#### Signature

`public Reports.CrossFilter getCrossFilters()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.CrossFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/crossfilter/apex-class-reports-crossfilter.md#crossfilter-class)>

### getCurrencyCode()

Returns report currency, such as USD, EUR, or GBP, for an organization that has multicurrency enabled. The value is `null` if the organization does not have multicurrency enabled.

#### Syntax

`public String getCurrencyCode()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getCustomSummaryFormula()

Returns information about custom summary formulas in a report.

#### Signature

`public Map<String,Reports.ReportCsf> getCustomSummaryFormula()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),[Reports.ReportCsf](https://developer.salesforce.com/docs/platform/apex-ref/references/reportcsf/apex-class-reports-reportcsf.md#reportcsf-class)>

### getDescription()

Returns the description of the report.

#### Signature

`public String getDescription()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDetailColumns()

Returns unique API names (column names) for the fields that contain detailed data. For example, the method might return the following values: “OPPORTUNITY_NAME, TYPE, LEAD_SOURCE, AMOUNT.”

#### Syntax

`public LIST<String> getDetailColumns()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### getDeveloperName()

Returns the report API name. For example, the method might return the following value: “Closed_Sales_This_Quarter.”

#### Syntax

`public String getDeveloperName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getDivision()

Returns the division specified in the report.

**note:** Reports that use standard filters (such as My Cases or My Team’s Accounts) show records in all divisions. These reports can’t be further limited to a specific division.

#### Signature

`public String getDivision()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getGroupingsAcross()

Returns column groupings in a report.

#### Syntax

`public LIST<Reports.GroupingInfo> getGroupingsAcross()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.GroupingInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/groupinginfo/apex-class-reports-groupinginfo.md#groupinginfo-class)>

#### Usage

The identifier is:

-   An empty array for reports in summary format, because summary reports don't include column groupings
-   `BucketField_(ID)` for bucket fields, where ID is a placeholder value.
-   The ID of a custom field when the custom field is used for a column grouping

### getGroupingsDown()

Returns row groupings for a report.

#### Syntax

`public LIST<Reports.GroupingInfo> getGroupingsDown()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.GroupingInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/groupinginfo/apex-class-reports-groupinginfo.md#groupinginfo-class)>

#### Usage

The identifier is:

-   `BucketField_(ID)` for bucket fields, where ID is a placeholder value.
-   The ID of a custom field when the custom field is used for grouping

### getHasDetailRows()

Indicates whether the report has detail rows.

#### Signature

`public Boolean getHasDetailRows()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getHasRecordCount()

Indicates whether the report shows the total number of records.

#### Signature

`public Boolean getHasRecordCount()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getHistoricalSnapshotDates()

Returns a list of historical snapshot dates.

#### Syntax

`public LIST<String> getHistoricalSnapshotDates()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

### getId()

Returns the unique report ID.

#### Syntax

`public Id getId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### getName()

Returns the report name.

#### Syntax

`public String getName()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getReportBooleanFilter()

Returns logic to parse custom field filters. The value is `null` when filter logic is not specified.

#### Syntax

`public String getReportBooleanFilter()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getReportFilters()

Returns a list of each custom filter in the report along with the field name, filter operator, and filter value.

#### Syntax

`public LIST<Reports.ReportFilter> getReportFilters()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.ReportFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/reportfilter/apex-class-reports-reportfilter.md#reportfilter-class)>

### getReportFormat()

Returns the format of the report.

#### Syntax

`public Reports.ReportFormat getReportFormat()`



#### Return Value

Type: [Reports.ReportFormat](https://developer.salesforce.com/docs/platform/apex-ref/references/reportformat/apex-enum-reports-reportformat.md)

#### Usage

This value can be:

-   `TABULAR`
-   `SUMMARY`
-   `MATRIX`

### getReportType()

Returns the unique API name and display name for the report type.

#### Syntax

`public Reports.ReportType getReportType()`



#### Return Value

Type: [Reports.ReportType](https://developer.salesforce.com/docs/platform/apex-ref/references/reporttype/apex-class-reports-reporttype.md#reporttype-class)

### getScope()

Returns the API name for the scope defined for the report. Scope values depend on the report type.

#### Signature

`public String getScope()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getShowGrandTotal()

Indicates whether the report shows the grand total.

#### Signature

`public Boolean getShowGrandTotal()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getShowSubtotals()

Indicates whether the report shows subtotals, such as column or row totals.

#### Signature

`public Boolean getShowSubtotals()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### getSortBy()

Returns the list of columns on which the report is sorted. Currently, you can sort on only one column.

#### Signature

`public List<Reports.SortColumn> getSortBy()`



#### Return Value

Type: List\<[Reports.SortColumn](https://developer.salesforce.com/docs/platform/apex-ref/references/sortcolumn/apex-class-reports-sortcolumn.md#sortcolumn-class)>

### getStandardDateFilter()

Returns information about the standard date filter for the report, such as the start date, end date, date range, and date field API name.

#### Signature

`public Reports.StandardDateFilter getStandardDateFilter()`



#### Return Value

Type: [Reports.StandardDateFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/standarddatefilter/apex-class-reports-standarddatefilter.md#standarddatefilter-class)

### getStandardFilters()

Returns a list of standard filters for the report.

#### Signature

`public List<Reports.StandardFilter> getStandardFilters()`



#### Return Value

Type: List\<[Reports.StandardFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/standardfilter/apex-class-reports-standardfilter.md#standardfilter-class)>

### getTopRows()

Returns information about a row limit filter, including the number of rows returned and the sort order.

#### Signature

`public Reports.TopRows getTopRows()`



#### Return Value

Type: [Reports.TopRows](https://developer.salesforce.com/docs/platform/apex-ref/references/toprows/apex-class-reports-toprows.md#toprows-class)

### setAggregates(aggregates)

Sets unique identifiers for standard or custom summary formula fields in the report.

#### Signature

`public void setAggregates(List<String> aggregates)`



#### Parameters

-   **_aggregates_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>


#### Return Value

Type: void

### setBuckets(buckets)

Creates bucket fields in a report.

#### Signature

`public void setBuckets(List<Reports.BucketField> buckets)`



#### Parameters

-   **_buckets_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.BucketField](https://developer.salesforce.com/docs/platform/apex-ref/references/bucketfield/apex-class-reports-bucketfield.md#bucketfield-class)\>


#### Return Value

Type: void

### setCrossFilters(crossFilters)

Applies cross filters to a report.

#### Signature

`public void setCrossFilters(List<Reports.CrossFilter> crossFilters)`



#### Parameters

-   **_crossFilter_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.CrossFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/crossfilter/apex-class-reports-crossfilter.md#crossfilter-class)\>


#### Return Value

Type: void

### setCurrencyCode(currencyCode)

Sets the currency, such as USD, EUR, or GBP, for report summary fields in an organization that has multicurrency enabled.

#### Signature

`public void setCurrencyCode(String currencyCode)`



#### Parameters

-   **_currencyCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setCustomSummaryFormula(customSummaryFormula)

Adds a custom summary formula to a report.

#### Signature

`public void setCustomSummaryFormula(MAP<String,Reports.ReportCsf> customSummaryFormula)`



#### Parameters

-   **_customSummaryFormula_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), [Reports.ReportCsf](https://developer.salesforce.com/docs/platform/apex-ref/references/reportcsf/apex-class-reports-reportcsf.md#reportcsf-class)\>


#### Return Value

Type: void

### setDescription(description)

Sets the description of the report.

#### Signature

`public void setDescription(String description)`



#### Parameters

-   **_description_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setDetailColumns(detailColumns)

Sets the unique API names for the fields that contain detailed data—for example, `OPPORTUNITY_NAME`, `TYPE`, `LEAD_SOURCE`, or `AMOUNT`.

#### Signature

`public void setDetailColumns(List<String> detailColumns)`



#### Parameters

-   **_detailColumns_**:

    Type: List\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>


#### Return Value

Type: void

### setDeveloperName(developerName)

Sets the report API name—for example, `Closed_Sales_This_Quarter`.

#### Signature

`public void setDeveloperName(String developerName)`



#### Parameters

-   **_developerName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setDivision(division)

Sets the division of the report.

**note:** Reports that use standard filters (such as My Cases or My Team’s Accounts) show records in all divisions. These reports can’t be further limited to a specific division.

#### Signature

`public void setDivision(String division)`



#### Parameters

-   **_division_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setGroupingsAcross(groupingInfo)

Sets column groupings in a report.

#### Signature

`public void setGroupingsAcross(List<Reports.GroupingInfo> groupingInfo)`



#### Parameters

-   **_groupingInfo_**:

    Type: List\<[Reports.GroupingInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/groupinginfo/apex-class-reports-groupinginfo.md#groupinginfo-class)\>


#### Return Value

Type: void

### setGroupingsDown(groupingInfo)

Sets row groupings for a report.

#### Signature

`public void setGroupingsDown(List<Reports.GroupingInfo> groupingInfo)`



#### Parameters

-   **_groupingInfo_**:

    Type: List\<[Reports.GroupingInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/groupinginfo/apex-class-reports-groupinginfo.md#groupinginfo-class)\>


#### Return Value

Type: void

### setHasDetailRows(hasDetailRows)

Specifies whether the report has detail rows.

#### Signature

`public void setHasDetailRows(Boolean hasDetailRows)`



#### Parameters

-   **_hasDetailRows_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setHasRecordCount(hasRecordCount)

Specifies whether the report is configured to show the total number of records.

#### Signature

`public void setHasRecordCount(Boolean hasRecordCount)`



#### Parameters

-   **_hasRecordCount_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setHistoricalSnapshotDates(historicalSnapshot)

Sets a list of historical snapshot dates.

#### Syntax

`public Void setHistoricalSnapshotDates(LIST<String> historicalSnapshot)`



#### Parameters

-   **_historicalSnapshot_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)\>


#### Return Value

Type: Void

### setId(id)

Sets the unique report ID.

#### Signature

`public void setId(Id id)`



#### Parameters

-   **_id_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: void

### setName(name)

Sets the report name.

#### Signature

`public void setName(String name)`



#### Parameters

-   **_name_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setReportBooleanFilter(reportBooleanFilter)

Sets logic to parse custom field filters.

#### Syntax

`public Void setReportBooleanFilter(String reportBooleanFilter)`



#### Parameters

-   **_reportBooleanFilter_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: Void

### setReportFilters(reportFilters)

Sets a list of each custom filter in the report along with the field name, filter operator, and filter value.

#### Syntax

`public Void setReportFilters(LIST<Reports.ReportFilter> reportFilters)`



#### Parameters

-   **_reportFilters_**:

    Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.ReportFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/reportfilter/apex-class-reports-reportfilter.md#reportfilter-class)\>


#### Return Value

Type: Void

### setReportFormat(format)

Sets the format of the report.

#### Signature

`public void setReportFormat(Reports.ReportFormat format)`



#### Parameters

-   **_format_**:

    Type: [Reports.ReportFormat](https://developer.salesforce.com/docs/platform/apex-ref/references/reportformat/apex-enum-reports-reportformat.md#reportformat-enum)


#### Return Value

Type: void

### setReportType(reportType)

Sets the unique API name and display name for the report type.

#### Signature

`public void setReportType(Reports.ReportType reportType)`



#### Parameters

-   **_reportType_**:

    Type: [Reports.ReportType](https://developer.salesforce.com/docs/platform/apex-ref/references/reporttype/apex-class-reports-reporttype.md#reporttype-class)


#### Return Value

Type: void

### setScope(scopeName)

Sets the API name for the scope defined for the report. Scope values depend on the report type.

#### Signature

`public void setScope(String scopeName)`



#### Parameters

-   **_scopeName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setShowGrandTotal(showGrandTotal)

Specifies whether the report shows the grand total.

#### Signature

`public void setShowGrandTotal(Boolean showGrandTotal)`



#### Parameters

-   **_showGrandTotal_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setShowSubtotals(showSubtotals)

Specifies whether the report shows subtotals, such as column or row totals.

#### Signature

`public void setShowSubtotals(Boolean showSubtotals)`



#### Parameters

-   **_showSubtotals_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setSortBy(column)

Sets the list of columns on which the report is sorted. Currently, you can only sort on one column.

#### Signature

`public void setSortBy(List<Reports.SortColumn> column)`



#### Parameters

-   **_column_**:

    Type: List\<[Reports.SortColumn](https://developer.salesforce.com/docs/platform/apex-ref/references/sortcolumn/apex-class-reports-sortcolumn.md#sortcolumn-class)\>


#### Return Value

Type: void

### setStandardDateFilter(dateFilter)

Sets the standard date filter—which includes the start date, end date, date range, and date field API name—for the report.

#### Signature

`public void setStandardDateFilter(Reports.StandardDateFilter dateFilter)`



#### Parameters

-   **_dateFilter_**:

    Type: [Reports.StandardDateFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/standarddatefilter/apex-class-reports-standarddatefilter.md#standarddatefilter-class)


#### Return Value

Type: void

### setStandardFilters(filters)

Sets one or more standard filters on the report.

#### Signature

`public void setStandardFilters(List<Reports.StandardFilter> filters)`



#### Parameters

-   **_filters_**:

    Type: List\<[Reports.StandardFilter](https://developer.salesforce.com/docs/platform/apex-ref/references/standardfilter/apex-class-reports-standardfilter.md#standardfilter-class)\>


#### Return Value

Type: void

### setTopRows(topRows)

Applies a row limit filter to a report.

#### Signature

`public Reports.TopRows setTopRows(Reports.TopRows topRows)`



#### Parameters

-   **_topRows_**:

    Type: [Reports.TopRows](https://developer.salesforce.com/docs/platform/apex-ref/references/toprows/apex-class-reports-toprows.md#toprows-class)


#### Return Value

Type: void

