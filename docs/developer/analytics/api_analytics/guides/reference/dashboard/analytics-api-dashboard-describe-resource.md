---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6421241560131e280713cbe50f1b507ed4f2954b573538381d5eb0d9c529432
title: Dashboard Describe
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/dashboard/analytics-api-dashboard-describe-resource.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-describe-resource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b8ebff863dbf090cc5462a0d41c25ff8fb5420eb1dc7459de3d5ca189b40c1e
products:
  - CRM Analytics
---

# Dashboard Describe

Returns metadata for the specified dashboard, including dashboard components, filters, layout, and the running user.

## Syntax

**URI:** `/services/data/vXX.X/analytics/dashboards/dashboardID/describe`

**Formats:** JSON

**HTTP methods:** GET

**Parameters**

|Parameter|Description|
|---------|-----------|
|`loadComponentProperties`|Optional. Specifies whether or not to return properties for each dashboard component. The default value is `true`. Has no effect on filtered dashboards. Valid values are `true` (return component properties) or `false` (don’t return component properties; the properties value instead returns `null`).|

**Authentication:** `Authorization: Bearer token`

## Example

See this example, [Get Dashboard Metadata](https://developer.salesforce.com/docs/analytics/examples/dashboards/analytics-api-dashboard-example-get-dashboard-metadata.md).

## Response body

|Property|Type|Description|
|--------|----|-----------|
|attributes|[Attributes](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|Attributes for the dashboard resource, such as name, identifier, and references to other related resources.|
|canChangeRunningUser|Boolean|Indicates whether the user is allowed to select a specific running user. Always `true` for team dashboards.|
|canUseStickyFilter|Boolean|Indicates whether dashboard filters persist after closing the dashboard (`true`) or not (`false`). Filters that persist keep the dashboard filtered the next time you open it. Filters persist for users on a per-user basis, so if you apply a filter then it doesn’t persist for other people.|
|chartTheme|String|Specifies the dashboard theme. Possible values are `light` (default; dashboards have a light background that resembles a glass of milk) or `dark` (dashboards have a dark background that is reminiscent of the night sky).|
|colorPalette|String|Specifies a color palette for use in charts. Possible values are `wildflowers` (default), `aurora`, `nightfall`, `sunrise`, `bluegrass`, `ocean`, `heat`, `dusk`, `pond`, `watermelon`, `fire`, `water`, `lake`, or `mineral` (accessible).|
|components|[Components](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)[]|Ordered array of components in this dashboard.|
|description|String|Dashboard description.|
|dashboardType|String|Indicates whether a dashboard is a dynamic dashboard, a dashboard with running users, or a standard dashboard. Possible values are `SpecifiedUser` (dashboard readers view data as though they are the person specified by `runningUser`), `LoggedInUser` (dashboard readers view data as themselves; the dashboard is a dynamic dashboard), or `MyTeamUser` (dashboard readers view data as the person specified by `runningUser` by default; with the “View All Data” user permission they can change `runningUser` to anyone; with the “View My Team’s Dashboards” user permission they can change `runningUser` to people subordinate to them in the role hierarchy).|
|developerName|String|Unique API name of the dashboard.|
|filters|[Filters](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)[]|Ordered array of filters for this dashboard. The dashboard can have 0-3 filters.|
|folderId|String|ID of the folder that contains the dashboard.|
|id|String|Unique identifier of dashboard.|
|layout|[Layout](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|Component layout for this dashboard.|
|maxFilterOptions|Integer|The maximum number of values allowed in a dashboard filter.|
|name|String|Dashboard name.|
|runningUser|[Running user](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|The running user, which is either specified at dashboard design time, or is overridden by the runningUser parameter specified in the GET request. For dynamic dashboards, this is always the current user.|

**Components**

|Property|Type|Description|
|--------|----|-----------|
|componentData|Integer|Index into the component data array in the response body.|
|footer|String|Footer of the component.|
|header|String|Header of the component.|
|id|String|Unique identifier of the component.|
|properties|[Properties (for Report component type)](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md) or [Properties (for Visualforce page component type)](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|Component properties, including type-specific visualization properties.|
|reportId|String|Unique identifier of the underlying report.|
|title|String|Title of the component|
|type|String|Type of the component. Value can be `Report` or `VisualforcePage`. If the component is an SControl, the value is not set.|

**Properties (for Report component type)**

|Property|Type|Description|
|--------|----|-----------|
|aggregates|Array of strings|Unique identities for summary or custom summary formula fields in the report.|
|autoSelectColumns|Boolean|Indicates whether groupings and aggregates are automatically selected. Valid values are `true` and `false`.|
|drillUrl|String|Specifies a custom link destination from a dashboard component. If `drillURL` begins with `https://` or `http://` or `www.`, then the link directs to a website outside of Salesforce. Otherwise, the destination is a site inside Salesforce. Null if no link is set.|
|groupings|[Groupings](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|Report groupings included in the dashboard.|
|maxRows|Number|Maximum number of rows to be rendered, based on the sort value.|
|reportFormat|String|The format of a dashboard’s source report.|
|sort|[Sort](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|Used in previous releases. In this release (v46.0) and later assign the value `null`, except for tabular Lightning table format or Top N source report for any chart type. In these two cases, the value matches the following object.|
|useReportChart|Boolean|Indicates whether the dashboard component uses the chart as defined in the report. Valid values are `true` and `false`.|
|useReportTableSetting|Boolean|Indicates whether the widget uses report settings when a Lightning table is added to a dashboard. Valid values are `true` and `false`.|
|visualizationProperties|[Visualization properties (Chart)](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md), [Visualization properties (Table)](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md), [Visualization properties (FlexTable)](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md), [Visualization properties (Metric)](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md), or [Visualization properties (Gauge)](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|Type-specific visualization properties.|
|visualizationType|String|Type of the component. Value can be `Bar`, `Column`, `Donut`, `Funnel`, `Gauge`, `Line`, `Metric`, `Pie`, `Scatter`, `Table`, or `FlexTable` (as of API version 41.0).|

Example aggregates identities:

-   a!Amount represents the average for the Amount column.
-   s!Amount represents the sum of the Amount column.
-   m!Amount represents the minimum value of the Amount column.
-   x!Amount represents the maximum value of the Amount column.
-   s!_\<customfieldID\>_ represents the sum of a custom field column. For custom fields and custom report types, the identity is a combination of the summary type and the field ID.
-   u!_\<column_name\>_ represents a unique count of values for the specified _\<column_name\>_. For example, `u!_AccountName_` returns the number of unique account name values in the `AccountName` field.

Example sort object for tabular Lightning table format or Top N source report:

```nolang
{
 "sort" : {
   "column" : "TYPE",
   "sortOrder" : "asc", 
   "type" : "label" }, 
}
```

**Sort**

|Property|Type|Description|
|--------|----|-----------|
|inheritedReportSort|String|For this release (v46.0) and later, keep the default value of `null` for this property and use sortOrder instead.|
|sortAggregate|String|Name of the aggregate by which the dashboard component sorts. If `null`, the dashboard component sorts by label or matches/inverts the report's sort order.|
|sortOrder|String|Specifies whether the dashboard component sorts in ascending (`Asc`) or descending (`Desc`) order.|

**Visualization properties (Chart)**

|Property|Type|Description|
|--------|----|-----------|
|axisRange|String|Range of values specified for the axis.|
|decimalPrecision|Integer|The number of decimal places included in a dashboard metric, chart, or table, 0–5. If -1 or null, Salesforce automatically sets the number of decimal places.|
|displayUnits|String|Specify how to display numbers. Possible values are `whole` (display the true value without rounding), `auto` (round to the nearest thousand, million, and so on as a shortened value—for example, 1,876 displays as 1.9k; summaries still use the true value), `hundreds`, `thousands`, `millions`, `billions`, `trillions` (display as multiples of that unit), or `null` (customizing how numbers display isn’t applicable).|
|drillURL|String|Specifies a custom link destination from a dashboard component. If `drillURL` begins with `https://` or `http://` or `www.`, then the link directs to a website outside of Salesforce. Otherwise, the destination is a site inside Salesforce. Null if no link is set.|
|groupByType|String|Type of second-level grouping.|
|legendPosition|String|Position of legend on the grid. Valid values are `bottom`, `right`, and `none`.|
|showValues|Boolean|Indicates whether to include values in the chart. Valid values are `true` and `false`.|

**Visualization properties (Table)**

|Property|Type|Description|
|--------|----|-----------|
|breakPoints|[Break point](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)[]|Break points for the table component.|
|displayUnits|String|Specify how to display numbers. Possible values are `whole` (display the true value without rounding), `auto` (round to the nearest thousand, million, and so on as a shortened value—for example, 1,876 displays as 1.9k; summaries still use the true value), `hundreds`, `thousands`, `millions`, `billions`, `trillions` (display as multiples of that unit), or `null` (customizing how numbers display isn’t applicable).|
|drillURL|String|Specifies a custom link destination from a dashboard component. If `drillURL` begins with `https://` or `http://` or `www.`, then the link directs to a website outside of Salesforce. Otherwise, the destination is a site inside Salesforce. Null if no link is set.|
|tableColumns|[Table columns](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)[]|Columns of the table component.|

**Visualization properties (Metric)**

|Property|Type|Description|
|--------|----|-----------|
|breakPoints|[Break point](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)[]|Break points for the metric component.|
|displayUnits|String|Specify how to display numbers. Possible values are `whole` (display the true value without rounding), `auto` (round to the nearest thousand, million, and so on as a shortened value—for example, 1,876 displays as 1.9k; summaries still use the true value), `hundreds`, `thousands`, `millions`, `billions`, `trillions` (display as multiples of that unit), or `null` (customizing how numbers display isn’t applicable).|
|drillURL|String|Specifies a custom link destination from a dashboard component. If `drillURL` begins with `https://` or `http://` or `www.`, then the link directs to a website outside of Salesforce. Otherwise, the destination is a site inside Salesforce. Null if no link is set.|
|metricLabel|String|Label for the metric component.|

**Visualization properties (Gauge)**

|Property|Type|Description|
|--------|----|-----------|
|breakPoints|[Break point](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)[]|Break points for the gauge component.|
|displayUnits|String|Specify how to display numbers. Possible values are `whole` (display the true value without rounding), `auto` (round to the nearest thousand, million, and so on as a shortened value—for example, 1,876 displays as 1.9k; summaries still use the true value), `hundreds`, `thousands`, `millions`, `billions`, `trillions` (display as multiples of that unit), or `null` (customizing how numbers display isn’t applicable).|
|drillURL|String|Specifies a custom link destination from a dashboard component. If `drillURL` begins with `https://` or `http://` or `www.`, then the link directs to a website outside of Salesforce. Otherwise, the destination is a site inside Salesforce. Null if no link is set.|
|showPercentages|Boolean|Specify whether percentages are displayed (`true`) or not (`false`)|
|showTotal|Boolean|Indicates whether the total is displayed (`true`) or not (`false`).|

**Properties (for Visualforce page component type)**

|Property|Type|Description|
|--------|----|-----------|
|pageName|String|Developer name of the Visualforce page.|
|height|String|Height of the Visualforce page, in pixels.|

**Filters**

|Property|Type|Description|
|--------|----|-----------|
|errorMessage|String|If there is no error with a dashboard filter, then `null`. Otherwise, the error message is returned.|
|name|String|Localized display name of filter.|
|options|[Filter option](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|Ordered array of possible filter options.|
|selectedOption|Integer|Index of the selected option from the options array. This matches the selection that was made based on the filter1, filter2, or filter3 parameter. Value is `null` if no option is selected.|

**Filter option**

|Property|Type|Description|
|--------|----|-----------|
|alias|String|Optional alias of the filter option.|
|id|String|Unique identifier of the filter option. Used as a value for the filter1, filter2, and filter3 parameters.|
|operation|String|Unique API name for the filter operation. Valid filter operations depend on the data type of the filter field. Value can be `equals`, `notEqual`, `lessThan`, `greaterThan`, `lessOrEqual`, `greaterOrEqual`, `contains`, `notContain`, `startsWith`, `includes`, `excludes`, `within`, or `between`.|
|value|String|Value to filter on. Used for all operations except `between`.|
|startValue|String|Start value when using a `between` operation. Not set for all other operations.|
|endValue|String|End value when using a `between` operation. Not set for all other operations.|

**Layout**

|Property|Type|Description|
|--------|----|-----------|
|columns|[Columns](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)[]|Dashboard layout columns. Can have 2 or 3 columns, including empty columns. This property is available only if the dashboard was created using Salesforce Classic.|
|components|[Components](https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-dashboard-results-resource.md)|Layout for dashboards. This property is available only if the dashboard was created using Lightning Experience.|

**Columns**

|Property|Type|Description|
|--------|----|-----------|
|components|Integer[]|Ordered list of components in a column (top to bottom). Components are represented by indices into the array of components in the dashboard metadata object.|

**Components**

|Property|Type|Description|
|--------|----|-----------|
|colspan|Integer|Width of component in columns. For example, if `colspan=3`, then the component spans 3 columns.|
|rowspan|Integer|Height of component in rows. For example, if `rowspan=4`, then the component spans 4 rows.|
|column|String|Column position on the grid.|
|row|String|Row position on the grid.|

**Running user**

|Property|Type|Description|
|--------|----|-----------|
|displayName|String|Display name of running user.|
|id|String|Returns the ID of the running user specified for the dashboard. If the dashboard is configured to run as the viewing user, returns the user ID of the dashboard creator.|

