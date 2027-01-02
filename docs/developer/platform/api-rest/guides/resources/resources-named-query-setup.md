---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8d5f70c8eb5bd294492faeaabf36de3fbe422ab73c59f07c310568aa7467da4
title: Create Named Query APIs in Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-named-query-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-named-query-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02324b885e332b49afd10cd72f5f7e35e645739f68f7f52b2fc1da59b295ef75
products:
  - Salesforce Platform
---

# Create Named Query APIs in Setup

In Setup, you can create a Named Query API, validate its Salesforce Object Query Language (SOQL) query, and get the resulting API endpoint.

## Before You Begin

| User Permissions Needed       |                                                                         |
| ----------------------------- | ----------------------------------------------------------------------- |
| To work with Named Query API: | Allows users to create, read, update and delete Named Query API records |

## Steps

1.  From Setup, in the Quick Find box, enter `Named Query API`, and then select **Named Query API**.

2.  Click **New Named Query API**.

3.  In **Label**, give your Named Query API a descriptive name. Capitalize the first letter of each word, for example `Select Accounts`. The suggested API name is generated from the label with spaces removed, so a label in title case produces a readable API name, such as `SelectAccounts`.

4.  Accept the suggested API name or enter a different API name.

    **important:** The API name must begin with a letter. It can contain only alpha-numeric characters.

5.  Select an API version. The latest version is selected by default.

6.  Enter a description for the Named Query API. This description will be used in the OpenAPI document. Provide enough detail to make the Named Query API's purpose clear. If you intend to use the Named Query API as an agent action, AI agents will use it to understand when it’s optimal to select this action.

    ![Screenshot of an example Named Query API creation screen](https://developer.salesforce.com/media/api-rest/named_query_apis_create_264.png)

7.  Enter a SOQL query that’s valid for the Named Query API. You can define filter conditions for the query by specifying parameters in a WHERE clause. For example, in `SELECT Id, Name FROM Account WHERE Name = :name`, the condition `Name = :name` filters accounts by name. `Name` is the field, and `:name` is the parameter whose value you pass when you call the API. The API endpoint is automatically created and displayed. For example, `../services/data/v68.0/named/query/SelectAccounts?name=<name>`.

    **note:** Include `Id` and the other fields that you need in the SELECT clause. If you select only the field that you filter on, the response returns only the value that you already passed in. To control the amount of returned data, [include a LIMIT clause](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_limit.htm).

8.  Click **Validate** to validate your SOQL. The **Save** button is unavailable until the SOQL passes validation.

9.  If the Named Query API creator throws an error, correct the SOQL query and click **Validate** again. See the information on supported SOQL syntax later on this page.

10. Enter a description for any parameters that you created. If you intend to use the Named Query API as an agent action, provide enough detail for AI agents to understand how to give the parameter with a valid value.

11. Click **Save**. The Named Query API opens in view mode. From there, you can edit it or open it in API Catalog. You can't edit a Named Query API that's active in API Catalog or that's part of a package. To edit an active Named Query API, first deactivate it in API Catalog.

## Reference

Named Query API execution logic supports the use of parameters only within certain SOQL language features. In a WHERE clause, use parameters in simple expressions such as `Name = :name`, and with the logical operators `AND`, `OR`, `NOT`. You can also use parameters within parentheses. If a LIMIT clause in the top-level query has a colon parameter, it must be named `maxrecords`. For example, the clause `SELECT Id, Name FROM Account LIMIT :maxrecords` is supported.

Parameters aren't supported within these SOQL language features. These features can be used in a Named Query API as long as they don’t contain a parameter reference.

- WHERE clauses:

  - Calculated expressions
  - DISTANCE expressions
  - INCLUDES expressions
  - IN expressions
  - IN colon expressions

- SELECT DISTANCE(...) expressions
- OFFSET clauses
- WITH clauses

Named Query API as an agent action doesn't support the following SOQL language features.

- Aggregate functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`)
- Field aliases with aggregate functions
- `convertCurrency()`
- `convertTimezone()`
- Date functions in `SELECT`
- `DISTANCE()` / geolocation in `SELECT`
- `FORMAT`
- `GROUPING`
- `SELECT COUNT()`
- `toLabel()`
- `TYPEOF`
