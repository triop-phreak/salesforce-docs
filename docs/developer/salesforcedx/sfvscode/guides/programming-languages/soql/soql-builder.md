---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0b297fcf1226607d01833cd352d310c9e8b6b2615f4b333eb3c4e7beed8a369
title: SOQL Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfvscode/guides/programming-languages/soql/soql-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/soql-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e33b5a3e81a82223fc8472e6e958bcd7e841cc3c3a08fef0047ea54efab1e7b5
products:
  - Salesforce Platform
---
# SOQL Builder

The Salesforce Object Query Language (SOQL) QueryBuilder is a part of the Salesforce Extension Pack. This builder helps you build a query by using a form-like visual interface. You can select the components of your query, such as the table, fields, and filters, instead of typing an actual SOQL query. You can instantly view query results, and then save the results to a `.csv` or a `.json` file.

Build simple query statements that include:

- `SELECT` clause to pick fields from the selected object, or `COUNT()` to perform an aggregation of the results
- `FROM` clause for only one object type
- `WHERE` clause to filter your data
- `ORDER BY` clause with support for `ASC`, `DESC`, `NULLS FIRST`, and `NULLS LAST`
- `LIMIT` clause

To dig deeper regarding SOQL syntax or to build more complex queries, see the [SOQL and Salesforce Object Search Language (SOSL) Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_sosl_intro.htm).

**note:** To build more complex queries, use the text editor.

To build a query by using the SOQL Builder:

**note:** In Web Console, to build a query, you can use the **Query Data** menu option on the Web Console home page.

1. Open the Command Palette and type **SFDX: Open Query in SOQL Builder**.
2. A `query.soql` file creates and opens.
3. Select the default directory or specify a directory where the query is stored, and press Enter.
4. In the SOQL Builder, use the UI elements to indicate various parts of your query. In this example, from `Account`, `Id`, `BillingCountry`, and `Name` details show for companies with more than 100 employees. The actual SOQL query appears in the **SOQL Query** box.

   ![SOQL QueryBuilder with Accounts query](https://developer.salesforce.com/docs/platform/media/shared/query_builder.png '{"class": "image-lg image-framed"}')

5. Select an object from the **From** dropdown list.
6. Select one or more fields to show.
7. Add one or more filter conditions for the `WHERE` clause.

   To add a filter, select a field and an operator, and specify a value. To add another filter condition, click **ADD** and select `AND` or `OR` operator. The filters are added in the format `WHERE FIELD_NAME OPERATOR VALUE [AND/OR FIELD_NAME OPERATOR VALUE]`.

   For example, `WHERE NumberOfEmployees > 100 OR Name LIKE 'A%'`.

8. To sort the results, select a field as the `ORDER BY` clause. Specify the order of sorting and how NULL results are shown.
9. Specify the number of records to limit the results to.
10. Save and rename the file. The query files are by default are stored under `scripts/soql` in your DX project.

**note:** If you don’t rename the default SOQL file, every time you use the `SFDX: Open Query in SOQL Builder` command, the same `query.soql` file opens.

To open the query in a text editor, click ![Toggle button to open the query in a text editor](https://developer.salesforce.com/docs/platform/media/shared/query_toggle.png '{"class": "image-icon-lg"}').

## Open an Existing File

- The `.soql` files containing the queries are saved in the `<project-folder>/scripts/soql` directory.
- The `.csv` and `.json` files with your query results are stored under the `<project-folder>/.sfdx/data` directory.

![Explorer view with CSV and SOQL files](https://developer.salesforce.com/docs/platform/media/shared/existing_csv_soql_files2.png '{"class": "image-sm image-framed"}')

To open an existing file in the text editor, click the file in the explorer or drag the file onto the editor. To open the query in the SOQL Builder, click ![Toggle button to open the query in a text editor](https://developer.salesforce.com/docs/platform/media/webconsole/query_toggle.png '{"class": "image-icon-lg"}').


## Code Completions

VS Code supports code completions for SOQL embedded in Apex files and `.soql` files. To use this feature, you must refresh the SObject definitions so that the SOQL language server can provide code completion suggestions. Run **SFDX: Refresh SObject Definitions** from the Command Palette.

- To navigate between the suggestions, use the arrow keys.
- To auto-complete from the suggestion, press Enter.
