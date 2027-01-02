---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76b781787e404a2c5ff7176c8e4714072e8262060e0e856eb973611b5c4a4729
title: Reports Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/apex-namespace-reports.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-reports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 818a20b67d2609cbb6e22c5b9d051157e7bb1673b84a53a539a378307f61df8c
products:
  - Salesforce Platform
---

# Reports Namespace

The `Reports` namespace provides classes for accessing the same data as is available in the Salesforce Reports and Dashboards REST API.

The following are the classes in the `Reports` namespace.

-   **[AggregateColumn Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/aggregatecolumn/apex-class-reports-aggregatecolumn.md#aggregatecolumn-class)**  


    Contains methods for describing summary fields such as Record Count, Sum, Average, Max, Min, and custom summary formulas. Includes name, label, data type, and grouping context.

-   **[BucketField Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/bucketfield/apex-class-reports-bucketfield.md#bucketfield-class)**  


    Contains methods and constructors to work with information about a bucket field, including bucket type, name, and bucketed values.

-   **[BucketFieldValue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/bucketfieldvalue/apex-class-reports-bucketfieldvalue.md#bucketfieldvalue-class)**  


    Contains information about the report values included in a bucket field.

-   **[BucketType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/buckettype/apex-enum-reports-buckettype.md)**  


    The types of values included in a bucket.

-   **[ColumnDataType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/columndatatype/apex-enum-reports-columndatatype.md)**  


    The `Reports.ColumnDataType` enum describes the type of data in a column. It is returned by the `getDataType` method.

-   **[ColumnSortOrder Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/columnsortorder/apex-enum-reports-columnsortorder.md)**  


    The `Reports.ColumnSortOrder` enum describes the order that the grouping column uses to sort data.

-   **[CrossFilter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/crossfilter/apex-class-reports-crossfilter.md#crossfilter-class)**  


    Contains methods and constructors used to work with information about a cross filter.

-   **[CsfGroupType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/csfgrouptype/apex-enum-reports-csfgrouptype.md)**  


    The group level at which the custom summary format aggregate is displayed in a report.

-   **[DateGranularity Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/dategranularity/apex-enum-reports-dategranularity.md)**  


    The `Reports.DateGranularity` enum describes the date interval that is used for grouping.

-   **[DetailColumn Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/detailcolumn/apex-class-reports-detailcolumn.md#detailcolumn-class)**  


    Contains methods for describing fields that contain detailed data. Detailed data fields are also listed in the report metadata.

-   **[Dimension Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/dimension/apex-class-reports-dimension.md#dimension-class)**  


    Contains information for each row or column grouping.

-   **[EvaluatedCondition Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/evaluatedcondition/apex-class-reports-evaluatedcondition.md#evaluatedcondition-class)**  


    Contains the individual components of an evaluated condition for a report notification, such as the aggregate name and label, the operator, and the value that the aggregate is compared to.

-   **[EvaluatedConditionOperator Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/evaluatedconditionoperator/apex-enum-reports-evaluatedconditionoperator.md)**  


    The `Reports.EvaluatedConditionOperator` enum describes the type of operator used to compare an aggregate to a value. It is returned by the `getOperator` method.

-   **[FilterOperator Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/filteroperator/apex-class-reports-filteroperator.md#filteroperator-class)**  


    Contains information about a filter operator, such as display name and API name.

-   **[FilterValue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/filtervalue/apex-class-reports-filtervalue.md#filtervalue-class)**  


    Contains information about a filter value, such as the display name and API name.

-   **[FormulaType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/formulatype/apex-enum-reports-formulatype.md)**  


    The format of the numbers in a custom summary formula.

-   **[GroupingColumn Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/groupingcolumn/apex-class-reports-groupingcolumn.md#groupingcolumn-class)**  


    Contains methods for describing fields that are used for column grouping.

-   **[GroupingInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/groupinginfo/apex-class-reports-groupinginfo.md#groupinginfo-class)**  


    Contains methods for describing fields that are used for grouping.

-   **[GroupingValue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/groupingvalue/apex-class-reports-groupingvalue.md#groupingvalue-class)**  


    Contains grouping values for a row or column, including the key, label, and value.

-   **[NotificationAction Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/notificationaction/apex-interface-reports-notificationaction.md#notificationaction-interface)**  


    Implement this interface to trigger a custom Apex class when the conditions for a report notification are met.

-   **[NotificationActionContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/notificationactioncontext/apex-class-reports-notificationactioncontext.md#notificationactioncontext-class)**  


    Contains information about the report instance and condition threshold for a report notification.

-   **[ReportCsf Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportcsf/apex-class-reports-reportcsf.md#reportcsf-class)**  


    Contains methods and constructors for working with information about a custom summary formula (CSF).

-   **[ReportCurrency Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportcurrency/apex-class-reports-reportcurrency.md#reportcurrency-class)**  


    Contains information about a currency value, including the amount and currency code.

-   **[ReportDataCell Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportdatacell/apex-class-reports-reportdatacell.md#reportdatacell-class)**  


    Contains the data for a cell in the report, including the display label and value.

-   **[ReportDescribeResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportdescriberesult/apex-class-reports-reportdescriberesult.md#reportdescriberesult-class)**  


    Contains report, report type, and extended metadata for a tabular, summary, or matrix report.

-   **[ReportDetailRow Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportdetailrow/apex-class-reports-reportdetailrow.md#reportdetailrow-class)**  


    Contains data cells for a detail row of a report.

-   **[ReportDivisionInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportdivisioninfo/apex-class-reports-reportdivisioninfo.md#reportdivisioninfo-class)**  


    Contains information about the divisions that can be used to filter a report.

-   **[ReportExtendedMetadata Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportextendedmetadata/apex-class-reports-reportextendedmetadata.md#reportextendedmetadata-class)**  


    Contains report extended metadata for a tabular, summary, or matrix report.

-   **[ReportFact Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportfact/apex-class-reports-reportfact.md#reportfact-class)**  


    Contains the fact map for the report, which represents the report’s data values.

-   **[ReportFactWithDetails Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportfactwithdetails/apex-class-reports-reportfactwithdetails.md#reportfactwithdetails-class)**  


    Contains the detailed fact map for the report, which represents the report’s data values.

-   **[ReportFactWithSummaries Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportfactwithsummaries/apex-class-reports-reportfactwithsummaries.md#reportfactwithsummaries-class)**  


    Contains the fact map for the report, which represents the report’s data values, and includes summarized fields.

-   **[ReportFilter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportfilter/apex-class-reports-reportfilter.md#reportfilter-class)**  


    Contains information about a report filter, including column, operator, and value.

-   **[ReportFormat Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportformat/apex-enum-reports-reportformat.md)**  


    Contains the possible report format types.

-   **[ReportFilterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportfilter/apex-enum-reports-filtertype.md)**  


    The types of values included in a report filter type.

-   **[ReportInstance Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportinstance/apex-class-reports-reportinstance.md#reportinstance-class)**  


    Returns an instance of a report that was run asynchronously. Retrieves the results for that instance.

-   **[ReportManager Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportmanager/apex-class-reports-reportmanager.md#reportmanager-class)**  


    Runs a report synchronously or asynchronously and with or without details.

-   **[ReportMetadata Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportmetadata/apex-class-reports-reportmetadata.md#reportmetadata-class)**  


    Contains report metadata for a tabular, summary, or matrix report.

-   **[ReportResults Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportresults/apex-class-reports-reportresults.md#reportresults-class)**  


    Contains the results of running a report.

-   **[ReportScopeInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportscopeinfo/apex-class-reports-reportscopeinfo.md#reportscopeinfo-class)**  


    Contains information about possible scope values that you can choose. Scope values depend on the report type. For example, you can set the scope for opportunity reports to `All opportunities`, `My team’s opportunities`, or `My opportunities`.

-   **[ReportScopeValue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reportscopevalue/apex-class-reports-reportscopevalue.md#reportscopevalue-class)**  


    Contains information about a possible scope value. Scope values depend on the report type. For example, you can set the scope for opportunity reports to `All opportunities`, `My team’s opportunities`, or `My opportunities`.

-   **[ReportType Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reporttype/apex-class-reports-reporttype.md#reporttype-class)**  


    Contains the unique API name and display name for the report type.

-   **[ReportTypeColumn Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reporttypecolumn/apex-class-reports-reporttypecolumn.md#reporttypecolumn-class)**  


    Contains detailed report type metadata about a field, including data type, display name, and filter values.

-   **[ReportTypeColumnCategory Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reporttypecolumncategory/apex-class-reports-reporttypecolumncategory.md#reporttypecolumncategory-class)**  


    Information about categories of fields in a report type.

-   **[ReportTypeMetadata Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/reporttypemetadata/apex-class-reports-reporttypemetadata.md#reporttypemetadata-class)**  


    Contains report type metadata, which gives you information about the fields that are available in each section of the report type, plus filter information for those fields.

-   **[SortColumn Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/sortcolumn/apex-class-reports-sortcolumn.md#sortcolumn-class)**  


    Contains information about the sort column used in the report.

-   **[StandardDateFilter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/standarddatefilter/apex-class-reports-standarddatefilter.md#standarddatefilter-class)**  


    Contains information about standard date filter available in the report—for example, the API name, start date, and end date of the standard date filter duration as well as the API name of the date field on which the filter is placed.

-   **[StandardDateFilterDuration Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/standarddatefilterduration/apex-class-reports-standarddatefilterduration.md#standarddatefilterduration-class)**  


    Contains information about each standard date filter—also referred to as a relative date filter. It contains the API name and display label of the standard date filter duration as well as the start and end dates.

-   **[StandardDateFilterDurationGroup Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/standarddatefilterdurationgroup/apex-class-reports-standarddatefilterdurationgroup.md#standarddatefilterdurationgroup-class)**  


    Contains information about the standard date filter groupings, such as the grouping display label and all standard date filters that fall under the grouping. Groupings include `Calendar Year`, `Calendar Quarter`, `Calendar Month`, `Calendar Week`, `Fiscal Year`, `Fiscal Quarter`, `Day`, and custom values based on user-defined date ranges.

-   **[StandardFilter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/standardfilter/apex-class-reports-standardfilter.md#standardfilter-class)**  


    Contains information about the standard filter defined in the report, such as the filter field API name and filter value.

-   **[StandardFilterInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/standardfilterinfo/apex-class-reports-standardfilterinfo.md#standardfilterinfo-class)**  


    Is an abstract base class for an object that provides standard filter information.

-   **[StandardFilterInfoPicklist Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/standardfilterinfopicklist/apex-class-reports-standardfilterinfopicklist.md#standardfilterinfopicklist-class)**  


    Contains information about the standard filter picklist, such as the display name and type of the filter field, the default picklist value, and a list of all possible picklist values.

-   **[StandardFilterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/standardfiltertype/apex-enum-reports-standardfiltertype.md)**  


    The `StandardFilterType` enum describes the type of standard filters in a report. The `getType()` method returns a `Reports.StandardFilterType` enum value.

-   **[SummaryValue Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/summaryvalue/apex-class-reports-summaryvalue.md#summaryvalue-class)**  


    Contains summary data for a cell of the report.

-   **[ThresholdInformation Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/thresholdinformation/apex-class-reports-thresholdinformation.md#thresholdinformation-class)**  


    Contains a list of evaluated conditions for a report notification.

-   **[TopRows Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/toprows/apex-class-reports-toprows.md#toprows-class)**  


    Contains methods and constructors for working with information about a row limit filter.

-   **[Reports Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-reports/apex-reports-exceptions.md)**  


    The `Reports` namespace contains exception classes.


