---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b693e015e50c1e7223ecd1633009a3c7ab9e1faaddab68fc1feb798d858df4d
title: What's New
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/vizql-data-service/docs/vds_whats_new.md
canonical_url: https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_whats_new.html
source_site: help.tableau.com
content_type: documentation
content_hash: 1093d3664a184018fb7669bbd8381649e58fecfe1ad8579e269188b719fec296
description: Documentation for the VizQL Data Service
---
# What's New

  

🕐 _5 min read_

## VizQL Data Service 2026.2

_July 2026_

In this release, VizQL Data Service (VDS) has the following enhancements:

- Query workbook data sources. You can now query any data source that exists inside a workbook, which includes embedded data sources, or any published data source that the workbook is connected to. You make these queries in an interactive session, where you pass the session ID along with the query. See the [Query data source](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/QueryDatasource), the [Request data source metadata](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/ReadMetadata), and the [Request data source model](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/GetDatasourceModel) methods. For more information, see [Find the workbook session ID and workbook data source ID](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_configuration.html#find-the-workbook-session-id-and-workbook-data-source-id), and [Using VDS with an Embedded Viz](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_embedded_viz.html).
- Support for [composable data sources](https://help.tableau.com/current/pro/desktop/en-us/datasource_extend_compose.htm), a Tableau feature that lets you build a data source out of other published data sources. In a composable data source, the data and fields are inherited from one or more published data sources. When a composable data source is published, its metadata returns an accurate and complete view of the data source, which guarantees that all VDS queries constructed at that moment execute as expected. However, if there are changes to the composable data source, such as when tables, fields, or captions are added or updated in the upstream sources, these changes aren’t automatically picked up by VDS. **To maintain stable and accurate VDS queries, you must always re-publish the latest version of your composable data source that is associated with the specific `datasourceLuid` that was used in the VDS query.**
- You can now request a new session to be used when you use one of the VizQL Data Service methods. You can set the `withNewSession` option for the `query-datasource`, `read-metadata`, `get-datasource-model` and `list-supported-functions` endpoints.
- **New Known Issues**:
    
    - When querying data through the VDS API with a categorical set filter, and a calculated field, the query returns empty results if the filter contains 10 or more string values. Queries with 9 or fewer values work correctly.
    - Queries to interactive workbook data sources have a 30 second timeout. If a query exceeds 30 seconds, it fails with a timeout error. This limitation will be removed in a future release.
    - Composable data sources that include two or more original published data sources, each with non-embedded credentials, are not supported. An original published data source is the parent, or genesis, of an extended or composable data source. If you provide credentials for multiple connections in a composable data source, the request fails with a 401 authentication error: “Federated data source contains unauthenticated connection.”

## VizQL Data Service 2026.1

_February 2026_

In this release, VizQL Data Service (VDS) has the following enhancements:

- **Result streaming:** VDS now streams back the results from a query request immediately, improving performance and lifting the previous 1-GB response size limit. For more information, see [Results handling and error checking](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#results-handling-and-error-checking).
- **Server sent events (SSE):** Use the new optional `returnServerSentEvents` boolean field to stream results back using the standard server-sent event (SSE) protocol. See [Server sent event support](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#server-sent-event-support).
- **Row limits:** You can now specify a `rowLimit` within the `options` object to restrict the number of rows returned in a query.
- **Enhanced sorting:** The sorting algorithm now aligns with Tableau’s native sort, enabling more human-readable results for string-based numbers.
- **New metadata fields:** The [Request data source metadata](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/ReadMetadata) method now returns the following information:
    
    - **Group formulas:** If the data includes groups (that is, categorical bins), you can view what the groupings are when you specify the `includeGroupFormulas` option in the request.
    - **Aliases:** You can now see aliases for domain values of parameters and dimensions.
    - **Field types and roles:** The `read-metadata` response now includes the `fieldType` of each column, which can be NOMINAL, ORDINAL, or CONTINUOUS. NOMINAL and ORDINAL are subtypes of DISCRETE. The response also includes `fieldRole` of each column, which can be either MEASURE or DIMENSION.
    - **Hidden fields:** You can now show hidden fields using the `includeHiddenFields` option in the request.
    - **Decimal formatting:** The response now shows the number of decimal spaces set in the Number Format dialog box. The decimal formatting supports the following default number formats: `Number(Custom)`, `Currency(Custom)`, `Scientific`, `Percentage`, and `Custom`.
    - **Field descriptions:** Field descriptions now included in the metadata response. The field description is what appears under the Lineage tab, if you have Tableau Catalog. Tableau Catalog is available with Tableau Enterprise and Tableau+ licenses.
    - **Image role:** If a field has been assigned an image role (the field contains URLs that point to web images), this is shown in the metadata response.
    - **LOD indicator** The response now indicates when a calculation contains a level of detail (LOD) expression.
- **Groups in queries:** You can now query groups directly within both calculations and filters.
- **Logical table references:** Calculations now accept logical table names (for example, `COUNT([Addresses])`) directly. Note that the option `interpretFieldCaptionsAsFieldNames` still applies to logical tables, so when that option is set (`true`) the calculation, `COUNT([Addresses_200CC1380B5240B4B6592656B323D414]` is also valid and will return the same data.
- **Calculated fields:** You can now reference calculated fields as dimensions in table calculations.
- **Expanded filter support:** You can use aliases for members in a set and use those values as filters in a query (`"filterType": "SET"`). For more information, see [Set filters](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#set-filters).
- **List supported functions**: You can use the [List supported Tableau functions](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/ListSupportedFunctions) method to return the list of Tableau functions supported for the specified data source. These are the functions that can be used when you create calculated fields in Tableau. The method returns the name of the function, the number and types of arguments, and the return type.

* * *

## VizQL Data Service 2025.3

_October 2025_

In this release, VizQL Data Service (VDS) has the following enhancements:

- **View updated metadata**: The [Request data source metadata](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/ReadMetadata) method now returns groups, bins, and parameters. You can also see the column class and calculation formulas. For more information, see the Example output section in [Request Data Source Metadata](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_get_data_source_info.html#example-output).
- **Query existing bins**: You can now query bins and view the result. For more information, see the Parameters with bins example in [Query a Data Source](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#parameters-with-bins).
- **Override existing parameters**: You can now override the values currently persisted on the published data source. For more information, see the Calculated field with a parameter example in [Query a Data Source](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#calculated-field-with-a-parameter).
- **Query new bins on the fly**: You can now create a new bin that does not already exist on the published data source. For more information, see the Create a new bin section in [Creating Queries](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#create-a-new-bin).
- **Query using fieldName instead of fieldCaption**: VDS now supports passing the `fieldName` in its methods. This allows renamed fields to be resolved correctly, preventing query failures. For more information, see the `interpretFieldCaptionsAsFieldNames` option in either the [Request data source metadata](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/ReadMetadata), [Request data source model](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/GetDatasourcemodel) or [Query data source](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/QueryDatasource) methods.
- **Expose type for all fields and formulas for calculations**: VDS now returns the current read metadata return value for a field to include parameters for `columnClass`, and `formula`. For more information, see the Request data source metadata response section in [Request Data Source Metadata](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_get_data_source_info.html#request-data-source-metadata-response).
- **Query table calculations**: VDS supports everything you see in the quick table calculations, as well as custom table calculations and nested table calculations. For more information, see the [Table Calculations](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_table_calcs_prerequisites.html) section.
- **See the data source model**: You can now see the logical table and relationship metadata in a published data source. For more information, see [Get Data Source Model](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_get_data_source_model.html).

* * *

## VizQL Data Service 2025.2

_June 2025_

This release has three enhancements: multiple credentials support, updates to the schema, and a Python client library.

### Support for multiple credentials

The VizQL Data Service now supports multiple credentials. For more information, see [Data sources that require multiple credentials](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#data-sources-that-require-multiple-credentials).

### Schema update

We updated the OpenAPI schema. The most significant change is that the [Request data source metadata](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html#operation/ReadMetadata) method now returns `defaultAggregation`. For more information, see the [API documentation](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html) and the [OpenAPI schema](https://github.com/tableau/VizQL-Data-Service/blob/main/VizQLDataServiceOpenAPISchema.json).

### VizQL Data Service Python SDK

The VizQL Data Service Python SDK is a lightweight client library that enables interaction with Tableau’s VizQL Data Service APIs. It supports both Tableau Cloud and Tableau Server deployments and offers both synchronous and asynchronous methods for querying the APIs. For more information, see the [VizQL Data Service Python SDK](https://github.com/tableau/VizQL-Data-Service/blob/main/python_sdk/README.md) GitHub repo.

* * *

## VizQL Data Service 2025.1

_February 2025_

This is the initial public release of the VizQL Data Service (VDS). VDS provides a way for you to access your data outside of a Tableau visualization (viz).

With a viz, you perform operations like dragging a pill to rows or columns. This achieves two things: It fetches data from the data source, and it creates a visualization of that data. VDS allows you to perform a fetch of the data without the need for any visualization.

### Changes from the earlier release

There are substantial changes from the previous developer preview release. If you used the developer preview release, note these changes:

- We now refer to fields instead of columns. For more information, see the [VDS API Documentation](https://help.tableau.com/current/api/vizql-data-service/en-us/reference/index.html).
- Our authentication process has changed to use the Tableau REST API methods. For more information, see [Configuration](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_configuration.html)
- We now accept the data source LUID instead of the data source name, and have changed the syntax for specifying database credentials. For more information, see [Connect to your data source](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#connect-to-your-data-source).
- Quantitative filters used to handle both numbers and dates. This has been broken out into `QuantitativeNumericalFilter` and `QuantitativeDateFilter`, which are specific to their types.
- The `Filter` object has changed. Now each ‘`Filter` requires a `FilterField`.
- By default, a `Filter` excludes null values. Use an `includeNulls` field with a quantitative filter.
- We removed the `SPECIAL` filter type, and now a quantitative filter has new options of `ONLY_NULL`, and `ONLY_NON_NULL`, which you can use to filter appropriately.
- We updated the `RelativeDateFilter`. The `LASTN` `NEXTN` are used with `rangeN` to specify relative ranges. The other date range types are shortcuts. For more information, see the [Relative date filters](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_create_queries.html#relative-date-filter).
- We added a new `MatchFilter` type to do string matching.
- Some function have new and improved names.

* * *

## VizQL Data Service Developer Preview

_October 2024_

In this developer preview release, we added the API Access permission capability. To query a data source with the VizQL Data Service, you must assign this capability in the Permission dialog. For more information, see Assign API access capability in [Configuration](https://help.tableau.com/current/api/vizql-data-service/en-us/docs/vds_configuration.html).

We also moved theVizQL Data Service Postman collection from its location in the Tableau pre-release site to its new [GitHub repository](https://github.com/tableau/VizQL-Data-Service-API-Postman-Collection).

_June 2024_

This is the initial developer preview release of the VizQL Data Service. This is a closed release, only available to a small number of developers.

This release introduces the initial set of API methods and endpoints for using the VizQL Data Service.