---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95f714503f2d3b337f7f5d2c2e2dde5152009e1c5c5a1e115b45b323a02536ac
title: soql Step Type Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-steps-types-soql.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-soql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d403f5c57b74c60eb7b25c6df5007c7e665fa131b3f476e2273d8a9d56de562a
products:
  - CRM Analytics
---

# soql Step Type Properties

Use to directly query Salesforce objects—both standard and custom—to get Salesforce data that’s not available in datasets. You can also query external objects created with an OData adapter for Salesforce Connect. To view the results in the dashboard, the user viewing the dashboard must have access to the object and fields queried by the `soql` step. The SOQL query returns only records to which the user has access.

For more information about using Salesforce Connect to access external data, see the [Salesforce Connect](https://help.salesforce.com/articleView?id=platform_connect_about.htm) Salesforce Help.

| Field Name | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `type`     | Step type. Set to `soql`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `label`    | Step label, which is primarily used for display in the dashboard designer user interface.                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `query`    | The SOQL query used to retrieve results from a Salesforce object. Because Salesforce—not Analytics—executes the query, the maximum number of returned results depends on the SOQL query limit. For more information about SOQL queries, see [SOQL and SOSL Reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_sosl_intro.htm). Every field listed in your SOQL query must be listed in one of the metadata properties: `strings`, `numbers`, or `groups`. |
| `strings`  | Flags the specified fields as non-grouping dimensions. For example, you can flag a field as a dimension for a values table in which no groupings are allowed. If you use a binding to determine the field, specify the binding here as well.                                                                                                                                                                                                                                                                       |
| `numbers`  | Flags the specified fields as measures. If you use a binding to determine the field, specify the binding here as well.                                                                                                                                                                                                                                                                                                                                                                                             |
| `groups`   | Flags the specified fields as groupings. For example, you can flag a field as a grouping for a pivot table or chart. If you use a binding to determine the field, specify the binding here as well.                                                                                                                                                                                                                                                                                                                |

**note:** This step type doesn’t support faceting. If needed, you can use a binding to filter other steps based on a selection in a `soql` step.

## Example: soql Step

```nolang
"soql": {
  "type": "soql",
  "query": "SELECT Name from ACCOUNT",
  "strings": ["Name"],
  "numbers": [],
  "groups": [],
  "selectMode": "single"
}
```

## Example: Total Number of Active Salesforce Users

The following query gets the total number of active users from the Salesforce User object. In this example, we name the count expression as “foo” and then reference it by name in the `numbers` parameter.

```nolang
"soql": {
  "type": "soql",
  "query": "SELECT count(id) foo FROM User u WHERE u.IsActive = true",
  "strings": [],
  "numbers": ["foo"],
  "groups": [],
  "selectMode": "single"
}
```

If you don’t name the count expression, the query produces an "expr0" field that you can use in the `numbers` parameter.

```nolang
"soql": {
  "type": "soql",
  "query": "SELECT count(id) FROM User u WHERE u.IsActive = true",
  "strings": [],
  "numbers": [ "expr0" ],
  "groups": [],
  "selectMode": "single"
}
```
