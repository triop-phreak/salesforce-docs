---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5100e459e9827116e05d612d359a6900a01d13a4770700101ad85f827f28e42e
title: filters JSON
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-filters.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2f7a649e05b382f5dc3209b87ed492ae2c028340014bd07d0520aadfed0a6f8
products:
  - CRM Analytics
---

# filters JSON

The `filters` section defines the global filters added to a global filter panel widget, which is available in the dashboard designer.

## Global Filters Example

```nolang
"filters": [
    {
        "label": "Account.Type",
        "fields": [
            "Account.Type"
        ],
        "operator": "in",
        "locked": false,
        "dataset": {
            "name": "opportunity"
        },
        "value": [
            "Customer"
        ]
    },
    {
        "label": "ForecastCategory",
        "fields": [
            "ForecastCategory"
        ],
        "operator": "in",
        "locked": true,
        "dataset": {
            "name": "opportunity"
        },
        "value": [
            "BestCase"
        ]
    }
],
```

- **[filters Properties](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-filters-parameters.md)**


    The `filters` key defines all global filters included in the dashboard. It contains a separate node, with configurable properties, for each global filter. Global filters apply to all layouts, but you can specify whether each widget applies the global filters.
