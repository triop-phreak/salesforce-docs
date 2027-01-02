---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f29f0ef7bf3f772ef8a876605f563eeebf12d3347394164e10189f649d10b05d
title: Bulk Data Pull via the Account Engagement API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/bulk-data-pull.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/bulk-data-pull.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 903be4af459ea0283730c895f867388eda7dd8124843efafa6c4766befc5154a
products:
  - Marketing Cloud Account Engagement
---
# Bulk Data Pull via the Account Engagement API

This document outlines the approach and best practices for pulling large amounts of data out of Account Engagement via the API.

## Visitor Activity with Export API

When you need large amounts of visitor activity data, use the Export API. If you need a different object, see [Query the Account Engagement API](#query-the-account-engagement-api) for details on how to retrieve the information using the query endpoint.

The Export API is asynchronous and efficiently scales data retrieval based on the available resources. There are more server resources available for the Export API than the query endpoint, which provides faster results without hitting concurrency and API limits to process multiple queries.

Before getting started, review the documentation for the Export API.

### Best Practice #1 - Polling for Status Updates

Because export is asynchronous, you can poll the Read endpoint of the Export API to see if the export is done processing. The time an export takes depends on how much data is being exported and the resources available for processing. Because export times can vary, we recommend that you start by setting a polling interval between 30 seconds and a few minutes.

If you run an integration regularly, set your polling intervals to the average of the time taken for a few runs of your integration. For example, if your integration runs daily and retrieves all visitor activity data for the previous day, start with a polling frequency of 1 minute. Note the export durations for a few days, then average those times to find a polling interval. In the example, over a few days you notice that your export finishes with an average duration of 15 minutes. Polling every minute is too often and polls 15 times. If you set the polling interval to 5 minutes, it polls three or four times.

If you run integrations sporadically or infrequently, try increasing the polling interval over time. For example, if you track the number of times the integration has polled, you can calculate a gradually increasing polling interval using this function:

```bash
ceil(((n * n)/5)+1)
```

Where `n` is the index of the poll, starting with 0

Using this function to calculate polling interval, you poll a minute the first time, 2 minutes for the second and continue to increase at larger intervals each time. This process allows the integration to check frequently soon after an export is created to catch the quick running exports but also limit the number of polls for exports that are long-running.

Remember that the Read endpoint of the Export API counts toward API limits, so these tips let you adjust how much of that limit is used by your integration.

### Best Practice #2 - Specify Limited Date Ranges

Because the results of the export API are returned only after the query has executed, limiting the date range of the export returns results faster. A way limit date range is to break large date ranges into several smaller ranges.

For example, it's OK to create an export to retrieve a year's worth of visitor activity within a single export by specifying a year duration, like the following.

```powershell
curl https://pi.pardot.com/api/export/version/3/do/create?format=json \
--H Authorization: Bearer <ACCESS TOKEN> \
--H Pardot-Business-Unit-Id: <BUSINESS UNIT ID>
-d '{
    "object": "visitorActivity",
    "procedure": {
        "name": "filter_by_created_at",
        "arguments": {
            "created_after": "2019-12-25 00:00:00",
            "created_before": "2020-12-25 00:00:00"
        }
    }
}'
```

The issue is that all 12 months of data must be queried in order for the results to be returned. There are cases where your integration can use a smaller data set up front and be refined later as more data from the export becomes available. For example, an integration can work off the last month of data while waiting on a three-month range and then increasing to a twelve-month range.

In this example, you could create three different exports with the three different ranges:

Last month

```json
"created_after": "2020-11-25 00:00:00",
"created_before": "2020-12-25 00:00:00"
```

Three months prior

```json
"created_after": "2020-08-25 00:00:00",
"created_before": "2020-11-25 00:00:00"
```

Eight months prior

```json
"created_after": "2019-12-25 00:00:00",
"created_before": "2020-08-25 00:00:00"
```

Instead of waiting for all twelve months of data to be exported at once, the same data is returned in smaller increments, so you can see the newest data sooner.

## Query the Account Engagement API

Pulling data from a query endpoint in the Account Engagement API is a straightforward, two-step process. First, log in with your Account Engagement user email, password, and user key to acquire an API key. Then, use the query endpoint for each data set to pull the data.

Before getting started, review the object documentation and determine which data set you are going to pull. For a data set to be eligible for a bulk data pull, it must have a query operation that supports at least one of the following three sets of search filter criteria parameters:

- `created_before` and `created_after`
- `updated_before` and `updated_after`
- `id_greater_than` and `id_less_than`

Issue an HTTP GET to the appropriate query endpoint to pull the data back. The query response contains up to 200 rows from the data set you have requested.

### Best Practice #1 ‐ Use the Bulk Output Format

For bulk data pulls, we strongly recommended that you use the `bulk` output format, which is highly optimized for performance. The `bulk` output format disables functionality that displays additional data in the API response such as nested object relationships (for example, campaign name for activities). Additionally, the bulk output format omits information about the total number of rows that matched your query, which enables the API to return a response more quickly.

### Best Practice #2 ‐ Avoid Offset

For bulk data pulls, we strongly discourage use of the `offset` parameter. Instead, iterate through the data set using one of the supported search filter criteria parameters.

As you process the query results in your code, store a high water mark value like the largest `id` or most recent `created_at` or `updated_at` value. Then, on your next query, send that high water mark value as the `id_greater_than`, `created_after`, or `updated_after` search filter parameter value.

### Bulk API Request & Response Samples

Example Request & Response (XML)

```bash
curl https://pi.pardot.com/api/visitorActivity/version/3/do/query?output=bulk \
--header Authorization: Bearer <ACCESS TOKEN> \
--header Pardot-Business-Unit-Id: <BUSINESS UNIT ID>
```

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rsp stat="ok" version="1.0">
	<result>
		<visitor_activity>
			<id>1000</id>
			<visitor_id>6789</visitor_id>
			<prospect_id>100</prospect_id>
			<type>1</type>
			<type_name>Email Tracker</type_name>
			<details>http://www.pardot.com/products/demos/flash-demo.html</details>
			<email_id>555</email_id>
			<campaign_id>1</campaign_id>
			<created_at>2021-08-09 19:29:07</created_at>
			</visitor_activity> <visitor_activity>
			<id>1001</id>
			<visitor_id>6789</visitor_id>
			<prospect_id>100</prospect_id>
			<type>1</type>
			<type_name>Email Tracker</type_name>
			<details>http://www.pardot.com/products/demos/flash-demo.html</details>
			<email_id>555</email_id>
			<campaign_id>1</campaign_id>
			<created_at>2021-08-09 20:13:40</created_at>
		</visitor_activity>
	</result>
</rsp>
```

Example Request & Response (JSON)

```bash
curl https://pi.pardot.com/api/visitorActivity/version/3/do/query?output=bulk&format=json \
--header Authorization: Bearer <ACCESS TOKEN> \
--header Pardot-Business-Unit-Id: <BUSINESS UNIT ID>
```

```json
{
  "@attributes": {
    "stat": "ok",
    "version": 1
  },
  "result": {
    "visitor_activity": [
      {
        "id": 1000,
        "visitor_id": 5678,
        "prospect_id": 100,
        "type": 1,
        "type_name": "Email Tracker",
        "details": "http://www.pardot.com/products/demos/flash-demo.html",
        "email_id": 555,
        "campaign_id": 1,
        "created_at": "2021-08-09 19:29:07"
      },
      {
        "id": 1001,
        "visitor_id": 5678,
        "prospect_id": 100,
        "type": 1,
        "type_name": "Email Tracker",
        "details": "http://www.Account Engagement.com/products/demos/flash-demo.html",
        "email_id": 555,
        "campaign_id": 1,
        "created_at": "2021-08-09 20:13:40"
      }
    ]
  }
}
```

## Example of Paging through a Large Set of Results

Because using the offset parameter is discouraged, let’s see how you can use a high water mark value to iterate through multiple pages of results instead. In this example, you query for all visitor activities that occurred yesterday. The `created_after` and `created_before` search filter criteria parameters are perfect for this use case.

To keep things simple, assume there were a total of 5 activities created yesterday (at time of writing, 2016-03-29) at times 02:00, 06:00, 10:00, 14:00, and 18:00. Also assume the API page size limit is 2 rather than 200.

To iterate over the results in the suggested approach, your API integration process would proceed as follows:

1. Log in to the Account Engagement API
2. Pull all visitor activity created after yesterday at midnight (`2016-03-29T00:00:00`) and before tonight at midnight (`2016-03-30T00:00:00`):

Example Request & Response (JSON)

```bash
curl https://pi.pardot.com/api/visitorActivity/version/3/do/query?output=bulk&format=json&created_after=2016-03-29T00:00:00&created_before=2016-03-30T00:00:00&sort_by=created_at&sort_order=ascending \
--header Authorization: Bearer <ACCESS TOKEN> \
--header Pardot-Business-Unit-Id: <BUSINESS UNIT ID>
```

```json
{
  "@attributes": {
    "stat": "ok",
    "version": 1
  },
  "result": {
    "visitor_activity": [
      {
        "id": 1000,
        "created_at": "2016-03-29 02:00:00"
      },
      {
        "id": 1001,
        "created_at": "2016-03-29 06:00:00"
      }
    ]
  }
}
```

_Note_: The example was edited for brevity.

1. The API has returned two results - the activities from 02:00 and 06:00. Since you are paging by `created_at`, set your high water mark value to the `created_at` value of the last record you pull back, `2016-03-30T06:00:00`. You have now retrieved all activities up to that time.
2. Pull all visitor activity created after your high water mark (`2016-03-29T06:00:00`) and before tonight at midnight (`2016-03-30T00:00:00`):

Example Request & Response (JSON)

```bash
curl https://pi.pardot.com/api/visitorActivity/version/3/do/query?output=bulk&format=json&created_after=2016-03-29T06:00:00&created_before=2016-03-30T00:00:00&sort_by=created_at&sort_order=ascending \
--H Authorization: Bearer <ACCESS TOKEN> \
--H Pardot-Business-Unit-Id: <BUSINESS UNIT ID>
```

```json
{
  "@attributes": {
    "stat": "ok",
    "version": 1
  },
  "result": {
    "visitor_activity": [
      {
        "id": 1000,
        "created_at": "2016-03-29 10:00:00"
      },
      {
        "id": 1002,
        "created_at": "2016-03-29 14:00:00"
      }
    ]
  }
}
```

_Note_: The example was edited for brevity.

5. The API returns two more results back - the activities from 10:00 and 14:00. Since you are paging by `created_at`, update your high water mark value to the `created_at` value of the last record you pull back, `2021-03-29T14:00:00`. You have now retrieved all activities up to that time.
6. Pull all visitor activity created after your high water mark (`2021-03-29T14:00:00`) and before tonight at midnight (`2021-03-30T00:00:00`):

Example Request & Response (JSON)

```bash
curl https://pi.pardot.com/api/visitorActivity/version/3/do/query?output=bulk&format=json&created_after=2021-03-29T14:00:00&created_before=2021-03-30T00:00:00&sort_by=created_at&sort_order=ascending \
--header Authorization: Bearer <ACCESS TOKEN> \
--header Pardot-Business-Unit-Id: <BUSINESS UNIT ID>
```

```json
{
  "@attributes": {
    "stat": "ok",
    "version": 1
  },
  "result": {
    "visitor_activity": [
      {
        "id": 1001,
        "created_at": "2021-03-29 18:00:00"
      }
    ]
  }
}
```

_Note_: The example was edited for brevity.

1. The API returns one result back, the activity from 18:00. As the max page size is 2 and the API returned one record, you know you are at the end of the list of records and do not need to query any further. If the API had returned 2 records you would repeat the query process again with a new high water mark. You know it’s safe to stop when the number of records returned by the API is less than the max page size.
