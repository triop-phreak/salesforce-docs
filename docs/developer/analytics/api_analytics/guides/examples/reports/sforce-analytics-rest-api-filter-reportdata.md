---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a6de36b2c8db96266cc8152b385c686afb4676ce3aca96ca2ca97d95752cc0a
title: Filter Reports on Demand
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/examples/reports/sforce-analytics-rest-api-filter-reportdata.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/sforce-analytics-rest-api-filter-reportdata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faaa18b547e106dca6063244cef285b15b173fc7b9bf5865ef365aaf824b96d3
products:
  - CRM Analytics
---

# Filter Reports on Demand

To get specific results on the fly, filter reports through the API. Filter changes made through the API does not affect the source report definition. Using the API, you can filter with up to 20 custom field filters and add filter logic (such as AND, OR). But standard filters (such as range), filtering by row limit, and cross filters are unavailable.

Before you filter a report, it’s helpful to check these properties in the metadata that tell you if a field can be filtered, the values and criteria you can filter by, and filters that already exist in the report.

-   filterable
-   filterValues
-   dataTypeFilterOperatorMap
-   reportFilters

You can filter reports during synchronous or asynchronous report runs by making a POST request to the Execute Sync or Execute Async resource.

## Example

In a POST request, an accounts report is filtered synchronously by these passing filters with filter logic in the metadata to the Execute Sync resource.

1.  Account Name not equal to Data Mart
2.  Account Owner not equal to Admin User
3.  Annual Revenue greater than "100,000"
4.  Industry not equal to Manufacturing,Recreation

Filter logic: (1 OR 4) AND 2 AND 3.

```nolang
{
    "reportMetadata": {
        "name": "FilterAcctsReport",
        "id": "00OD0000001cw27MAA",
        "reportFormat": "SUMMARY",
        "reportBooleanFilter": "(1OR4)AND2AND3",
        "reportFilters": [
            {
                "value": "DataMart",
                "operator": "notEqual",
                "column": "ACCOUNT.NAME"
            },
            {
                "value": "AdminUser",
                "operator": "notEqual",
                "column": "USERS.NAME"
            },
            {
                "value": "\"100,000\"",
                "operator": "greaterThan",
                "column": "SALES"
            },
            {
                "value": "Manufacturing,Recreation",
                "operator": "notEqual",
                "column": "INDUSTRY"
            }
        ],
        "detailColumns": [
            "RATING",
            "LAST_UPDATE",
            "SALES"
        ],
        "developerName": "Filter_Accts_Report",
        "reportType": {
            "type": "AccountList",
            "label": "Accounts"
        },
        "currency": null,
        "aggregates": [
            "s!SALES",
            "RowCount"
        ],
        "groupingsDown": [
            {
                "name": "USERS.NAME",
                "sortAggregate": "s!SALES",
                "sortOrder": "Desc",
                "dateGranularity": "None"
            },
            {
                "name": "ACCOUNT.NAME",
                "sortAggregate": null,
                "sortOrder": "Asc",
                "dateGranularity": "None"
            },
            {
                "name": "DUE_DATE",
                "sortAggregate": null,
                "sortOrder": "Asc",
                "dateGranularity": "Month"
            }
        ],
        "groupingsAcross": []
    }
}
```

In response to the POST request, the report returns data that meets the given criteria.

```nolang
{
    "hasDetailRows": false,
    "attributes": {
        "describeUrl": "/services/data/v29.0/analytics/reports/00OD0000001cw27MAA/describe",
        "instancesUrl": "/services/data/v29.0/analytics/reports/00OD0000001cw27MAA/instances",
        "type": "Report",
        "reportName": "Filter Accts Report",
        "reportId": "00OD0000001cw27MAA"
    },
    "factMap": {
        "1_0!T": {
            "aggregates": [
                {
                    "value": 56000000,
                    "label": "$56,000,000"
                },
                {
                    "value": 1,
                    "label": "1"
                }
            ]
        },
        "7_1!T": {
            "aggregates": [
                {
                    "value": 24000000,
                    "label": "$24,000,000"
                },
                {
                    "value": 1,
                    "label": "1"
                }
            ]
        },
...
    "allData": true,
    "reportMetadata": {
        "name": "Filter Accts Report",
        "id": "00OD0000001cw27MAA",
        "reportFormat": "SUMMARY",
        "reportBooleanFilter": "(1 OR 4) AND 2 AND 3",
        "reportFilters": [
            {
                "value": "Data Mart",
                "operator": "notEqual",
                "column": "ACCOUNT.NAME"
            },
            {
                "value": "Admin User",
                "operator": "notEqual",
                "column": "USERS.NAME"
            },
            {
                "value": "\"100,000\"",
                "operator": "greaterThan",
                "column": "SALES"
            },
            {
                "value": "Manufacturing,Recreation",
                "operator": "notEqual",
                "column": "INDUSTRY"
            }
        ],
        "detailColumns": [
            "RATING",
            "LAST_UPDATE",
            "SALES"
        ],
...
    }
}
```

**See Also**  


-   [Execute Sync](https://developer.salesforce.com/docs/analytics/reference/reports/sforce-analytics-rest-api-getreportrundata.md)

