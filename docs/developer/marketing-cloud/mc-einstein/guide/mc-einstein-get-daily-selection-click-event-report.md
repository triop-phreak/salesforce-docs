---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06b70e85bfebde0d69e61feb7f17d62c99818b1b31d30b1aabb5d10d2891324a
title: Get Daily Selection and Click Event Reports
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-einstein/guide/mc-einstein-get-daily-selection-click-event-report.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-einstein/guide/mc-einstein-get-daily-selection-click-event-report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08c1c70742acd7e89038970d6e1382eed75fc1853a4df7615dbd50dade6b8dd0
products:
  - Marketing Cloud Engagement
---
# Get Daily Selection and Click Event Reports

Fetch a link to the daily report of asset selections and clicks for the provided date. The link is valid for 300 seconds. Days are defined in the UTC time zone. Visit Salesforce Help to learn more about [report formats](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_daily_events_report.htm).

Reports dated 2021-12-14 and earlier end in _.csv. Reports dated 2021-12-15 and after are compressed and end in _.csv.gz.

## Method and Endpoint

```
GET "/ecs/ecs/external/api/v1/report/selection_click/<YYYY-mm-dd>"
```

## Example Request

```
GET "/ecs/ecs/external/api/v1/report/selection_click/2021-12-16"
```

## Example Response

```
{
    "report": "https://ecs-tenant-reports.s3.us-west-2.amazonaws.com/daily-raw/mid%3D<mid>/date%3D2021-12-16/part-<unique_id>.c000.csv.gz?response-content-disposition=attachment%3B%20filename%3D%22ecs_selection_click_report_<mid>_2021-12-16.csv.gz%22&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=<credential>%2F20220110%2Fus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20220110T154143Z&X-Amz-Expires=300&X-Amz-SignedHeaders=host&X-Amz-Signature=<signature>"
}
```
