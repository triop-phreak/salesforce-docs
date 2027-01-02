---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8873bf9f74db897fd8959fbc79ff0496ce11205a678dbe231d23bbc864a8d606
title: staticflex Step Type Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-steps-types-staticflex.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-steps-types-staticflex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15e9eac7bd705a127bdfecd7517409cd0dcad9a7e629ff304e681a03be602098
products:
  - CRM Analytics
---

# staticflex Step Type Properties

Use the `staticflex` step type to manually define your own set of data. For example, you can use this step to populate a list of static values in a toggle or list widget. It can also be used to provide values to a binding. For example, it can provide possible filters, groups, measures, sort order, and limits.

| Field Name       | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`           | Step type. Set to `staticflex`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `label`          | Step label, which is primarily used for display in the dashboard designer user interface.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `values`         | Values for the static step. You can have multiple fields for each static value, where each field provides different information about the value, like a label, measurement, or range. When the static step is associated with a widget, the widget uses the first specified field as the display label. You can use other fields to specify values or ranges that you can use to facet or bind steps. For more information about binding a static step to another step, see the [Analytics Bindings Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_bindings.meta/bi_dev_guide_bindings/bi_dbjson_bindings.htm). For more information about faceting a static step with another data source, see [Configure Cross-Dataset Faceting with Connected Data Sources](https://help.salesforce.com/articleView?id=bi_dashboard_data_source_connections.htm). If you use the static step wizard to create the step, the step contains the following default fields: `display` and `value`, as shown in the JSON example. You can change these arbitrary field names and add more fields. The values in each field must have the same datatype, like numbers, strings, or arrays. For instance, if a row has `"value": "123"`, another row can't have `"value": [123]`. |
| `broadcastFacet` | Controls whether the step's selections are broadcasted as facets. Faceting is when a selection in a widget filters other steps in the dashboard. Default is `true`. To enable this step to broadcast facets, set this property to `true` and connect this step with another data source. This step type can't receive facets.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `isGlobal`       | Not applicable. You can only apply this property on steps that are connected to a global filter widget—all other steps ignore this property.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `useGlobal`      | Indicates whether to apply global filters to this step (`true`) or not (`false`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `selectMode`     | Determines the selection interaction. The options for charts are: `none`, `single`, and `singlerequired`. The options for list, range, and toggle selectors are: `single`, `singlerequired`, `multi`, and `multirequired`. `selectMode` doesn't apply to number, values table, compare table, date, and global filter widgets.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `start`          | The initial selections that are applied to the step when the dashboard first opens.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

Static example `start`:

```nolang
 "start": {
    "display": [
        "Atlanta"
    ]
}
```

Binding example `start`:

```nolang
"start": {
"display" : "{{column(LoggedinUserInfo_1.result, [\"ManagerId\"]).asObject()}}"
}
```

## Example: staticflex Step

```nolang
"my_opps_1": {
    "numbers": [],
    "strings": [],
    "groups": [],
    "broadcastFacet": true,
    "selectMode": "single",
    "datasets": [],
    "dimensions": [],
    "type": "staticflex",
    "label": "my opps",
    "values": [
        {
            "display": "All opps",
            "value": "false"
        },
        {
            "display": "My opps",
            "value": "true"
        }
    ]
}
```
