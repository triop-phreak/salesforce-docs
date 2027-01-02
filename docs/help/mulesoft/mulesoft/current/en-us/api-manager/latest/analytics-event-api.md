---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 588a0012a5179fdc77f6b32ea2a20b374091b8c6d6f474b5fb1cb8246c724731
title: Manage Mule API Analytics Reports
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/analytics-event-api.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/analytics-event-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 459c958aa498eda5673920cc287d4fcba257ba491ef79f42edb943cd04cd5870
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
keywords: analytics, api, reports
---

# Manage Mule API Analytics Reports

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule API Analytics reports let you download API event data in CSV or JSON format for selected APIs,
versions, environments, and time windows. The service retains about one month of data, can lag up to
ten minutes, and throttles callers to ten requests per minute with a twenty-thousand-event cap per
request. It suits ad hoc analysis instead of bulk export or continuous synchronization. For reliable
delivery of event data into another system, see
[Forward Mule API Analytics Events to External Systems](https://docs.mulesoft.com/api-manager/latest/analytics-event-forward).

## Access Mule API Analytics

You can access Mule API Analytics from Anypoint Monitoring or API Manager.

To open Mule API Analytics from Anypoint Monitoring:

1.  Go to **Anypoint Platform** > **Anypoint Monitoring**.

2.  In the left navigation, select **Mule API Analytics**.

To open Mule API Analytics from API Manager:

1.  Go to **Anypoint Platform** > **API Manager**.

2.  In the left navigation, select **Mule API Analytics**.

## Create a Report

Mule API Analytics reports identify API events such as policy violations from rate limiting or IP
filtering. If the analytics service or Anypoint Platform is temporarily unavailable, Anypoint
Platform may submit multiple data points to avoid telemetry data loss, which can cause a report to
contain duplicate entries.

1.  From the **Mule API Analytics** page, select an environment from the **Environment** dropdown
    menu.

2.  Click **New**.

3.  In the **Create report** window, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p><strong>Title</strong></p></div></div></td><td><div><div><p>A name for the report. Required. Maximum 100 characters.</p></div></div></td></tr><tr><td><div><div><p><strong>Data Source</strong></p></div></div></td><td><div><div><p>The API to report on. Select <strong>All APIs</strong> to include all APIs in the organization, or choose a specific API by name.</p></div></div></td></tr><tr><td><div><div><p><strong>API Version / Instance</strong></p></div></div></td><td><div><div><p>The API version or instance to include. Available only when you select a specific API in <strong>Data Source</strong>.</p></div></div></td></tr><tr><td><div><div><p><strong>Date Range</strong></p></div></div></td><td><div><div><p>The time window for the report. Options: <strong>1 Hour</strong>, <strong>3 Hours</strong>, <strong>1 Day</strong>, <strong>1 Week</strong> (default), <strong>30 days</strong>, or <strong>Custom</strong>. When you select <strong>Custom</strong>, enter a <strong>Start</strong> and <strong>End</strong> date and time.</p></div></div></td></tr><tr><td><div><div><p><strong>Format</strong></p></div></div></td><td><div><div><p>Output format: <strong>CSV</strong> (default) or <strong>JSON</strong>.</p></div></div></td></tr><tr><td><div><div><p><strong>Fields</strong></p></div></div></td><td><div><div><p>The event fields to include in the report. Required. Click <strong>Select all fields</strong> to add all available fields, or use the dropdown to add individual fields. See <a href="#report-data-fields-reference">Report Data Fields Reference</a>.</p></div></div></td></tr></tbody></table>

    The **URL** field updates automatically as you make selections and shows the API endpoint that
    will be called when you run the report.

4.  Click **Save** to save the report, or **Run** to download the report immediately without saving.

## Run a Saved Report

The Mule API Analytics report list shows the name and URL endpoint for each saved report.

1.  From the **Mule API Analytics** page, select the environment where the report was created.

    Reports are stored per environment. A report created in the Sandbox environment does not appear
    in Production.

2.  Click **Run** next to the report to download.

    The report downloads as a CSV or JSON file named after the report title.

> [!NOTE] The Analytics Event API displays the start time data is available from. If no data exists
> for the selected range, a warning message appears.

## Edit a Report

To edit a Mule API Analytics report:

1.  From the **Mule API Analytics** page, click the report name.

2.  In the **Edit report** window, update the date range, format, or fields as needed.

    > [!NOTE] You can’t change the **Title** or **Data Source** after saving. To change those,
    > delete the report and create a new one.

3.  Click **Save**, or click **Run** to download the report with the updated settings without
    saving.

## Delete a Report

To delete a saved Mule API Analytics report:

1.  From the **Mule API Analytics** page, click **Delete** next to the report you want to remove.

2.  In the confirmation window, click **Delete** to confirm, or **Cancel** to return to the report
    list.

## Search for a Report

Use the **Find reports by name** search field to filter by the name of the Mule API Analytics
report.

## Analytics Events API Limits and Best Practices

The Analytics Events API enforces these limits:

- One-month data retention

- Data availability delay of up to 10 minutes

- Maximum 10 requests per minute (requests above this rate are throttled)

- Maximum 20,000 events per request

Before you use the Analytics Events API programmatically, review these requirements:

- Don’t allow calls to overlap time intervals.

- Don’t repeat the same request for every API that you have.

- Although the Analytics Events API enforces a limit of 10 requests per minute, the best practice is
  1 request per minute.

- Don’t use the Analytics Events API for data synchronization.

  To synchronize event data with an external system, see
  [Forward Mule API Analytics Events to External Systems](https://docs.mulesoft.com/api-manager/latest/analytics-event-forward).

### View Report Output with Curl

The **URL** field in the Create or Edit report window shows the endpoint you can call directly with
an access token.

To retrieve the access token and call the report endpoint:

1.  Open a terminal and run this command:

    TOKEN=$(curl -s https://anypoint.mulesoft.com/accounts/login -d
    "username=<YOUR-USERNAME>&password=<YOUR-PASSWORD>" | jq -r .access\_token)

    This command returns an access token stored in the `$TOKEN` variable:

    ```json
    {
      "access_token": "54545454-5454-5454-5454-545454545454",
      "token_type": "Bearer",
      "redirectUrl": "/accounts/#/cs/profile/home"
    }
    ```

    The `jq` command-line JSON processor is one option for getting the access token value. Download
    and install it or equivalent software.

2.  Copy the URL from the **Manage Reports** page and use the `$TOKEN` variable in the next request.

    Example for organizations without environments:

    ```console
    curl -H "Authorization: Bearer $TOKEN" "https://anypoint.mulesoft.com/analytics/1.0/<ORGANIZATION_ID>/events?format=csv&startDate=2016-01-01&endDate=2016-12-31&fields=Application%20Name.Client%20IP.Resource%20Path" > output.csv
    ```

    Example for organizations with environments:

    ```console
    curl -H "Authorization: Bearer $TOKEN" "https://anypoint.mulesoft.com:443/analytics/1.0/<ORGANIZATION_ID>/environments/<ENVIRONMENT_ID>/events?format=csv&apiIds=<API_ID>&duration=30d" > output.csv
    ```

3.  If the request is successful, an output file downloads to the directory where you ran the
    command.

### Curl Command Options Reference

You can add optional query parameters to curl commands:

<table><colgroup><col> <col></colgroup><thead><tr><th>Option</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>apiIds</strong></p></td><td><div><div><p>Comma-delimited list of API IDs to include in a query. Omit or specify <code>all</code> or <code>*</code> to include all APIs.<br></p></div><div><p><strong>Type:</strong> string<br><strong>Required:</strong> no<br><strong>Example:</strong> <code>appIds=42,54</code></p></div></div></td></tr><tr><td><p><strong>apiVersionIds</strong></p></td><td><div><div><p>Comma-delimited list of API version IDs to include in query. Omit or specify <code>all</code> or <code>*</code> to include all API versions. Ignored if no value was specified for API IDs.<br></p></div><div><p><strong>Type:</strong> string<br><strong>Required:</strong> no<br><strong>Example:</strong> <code>apiVersionIds=42,54</code></p></div></div></td></tr><tr><td><p><strong>duration</strong></p></td><td><div><div><p>The duration over which the report should return data. Consists of an integer number denoting quantity and a single-letter suffix denoting units.</p></div><div><p>Suffix is one of:</p></div><div><ul><li><p><code>d</code>: Days</p></li><li><p><code>h</code>: Hours</p></li><li><p><code>m</code>: Minutes</p></li><li><p><code>s</code>: Seconds</p></li></ul></div><div><p>To cover a duration of one week, specify <code>7d</code> as the duration. To cover half a minute, specify <code>30s</code>.<br></p></div><div><p><strong>Type:</strong> string<br><strong>Required:</strong> no<br><strong>Example:</strong> <code>duration=45m</code></p></div></div></td></tr><tr><td><p><strong>fields</strong></p></td><td><div><div><p>Fields to include in the report. Required for CSV output and optional for JSON output. The list of fields can be comma- or period-delimited. Use <code>%20</code> for spaces. You can use any value in <a href="#report-data-fields-reference">Report Data Fields Reference</a>. Timestamp, API Name, API ID, API Version, API Version ID are always included in reports.<br></p></div><div><p><strong>Type:</strong> string<br><strong>Required:</strong> no<br><strong>Example:</strong> <code>fields=Hardware%20Platform.Client%20IP.Resource%20Path</code></p></div></div></td></tr><tr><td><p><strong>format</strong></p></td><td><div><div><p>Determines the serialization format of the returned data. Either <code>csv</code> or <code>json</code>.<br></p></div><div><p><strong>Type:</strong> string<br><strong>Required:</strong> yes<br><strong>Example:</strong> <code>format=csv</code></p></div></div></td></tr><tr><td><p><strong>maxResults</strong></p></td><td><div><div><p>Maximum number of events to return. Default value is <code>20000</code>.<br></p></div><div><p><strong>Type:</strong> integer<br><strong>Required:</strong> no<br><strong>Example:</strong> <code>maxResults=3</code></p></div></div></td></tr><tr><td><p><strong>startDate</strong></p></td><td><div><div><p>Starting date and time, as described by <a href="http://joda-time.sourceforge.net/apidocs/org/joda/time/format/ISODateTimeFormat.html#dateTimeParser()">ISO Date Time Parser</a>.<br></p></div><div><p><strong>Type:</strong> date<br><strong>Required:</strong> no<br><strong>Example:</strong> <code>startDate=2016-01-01T08:15:30-05:00</code></p></div></div></td></tr><tr><td><p><strong>endDate</strong></p></td><td><div><div><p>Ending date and time, as described by <a href="http://joda-time.sourceforge.net/apidocs/org/joda/time/format/ISODateTimeFormat.html#dateTimeParser()">ISO Date Time Parser</a>.<br></p></div><div><p><strong>Type:</strong> date<br><strong>Required:</strong> no<br><strong>Example:</strong> <code>endDate=2016-11-10</code></p></div></div></td></tr></tbody></table>

## Report Data Fields Reference

Your report can include these fields:

<table><colgroup><col> <col></colgroup><thead><tr><th>Data Field Name</th><th>Description</th></tr></thead><tbody><tr><td><p><strong>Application</strong></p></td><td><div><div><p>Client ID associated with the incoming API request.</p></div></div></td></tr><tr><td><p><strong>Application Name</strong></p></td><td><div><div><p>Name of the application making the API request (only available when a client ID is passed with the request).</p></div></div></td></tr><tr><td><p><strong>Browser</strong></p></td><td><div><div><p>Browser type associated with the incoming API request.</p></div></div></td></tr><tr><td><p><strong>City</strong></p></td><td><div><div><p>The city from which the API request originated (inferred by the IP address of the client).</p></div></div></td></tr><tr><td><p><strong>Client IP</strong></p></td><td><div><div><p>IP address of the client making the API request.</p></div></div></td></tr><tr><td><p><strong>Continent</strong></p></td><td><div><div><p>The continent from which the API request originated (inferred by the IP address of the client).</p></div></div></td></tr><tr><td><p><strong>Country</strong></p></td><td><div><div><p>The country from which the API request originated (inferred by the IP address of the client).</p></div></div></td></tr><tr><td><p><strong>Hardware Platform</strong></p></td><td><div><div><p>The hardware type of the client making the request (such as Mobile, Tablet, Desktop, etc.).</p></div></div></td></tr><tr><td><p><strong>Message ID</strong></p></td><td><div><div><p>Message ID value.</p></div></div></td></tr><tr><td><p><strong>OS Family</strong></p></td><td><div><div><p>The client OS type: Mac OS X, iOS, Windows, Linux.</p></div></div></td></tr><tr><td><p><strong>OS Major Version</strong></p></td><td><div><div><p>Operating system major version.</p></div></div></td></tr><tr><td><p><strong>OS Minor Version</strong></p></td><td><div><div><p>Operating system minor version.</p></div></div></td></tr><tr><td><p><strong>OS Version</strong></p></td><td><div><div><p>Operating system version.</p></div></div></td></tr><tr><td><p><strong>Postal Code</strong></p></td><td><div><div><p>The postal code from which the API request originated (inferred by the IP address of the client).</p></div></div></td></tr><tr><td><p><strong>Request Outcome</strong></p></td><td><div><div><p>Indicates whether a request was successful or resulted in a policy violation.</p></div></div></td></tr><tr><td><p><strong>Request Size</strong></p></td><td><div><div><p>The size (in bytes) of the incoming client request.</p></div></div></td></tr><tr><td><p><strong>Resource Path</strong></p></td><td><div><div><p>The path of the client request.</p></div></div></td></tr><tr><td><p><strong>Response Size</strong></p></td><td><div><div><p>The size in bytes of the API response. See note below.</p></div></div></td></tr><tr><td><p><strong>Response Time</strong></p></td><td><div><div><p>The processing time of the API request.</p></div></div></td></tr><tr><td><p><strong>Runtime Host</strong></p></td><td><div><div><p>The hostname of the Mule runtime that processed the API request.</p></div></div></td></tr><tr><td><p><strong>Status Code</strong></p></td><td><div><div><p>The HTTP status code of the response.</p></div></div></td></tr><tr><td><p><strong>Timezone</strong></p></td><td><div><div><p>The time zone from which the API request originated (inferred by the IP address of the client).</p></div></div></td></tr><tr><td><p><strong>User Agent Name</strong></p></td><td><div><div><p>The complete user agent string for the incoming client request.</p></div></div></td></tr><tr><td><p><strong>User Agent Version</strong></p></td><td><div><div><p>The version of the user agent string for the incoming client request.</p></div></div></td></tr><tr><td><p><strong>Verb</strong></p></td><td><div><div><p>The REST verb associated with the API client request (GET, POST, PATCH, etc.).</p></div></div></td></tr><tr><td><p><strong>Violated Policy Name</strong></p></td><td><div><div><p>The name of the policy violated by the API request (if any).</p></div></div></td></tr></tbody></table>

In your query, if the `Content-Length` header is:

- Present: `Response Size` is set to that value.

- Not present and the payload is a String: Mule API Analytics calculates the length of the String
  and reports that value.

- Not present and the payload is not a String: Mule API Analytics reports the response size as -1.

  For example, if the output returned is a DataWeave stream and the `Content-Length` header is not
  present, the Analytics Event API does not report a response size because the value is not a
  String. However if your application performs a String conversion, the response size is listed.

## Restrict Client IP Data in Analytics

If you don’t want to forward client IP data, set
`anypoint.platform.analytics_include_client_ip=false` in the `wrapper.conf` file of your Mule
runtime. To set properties, refer to
[Configuring Properties](https://docs.mulesoft.com/mule-runtime/latest/configuring-properties).

If you choose not to forward client IP data, geolocalized data such as **City**, **Continent**,
**Postal Code**, **Country**, and **Timezone** is also not available.

## See Also

- [Forward Mule API Analytics Events to External Systems](https://docs.mulesoft.com/api-manager/latest/analytics-event-forward)

- [jq command-line JSON processor](https://stedolan.github.io/jq/)
