---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a644bf6ce1d56f888efc32d93f12a21af7f33f98b816a636b8b7a514d84a8a5
title: filters Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-filters-parameters.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-filters-parameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c630ad34619d1503ed2ed9080676c256eb13e9c081c10efc2fefb311ae14de38
products:
  - CRM Analytics
---

# filters Properties

The `filters` key defines all global filters included in the dashboard. It contains a separate node, with configurable properties, for each global filter. Global filters apply to all layouts, but you can specify whether each widget applies the global filters.

| Property Name | Description                                                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`       | Field label displayed in the global filter                                                                                                                      |
| `fields`      | API name of the field by which to filter the records; a global filter can’t be based on multiple fields                                                         |
| `operator`    | Filter operator; supported operators are `in` (equals), `not in` (doesn’t equal), and `matches` (contains)                                                      |
| `locked`      | Prevents dashboard viewers from being able to change the global filter and for an incoming filter passed from a linked dashboard to overwrite the global filter |
| `dataset`     | Contains the `name` field, which specifies the API name of the dataset that contains the filter field.                                                          |
| `value`       | Array of field values used to filter the records                                                                                                                |

Example `dataset`:

```nolang
"dataset": {
    "name": "opportunity"
},
```

To view an example of the `filters` key configured with the properties in the table, see [filters JSON](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-filters.md). Each hash contains the configured properties for a single filter.
