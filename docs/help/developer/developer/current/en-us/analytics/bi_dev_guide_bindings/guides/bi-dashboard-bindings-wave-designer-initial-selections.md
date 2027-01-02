---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25b6600012bafa7cb08af682abe677d23c12ff83b5beac1e24a4e37e23199c6d
title: Bind the Initial Filter Selection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_bindings/guides/bi-dashboard-bindings-wave-designer-initial-selections.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-initial-selections.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc29bcf89966f78886a75d142166cbeb835cd93602ab4b66f7ce565f6499eb65
products:
  - CRM Analytics
---
# Bind the Initial Filter Selection

You can use a results interaction to dynamically set the initial selection of a query based on a characteristic of the logged-in user. For example, you can filter a region-based dashboard based on the country of the logged-in user.

- **Example**

**note:** Only `staticflex`-, `saql`-, or `soql`-type queries can use interactions for initial filter selections.

For example, to focus the dashboard on the logged-in user’s country, configure the list widget to select the country when the dashboard first opens.

!["USA" is automatically selected as the country when you first open the dashboard.](https://developer.salesforce.com/docs/media/bi_dev_guide_bindings/bi_dashboards_binding_initial_selection.png)

To implement this behavior, define a query that retrieves the logged-in user’s country from the Salesforce User object. To do this, select the list widget, navigate to the Advanced Editor in the Query section, and add the following JSON query in the Query tab.

```json
"UserData": {
    "groups": [],
    "numbers": [],
    "query": "SELECT Username, Country, FirstName, LastLoginDate
              FROM User WHERE Name = '!{user.name}'",
    "selectMode": "single",
    "strings": [
        "Username",
        "Country",
        "FirstName",
        "LastLoginDate"
    ],
    "type": "soql"
}
```

Then bind the initial selection in the list widget’s query to the logged-in user’s country. Here the binding is in the `start` attribute.

```json
"Billing_Country_2": {
      "groups": [],
      "isFacet": true,
      "label": "Billing Country",
      "numbers": [],
      "query": "q = load \"Opp_Icons\"; q = group q by 'Billing_Country'; q = foreach q generate 'Billing_Country' as 'Billing_Country', sum('Amount') as 'sum_Amount'; q = order q by 'sum_Amount' desc;",
      "selectMode": "multi",
      "start": "{{ cell(UserData.result, 0, 'Country').asObject() }}",
      "strings": [],
      "type": "saql",
      "useGlobal": true
  }
```

For more information about results interactions and bindings, visit the [Use Bindings to Compare Data](https://trailhead.salesforce.com/content/learn/projects/advanced-dashboard-techniques/use-bindings) Trailhead module.

## Set Multiple Initial Selections

The `start` parameter accepts one complete binding expression. The dashboard resolves each binding as a complete statement, so you can’t place more than one binding inside the `start` array.

To set multiple initial selections from your data, collect them into one array with the `toArray` function, and then serialize the array with `asObject()`.

This `start` value isn’t valid because it places separate cell bindings inside an array:

```json
"start": [
  [
    "{{cell(Precision_7_Sphere_i_1.result, 0, \"ProdInitiSel\").asObject()}}",
    "{{cell(Precision_7_Sphere_i_1.result, 0, \"ProdInitiSel2\").asObject()}}"
  ]
]
```

Each element is a separate binding, which isn’t supported. With this form, the dashboard shows the error `The start value specified for this query is invalid.`

This `start` value is valid because it builds one array from a column of results and passes it as a single binding:

```json
"start": "{{toArray(column(InitSelections_1.result, [\"InitialValue\"])).asObject()}}"
```

For more information about `toArray`, see [toArray Function](https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-functions-wave-designer-data-manipulation.md#toarray-function).
