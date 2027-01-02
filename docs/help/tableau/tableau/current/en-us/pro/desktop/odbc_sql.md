---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 717c33bff66bbae8505937273e2052c17c93239bd03e5eefa16e2e70ccacd3de
title: ODBC/SQL Customizations Reference
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/odbc_sql.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/odbc_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 423a99f439ad9eace30a9bac7017f1e24008e1b6322e873fcf1a9da854285543
description: Reference for ODBC/SQL customizations set in a TDC file using SQLGetInfo values.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# ODBC/SQL Customizations Reference

You can set the following customizations in the Tableau Datasource Customization (TDC) file to define parts of the ODBC and SQL standards that the ODBC driver supports.

## Documentation resources for SQLGetInfo

The names of these customizations come from the identifiers used as parameters to SQLGetInfo.

For more information, see the MSDN documentation and the source code header file `sqlext.h` for the numeric and bit-mask values associated with each customization.

- The Microsoft documentation for the ODBC API function SQLGetInfo:
    
    [http://msdn.microsoft.com/en-us/library/ms711681%28VS.85%29.aspx](http://msdn.microsoft.com/en-us/library/ms711681\(VS.85\).aspx)
- A sample header file, `sqlext.h`, for the ODBC API identifier values used with SQLGetInfo:
    
    [http://cpansearch.perl.org/src/MIMER/DBD-Mimer-1.00/sqlext.h](http://cpansearch.perl.org/src/MIMER/DBD-Mimer-1.00/sqlext.h)

## SQLGetInfo long-integer values

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 40%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_ODBC_INTERFACE_CONFORMANCE</td>
                                <td colspan="1" rowspan="1">
						Currently unused.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SQL_CONFORMANCE</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines the level which the data source conforms to the SQL standard: '1' for entry-level SQL-92 conformance, '2' for FIPS 127-2 transitional, '4' for Intermediate and '8' for Full conformance.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CATALOG_USAGE</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines the SQL statements in which a catalog identifier can be used.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SCHEMA_USAGE</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines the SQL statements in which a schema identifier can be used.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_AGGREGATE_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which standard SQL aggregation forms are supported.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_NUMERIC_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which SQL scalar numeric functions are supported.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_STRING_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which SQL scalar string functions are supported.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_TIMEDATE_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which SQL scalar date / time functions are supported.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_TIMEDATE_ADD_INTERVALS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which date / time intervals are supported with the TIMESTAMPADD scalar function.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_TIMEDATE_DIFF_INTERVALS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which date / time intervals are supported with the TIMESTAMPDIFF scalar function.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_DATETIME_LITERALS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which SQL-92 literals are supported for representing DATE / TIME constants and INTERVALs.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SYSTEM_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines support for special SQL system scalar functions: IFNULL, DBNAME and USERNAME.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SQL92_VALUE_EXPRESSIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which logical functions are supported for testing and manipulating values: CASE, CAST and NULLIF.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SQL92_NUMERIC_VALUE_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which functions can produce a numeric value from non-numeric data, including: EXTRACT (for date / time part extraction), CHAR_LENGTH, CHARACTER_LENGTH and POSITION(.. IN ..).</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SQL92_STRING_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which string manipulation functions are supported.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SQL92_DATETIME_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which date / time manipulation functions are supported for determining the current date, time or timestamp.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_OJ_CAPABILITIES</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which type of outer joins are supported.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SQL92_RELATIONAL_JOIN_OPERATORS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which types of JOIN operators are supported, e.g. INNER, OUTER.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SQL92_PREDICATES</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which predicates are supported for logical tests of values, e.g. IS NULL, LIKE, IN.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_FUNCTIONS</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Defines which ODBC scalar functions are supported for CASTing or CONVERTing one data type to another.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_TINYINT</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Determines which other data types that this named type can be converted to using the ODBC scalar function CONVERT.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_SMALLINT</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_INTEGER</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_BIGINT</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_REAL</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_FLOAT</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_DOUBLE</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_CHAR</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_VARCHAR</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_LONGVARCHAR</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_DECIMAL</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_NUMERIC</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_BIT</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_GUID</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_BINARY</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_VARBINARY</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_LONGVARBINARY</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_DATE</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_TIME</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_TIMESTAMP</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CONVERT_INTERVAL_DAY_TIME</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask. Same as above.</td>
                            </tr>
                        </tbody>
                    </table>

## SQLGetInfo short-integer values

<table class="simple-table" style="width: 100%;">
                        <colgroup><col style="width: 40%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td>SQL_CURSOR_COMMIT_BEHAVIOR</td>
                                <td> Short integer value. “0” if the prepared statements are closed upon commit for the data source.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_MAX_IDENTIFIER_LEN</td>
                                <td colspan="1" rowspan="1">
						Integer value. Defines the maximum number of characters that can be used in an identifier. Tableau leaves room for one extra character as the string terminator.</td>
                            </tr>
                            <tr>
                                <td>SQL_TXN_CAPABLE</td>
                                <td> Short integer value. “0” if the data source does not support the transaction.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_QUOTED_IDENTIFIER_CASE</td>
                                <td colspan="1" rowspan="1">
						Integer bitmask.</td>
                            </tr>
                        </tbody>
                    </table>

## SQLGetInfo string values

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 40%;">
                        <col>
                        </colgroup><tbody>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_COLUMN_ALIAS</td>
                                <td colspan="1" rowspan="1">
						Boolean value. "Y" if the data source supports using aliases for columns listed in the SELECT clause.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_IDENTIFIER_QUOTE_CHAR</td>
                                <td colspan="1" rowspan="1">
						String value. Indicates the character which can be used for quoting identifiers. Because the connection customization is an XML document, any entities must properly be encoded. For example, double-quotes will be '&amp;quot;'. Additionally this character is assumed to work as the opening and closing character around identifiers, so some data sources which require '[]' to enclose identifiers will not be supported.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CATALOG_NAME_SEPARATOR</td>
                                <td colspan="1" rowspan="1">
						Character value. Indicates the separator character to use between identifiers when qualifying them with a catalog, schema or table name. This is typically the period character.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SPECIAL_CHARACTERS</td>
                                <td colspan="1" rowspan="1">
						String value. Indicates the special characters which are allowed in identifier strings.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_CATALOG_TERM</td>
                                <td colspan="1" rowspan="1">
						String value. This is the descriptive term for a database catalog, which appears in the Tableau connection dialog for this ODBC data source.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SCHEMA_TERM</td>
                                <td colspan="1" rowspan="1">
						String value. This is the descriptive term for a database schema, which appears in the Tableau connection dialog for this ODBC data source.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_TABLE_TERM</td>
                                <td colspan="1" rowspan="1">
						String value. This is the descriptive term for a database table, which appears in the Tableau connection dialog for this ODBC data source.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_DRIVER_NAME</td>
                                <td colspan="1" rowspan="1">
						String value. This is the name of the database ODBC driver.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_DRIVER_VER</td>
                                <td colspan="1" rowspan="1">
						String value. This is the version number of the ODBC driver.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_DRIVER_ODBC_VER</td>
                                <td colspan="1" rowspan="1">
						String value. This is the version of the ODBC API which the driver supports.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_ODBC_VER</td>
                                <td colspan="1" rowspan="1">
						String value. This is the version of ODBC which the Windows ODBC Driver Manager supports. This should not need to be customized.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_DBMS_NAME</td>
                                <td colspan="1" rowspan="1">
						String value. This is the name of the database vendor.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_DBMS_VER</td>
                                <td colspan="1" rowspan="1">
						String value. This is the version of the database system.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_SERVER_NAME</td>
                                <td colspan="1" rowspan="1">
						String value. This is the named network address of the database server.</td>
                            </tr>
                            <tr>
                                <td colspan="1" rowspan="1">
						SQL_USER_NAME</td>
                                <td colspan="1" rowspan="1">
						String value. This is the name of the currently authenticated user.</td>
                            </tr>
                        </tbody>
                    </table>

### See also

[Other Databases (ODBC)](https://help.tableau.com/current/pro/desktop/en-us/examples_otherdatabases.htm) – Describes how to connect to your data using the ODBC connector.

[Tableau and ODBC](https://help.tableau.com/current/pro/desktop/en-us/odbc_tableau.htm) – Provides background information about ODBC, describes how Tableau determines the functionality of an ODBC driver, and lists frequently asked questions.

[Customize and Tune a Connection](https://help.tableau.com/current/pro/desktop/en-us/connect_customize.htm) – Describes customize connection information for improved functionality and performance.

[Tableau Capability Customizations Reference](https://help.tableau.com/current/pro/desktop/en-us/odbc_capabilities.htm) – Lists customizations you can use to define which Tableau capabilities are supported by the data source.