---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48d923a970980b1933f6eedcfe0ca28bf28ce0cef9a873a7a1509a17f245cf09
title: How Does AgentExchange App Analytics Data Flow?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/second-generation/appexchange/app-analytics/app-analytics-data-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/app-analytics-data-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fffae3b2c3030a7d0e745fe452f597b88a5ba890cd298f4a20e3ce7d0455318
products:
  - AppExchange
---

# How Does AgentExchange App Analytics Data Flow?

As your customers use your managed packages, they produce data. Their usage data is collected daily in our data lake from each Salesforce instance. Usage data arrives to our data lake throughout the day. From time to time, there can be data arrival delays. Also, data builds and timestamps vary by data type. For these reasons, to optimize your data retrieval, plan out your AgentExchange App Analytics query strategy.

| Required Editions                                                                        |
| ---------------------------------------------------------------------------------------- |
| Available in: both Salesforce Classic and Lightning Experience                           |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

Because Salesforce instances and your subscribers are located around the world, the time of data collection varies by region. EU (EMEA) data arrives first, then North America (NA) data. Data from Asia Pacific (AP) instances arrives last.

Our AgentExchange App Analytics jobs run on local instance times on a non-peak schedule. Depending on when you query for your data and where your customers are located, sometimes you retrieve 100% of your data at one time. Other times you must issue more queries to retrieve it all.

![Your managed package and customer data flows into the Salesforce Data Lake and into an App Analytics query request.](https://developer.salesforce.com/media/pkg2_dev/app_analytics_data_flow.png)

Data delivery to and arrival in our data lake also depends on factors that can affect a given instance, such as the health of the instance or technical dependencies. Ordinarily you can expect all your org data to arrive in the data lake by `23:00` Coordinated Universal Time (UTC) the day after it was recorded. However, occasionally, there can be delays.

Each AgentExchange App Analytics data type is also compiled at different times.

| Data Type               | Build Information                                                                                                                                                                                                                                   | Example                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Subscriber Snapshots    | <ul><li>Snapshots use data collected at approximately `01:00` instance local time.</li><li>Snapshots are generated nightly at approximately `03:00` instance local time.</li><li>All timestamps are normalized to `00:00 UTC`of that day.</li></ul> | For the March 1, 2021 snapshot:<ul><li>All records have this timestamp: `2021-03-01T00:00:00Z`.</li><li>All data normally arrives by March 2, 2021 `23:00 UTC.`</li></ul>                                                                                                                                                                                                                                                            |
| Package Usage Summaries | <ul><li>Summaries use data collected for an entire month.</li><li>Summaries are built monthly.</li><li>All timestamps are normalized to `00:00 UTC` on the last day of the month.</li></ul>                                                         | For the March 2021 summary available on April 1, 2021:<ul><li>All records have this timestamp: `2021-03-31T00:00:00Z`.</li><li>All data normally arrives by April 1, 2021 `23:00 UTC`.</li><li>In this example, we recommend that you query for your summary data on April 3, 2021 or later. We recommend a 2-day query delay to ensure that all of your subscriber data from all worldwide instances finished processing.</li></ul> |
| Package Usage Logs      | <ul><li>Usage logs use data from the previous day.</li><li>Usage logs are generated nightly at approximately `05:00` instance local time.</li></ul>                                                                                                 | For the March 1, 2021 log file:<ul><li>All records have precise timestamps associated with when that log event occurred.</li><li>All data normally arrives by March 2, 2021 `23:00 UTC.`</li></ul>                                                                                                                                                                                                                                   |
