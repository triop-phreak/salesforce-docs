---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c937754f52c6dd335cec1b0a579f81a0fb451156473c1a5ab310ae8de6ea74bb
title: Tableau JDBC Capability Customizations Reference
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/jdbc_capabilities.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/jdbc_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13ca5cf35d4d0328ee7e54ad4f0e16bf171aa5994c8d22dfe47890a9296a909a
description: Reference for JDBC capability customizations set in a TDC file.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Tableau JDBC Capability Customizations Reference

You can set the following capability customizations in the Tableau Datasource Customization (TDC) file to define which Tableau capabilities are supported by the JDBC connection.

Many of these customizations influence the type of SQL queries that Tableau issues. For settings that are not defined, Tableau attempts to determine the proper values for each capability by issuing various forms of SQL queries to experimentally verify which forms are supported.

<table class="simple-table" style="width: 100%;">
                        <colgroup><col style="width: 50%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_CREATE_TEMP_TABLES</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if Tableau can create temporary tables needed for certain complex or optimized queries. See also: CAP_SELECT_INTO.</td>
                            </tr>
                            <tr>
                                <td>CAP_CONNECT_STORED_PROCEDURE</td>
                                <td>Set to 'yes' to allow support for connecting to a stored procedure. </td>
                            </tr>
                            <tr>
                                <td>CAP_FAST_METADATA</td>
                                <td>Set to 'yes' if you have small to moderate size schemas. This capability controls whether Tableau should enumerate all of the objects immediately when you connect. Set the value to “yes” to enable this capability for better performance when creating new connections. Disable this capability to allow search for specific schemas or tables instead of retrieving all objects. You can search for all objects by using an empty string.  This capability is available in 9.0 and later.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_ISOLATION_LEVEL_READ_COMMITTED</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to force the transaction isolation level to Read Committed if the data source supports it. Only one of the four transaction isolation levels should be set to 'yes'.  See also: CAP_SET_ISOLATION_LEVEL_VIA_SQL.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_ISOLATION_LEVEL_READ_UNCOMMITTED</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to force the transaction isolation level to Read Uncommitted if the data source supports it. Only one of the four transaction isolation levels should be set to 'yes'. This capability can improve speed by reducing lock contention, but may result in partial or inconsistent data in query results.  See also: CAP_SET_ISOLATION_LEVEL_VIA_SQL.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_ISOLATION_LEVEL_REPEATABLE_READS</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to force the transaction isolation level to Repeatable Reads if the data source supports it. Only one of the four transaction isolation levels should be set to 'yes'. See also: CAP_SET_ISOLATION_LEVEL_VIA_SQL.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_ISOLATION_LEVEL_SERIALIZABLE</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to force the transaction isolation level to Serializable if the data source supports it. Only one of the four transaction isolation levels should be set to 'yes'. This is a very conservative setting that may improve stability at the expense of performance.  See also: CAP_SET_ISOLATION_LEVEL_VIA_SQL.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_BIND_DETECT_ALIAS_CASE_FOLDING	</td>
                                <td colspan="1" rowspan="1">Set to ‘yes’ to allow Tableau to detect and recover from 
						a JDBC data source that reports the field names in a result set using only uppercase or 
						lowercase characters, instead of the expected field names.</td>
                            </tr>
                            <tr>
                                <td>CAP_JDBC_EXPORT_DATA_BATCH</td>
                                <td>Set to 'no' to disable the use of JDBC batch operations for data insert.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_METADATA_GET_INDEX_INFO</td>
                                <td colspan="1" rowspan="1">Set to ‘no’ to disable reading index information.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_METADATA_READ_FOREIGNKEYS</td>
                                <td colspan="1" rowspan="1">Set to ‘no’ to disable reading foreign key metadata.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_METADATA_READ_PRIMARYKEYS</td>
                                <td colspan="1" rowspan="1">Set to ‘no’ to disable reading primary key metadata.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_METADATA_USE_RESULTSET_FOR_TABLE</td>
                                <td colspan="1" rowspan="1">Set to 'yes' to get column metadata from the result set of a select * query. Available in Tableau 2020.4 and newer.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_QUERY_ASYNC</td>
                                <td colspan="1" rowspan="1">Set to ‘yes’ to run queries on another thread.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_QUERY_CANCEL</td>
                                <td colspan="1" rowspan="1">Set to ‘yes’ if driver can cancel queries.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_QUERY_DISABLE_AUTO_COMMIT</td>
                                <td colspan="1" rowspan="1">Set to 'yes' to disable the default auto-commit mode when running query. Available in Tableau 2020.4 and newer.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_QUERY_FORCE_PREPARE</td>
                                <td colspan="1" rowspan="1">Set to 'yes' to always prepare the query before execution. Available in Tableau 2020.4 and newer.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_SUPPRESS_EMPTY_CATALOG_NAME</td>
                                <td colspan="1" rowspan="1">Set to 'yes' to ignore missing catalog.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_SUPPRESS_ENUMERATE_DATABASES</td>
                                <td colspan="1" rowspan="1">Set to ‘yes’ to disable database enumeration.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_SUPPRESS_ENUMERATE_SCHEMAS</td>
                                <td colspan="1" rowspan="1">Set to ‘yes’ to disable schema enumeration.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_METADATA_SUPPRESS_PREPARED_QUERY</td>
                                <td colspan="1" rowspan="1"> If CAP_JDBC_METADATA_USE_RESULTSET_FOR_TABLE is enabled, set this capability to 'yes' to disable preparing the query used for reading the table metadata. We will execute the query wrapped with a where-false clause.
						</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">CAP_JDBC_USE_ADAPTIVE_FETCH_SIZE</td>
                                <td colspan="1" rowspan="1">Set to 'yes' to use ResultSet metadata to determine optimal fetch size. May require CAP_JDBC_QUERY_FORCE_PREPARE to be enabled to work properly. Available in Tableau 2020.4 and newer.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_MULTIPLE_CONNECTIONS_FROM_SAME_IP</td>
                                <td colspan="1" rowspan="1">
						Set to 'no'  to prevent Tableau from creating more than one active connection to the database. This is a conservative setting that may increase stability at the expense of performance. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
								CAP_QUERY_BOOLEXPR_TO_INTEXPR</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if Tableau must coerce any Boolean expressions to an integer value in order include in a result set.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_FROM_REQUIRES_ALIAS</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the FROM clause must provide an alias for the given table. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_GROUP_ALLOW_DUPLICATES</td>
                                <td colspan="1" rowspan="1">
						Set to 'no' if SQL queries cannot contain duplicate expressions in the GROUP BY clause (this is uncommon). </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_GROUP_BY_ALIAS</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if SQL queries with aggregations can reference the grouping columns by their corresponding alias in the SELECT list, e.g. GROUP BY "none_ShipCountry_nk".</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_GROUP_BY_DEGREE</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if SQL queries with aggregations can reference the grouping columns by the ordinal position of each column, e.g. GROUP BY 2, 5. See also: CAP_QUERY_SORT_BY_DEGREE</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_HAVING_REQUIRES_GROUP_BY</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if Tableau must use an artificial grouping field for any query which has a HAVING clause but no grouping columns. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_HAVING_UNSUPPORTED</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the SQL syntax for HAVING is unsupported. Tableau may be able to work around this using subqueries. See also: CAP_QUERY_SUBQUERIES. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_INCLUDE_GROUP_BY_COLUMNS_IN_SELECT</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to require all GROUP BY expressions to also appear in the SELECT expression list. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_JOIN_ACROSS_SCHEMAS</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if SQL queries can express joins between tables located in different schemas.</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_JOIN_ASSUME_CONSTRAINED</td>
                                <td>Set to ‘yes’ to cull inner joins even if the database tables does do not have FK-PK relationships. </td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_JOIN_PUSH_DOWN_CONDITION_EXPRESSIONS</td>
                                <td>Set to 'yes' to rewrite joins to simplify the ON clause conditions to simple identifier comparisons. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_JOIN_REQUIRES_SCOPE</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if SQL queries must scope each join clause within parentheses to ensure a proper order of evaluation.</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_JOIN_REQUIRES_SUBQUERY</td>
                                <td>Set to ‘yes’ to force join expressions involving more than two tables to be composed with subqueries. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_NULL_REQUIRES_CAST</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the data source requires that all NULL literals are cast to an explicit data type. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_SELECT_ALIASES_SORTED</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if Tableau must impose a deterministic order on the SELECT expressions (sorted by alias) to ensure that query results can be properly matched with each field in the Tableau visualization. This is only required for data sources which do not preserve the aliases of the SELECT expressions when returning metadata with the query results. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_SORT_BY_DEGREE</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if SQL queries can reference the sorting columns by the ordinal position of each column, e.g. ORDER BY 2, 5. See also: CAP_QUERY_GROUP_BY_DEGREE. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_SUBQUERIES</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the data source supports subqueries.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_SUBQUERIES_WITH_TOP</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the data source supports a TOP or LIMIT row-limiting clause within a subquery.</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_SUBQUERY_DATASOURCE_CONTEXT</td>
                                <td>Set to 'yes' to use subquery filtered query context to implement data source filters. This capability is available in Tableau 8.0 through Tableau 9.3 only.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_SUBQUERY_QUERY_CONTEXT</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to force Tableau to use a subquery for context filters instead of a temporary table or locally cached results. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_TOP_N</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the data source supports any form of row-limiting clause. The exact forms supported are described below.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_TOPSTYLE_LIMIT</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the data source uses LIMIT as the row-limiting clause.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_TOPSTYLE_ROWNUM</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the data source supports an Oracle-style filter on ROWNUM as the row-limiting clause.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_QUERY_TOPSTYLE_TOP</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if the data source uses TOP as the row-limiting clause.</td>
                            </tr>
                            <tr>
                                <td>CAP_QUERY_USE_QUERY_FUSION</td>
                                <td>Set to ‘no’ to prevent Tableau from combining multiple individual queries into a single combined query. Turn off this capability for performance tuning or if the database is unable to process large queries. This capability is enabled by default and is available in Tableau 9.0 and later for all data sources except Tableau data extracts. Support for this capability in Tableau data extracts is available in Tableau 9.0.6.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_SELECT_INTO</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if Tableau can create a table on the fly from the resultset of another query. See also: CAP_CREATE_TEMP_TABLES.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_SELECT_TOP_INTO</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' if Tableau can use a TOP or LIMIT row-limiting clause when creating a table from a query result set.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_SET_ISOLATION_LEVEL_VIA_SQL</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to force Tableau to set the transaction isolation level for the data source using a SQL query. CAP_SET_ISOLATION_LEVEL_VIA_SQL must be set to 'yes' when any one of the four CAP_ISOLATION_LEVEL capabilities has been set to 'yes'. </td>
                            </tr>
                            <tr>
                                <td>CAP_STORED_PROCEDURE_PREFER_TEMP_TABLE</td>
                                <td>Set to 'yes' to use a temporary table to support remote queries over the stored procedure result set.</td>
                            </tr>
                            <tr>
                                <td>CAP_STORED_PROCEDURE_REPAIR_TEMP_TABLE_STRINGS</td>
                                <td>Set to 'yes' to attempt to compute actual string widths if metadata indicates no width or non-positive width. </td>
                            </tr>
                            <tr>
                                <td>CAP_STORED_PROCEDURE_TEMP_TABLE_FROM_BUFFER</td>
                                <td>Set to 'yes' to populate the temporary table from a result set buffered in entirety.</td>
                            </tr>
                            <tr>
                                <td>CAP_STORED_PROCEDURE_TEMP_TABLE_FROM_NEW_PROTOCOL</td>
                                <td>Set to ‘yes’ to populate the temporary table from a separate protocol created for just this operation. </td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_SUPPRESS_DISCOVERY_QUERIES</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to prevent Tableau from detecting the supported SQL syntax for a variety of clauses.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						CAP_SUPPRESS_DISPLAY_LIMITATIONS</td>
                                <td colspan="1" rowspan="1">
						Set to 'yes' to suppress displaying any warnings about limitations for this data source.</td>
                            </tr>
                        </tbody>
                    </table>

### See also

[Other Databases (JDBC)](https://help.tableau.com/current/pro/desktop/en-us/examples_otherdatabases_jdbc.htm) – Describes how to connect to your data using the Other Databases (JDBC) connector.