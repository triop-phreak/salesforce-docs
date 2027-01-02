---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb1a4a31b5604a3f17fd3d9291d5cd1e006001c6205886762c8f454410c8a34b
title: List Daily Selection and Click Event Reports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-einstein/guide/mc-einstein-list-daily-selection-click-even-report.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-einstein/guide/mc-einstein-list-daily-selection-click-even-report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67dd5d5b8da74bc321b777c2261b7c5e28013da3ecbab1de54da8080ef57779f
products:
  - Marketing Cloud Engagement
---
# List Daily Selection and Click Event Reports

Fetch a list of daily reports. Apply date filters to limit the result set. The default start date is the first day of the month. The default end date is the last day of the month. The previous day’s report is available by 02:30 UTC.

## Method and Endpoint

```
GET "/ecs/ecs/external/api/v1/report/selection_click"
```

## Request Body Parameters

| Name       | Type | Description                                                                                |
| ---------- | ---- | ------------------------------------------------------------------------------------------ |
| end_date   | date | The date of the last report in YYYY-MM-DD format. Use to limit the results in the report.  |
| start_date | date | The date of the first report in YYYY-MM-DD format. Use to limit the results in the report. |

## Example Request

```
GET "/ecs/ecs/external/api/v1/report/selection_click?start_date=2021-12-09&end_date=2021-12-16"
```

## Example Response

```
{
    "available": [
        "2021-12-09",
        "2021-12-10",
        "2021-12-11",
        "2021-12-12",
        "2021-12-13",
        "2021-12-14",
        "2021-12-15",
        "2021-12-16"
    ]
}
```
