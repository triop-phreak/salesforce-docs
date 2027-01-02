---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dda7ecc2a7ac6a53f2ce45184a3f0b56f1e1c36d1cfbde5ca2bd7332d4c6ca6
title: dataSourceLinks JSON
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_json/guides/bi-dbjson-datasourcelinks.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-datasourcelinks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc848b06d86018d3f5c15fefe12a3144e35b0cd7d60bc0bb372759f9ce47cd27
products:
  - CRM Analytics
---

# dataSourceLinks JSON

The `dataSourceLinks` section defines all data sources configured for the dashboard.

For more information about connected data sources, see [Configure Cross-Dataset Faceting with Connected Data Sources](https://help.salesforce.com/articleView?id=bi_dashboard_data_source_connections.htm).

## Example

```nolang
"dataSourceLinks": [
    {
        "fields": [
            {
                "dataSourceName": "ServiceOpportunity3",
                "dataSourceType": "saql",
                "fieldName": "AccountId"
            },
            {
                "dataSourceName": "account",
                "dataSourceType": "saql",
                "fieldName": "Id"
            }
        ],
        "label": "ServiceOpportunities Dataset to Account Dataset: Account ID",
        "name": "Link_970"
    },
    {
        "fields": [
            {
                "dataSourceName": "ServiceOpportunity3",
                "dataSourceType": "saql",
                "fieldName": "StageName"
            },
            {
                "dataSourceName": "Static_Opp_Stage_1",
                "dataSourceType": "static",
                "fieldName": "value"
            }
        ],
        "label": "Static Opp Stage to ServiceOpportunities Dataset",
        "name": "Link_953"
    }
]
```

- **[dataSourceLinks Properties](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-datasourcelinksproperties.md)**


    The `dataSourceLinks` key defines all data source connections for the dashboard. It contains a separate node for each connection. Each connection has properties about each data source.
