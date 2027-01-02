---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 20838ebef394ca322cd881731ec6046145b3ff42c841dc4297e6a574e11466c1
title: Viewing Reports in Anypoint Monitoring
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/reports.md
canonical_url: https://docs.mulesoft.com/monitoring/reports
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d43d6b5fa9f66869e3b8714251421abb22f194e883a3eea05cdef33d82335135
description: View and download reports on Mule app performance, requests, failures, CPU, and memory utilization across environments in MuleSoft Anypoint Monitoring.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: View and download reports on Mule app performance, requests, failures, CPU, and memory utilization across environments in MuleSoft Anypoint Monitoring.
keywords: MuleSoft, Anypoint Monitoring, reports, Mule app reports, performance reports, CPU utilization, memory utilization, app failures, monitoring reports
---

# Viewing Reports in Anypoint Monitoring

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/info.svg)](/monitoring/#billing)

View and download reports on Mule app performance, requests, failures, and resource utilization
across environments in Anypoint Monitoring.

![List of reports on the Reports page](/mulesoft/current/en-us/monitoring/_images/reports-hf.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Selects an environment for Mule apps, such as a production or sandbox environment.<div><p>In US and EU clouds only, the classic version of Anypoint Monitoring provides the environment selector on a separate page.</p></div></td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Displays reports:<div><ul><li><p>All deployment types provide <strong>Requests</strong>, <strong>Performance</strong>, and <strong>Failures</strong> reports.</p></li><li><p>CloudHub deployments provide <strong>CPU Utilization</strong> and <strong>Memory Utilization</strong> reports.</p></li></ul></div></td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Lists apps you can click to get more details about the app:<div><ul><li><p>Review the app target, request volume, and number of successful requests in the selected time range.</p><div><p>You can also sort columns by clicking a column heading.</p></div></li><li><p>Clicking an app opens the details page in <strong>Insights</strong>.</p></li></ul></div></td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>Sets a lookback period for the reports (24 hours and 7, 15, 30, and 90 days)</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>Manually refreshes report data</td></tr><tr><td><i data-value="6"></i><b>6</b></td><td>Downloads report data from the selected tab to CSV format</td></tr></tbody></table>

## Access Reports

1.  Log in to Anypoint Platform with a user account that has
    [permission to access Anypoint Monitoring content](https://docs.mulesoft.com/monitoring/am-permissions).

2.  Navigate to Anypoint Monitoring:

    Click **Monitoring** from the Anypoint Platform home page or from the **Runtimes** menu in the
    header.

3.  In the sidebar, click **Reports**.

4.  From **Environment**, select the environment where the apps you want to view are deployed.

5.  Select the lookback period to view reports for that time range.

6.  Click a report type:

    - [Requests](#requests)

    - [Performance](#performance)

    - [Failures](#failures)

    - [CPU Utilization](#cpu)

    - [Memory Utilization](#memory)

### Requests

Click the **Requests** tab to view information about app requests, including:

- **Request Volume**: The total number of inbound requests to the app in the specified time range.

- **Successful Requests**: The total number of successful inbound requests to the app within the
  specified time range.

### Performance

Click the **Performance** tab to view information about app performance metrics, including:

- **Request Volume**: The total number of inbound requests to the app in the specified time range.

- **Response Time**: The average response time (in milliseconds) for inbound requests to the app.

### Failures

Click the **Failures** tab to view information about app request failures, including:

- **Request Volume**: The total number of inbound requests to the app in the specified time range.

- **Successful Requests**: The number of successful inbound requests to the app in the specified
  time range.

- **Failed Requests**: The total number of failed inbound requests to the app in the specified time
  range. An inbound request failure occurs when a Mule flow in your deployed Mule app throws an
  exception. Inbound failures differ from outbound failures, which indicate exceptions from outbound
  connector operations, such as from an HTTP Request operation in the Anypoint Connector for HTTP
  (HTTP Connector). Failure counts apply only to exceptions from the app, so a 4xx or 5xx reply code
  to a caller isn’t a failure unless the reply is due to an unmanaged exception.

### CPU Utilization

Click the **CPU Utilization** tab to view information about the average percentage of the CPU
utilized by the JVM.

> [!NOTE] This tab isn’t available to apps in
> [hybrid standalone deployments](https://docs.mulesoft.com/hybrid-standalone/).

### Memory Utilization

Click the **Memory Utilization** tab to view information about the memory utilization of each app
running in the environment, including:

- **Memory Utilization**: The amount of the heap memory used by the JVM.

- **Total Memory**: The total size of the app’s heap memory.

- **Memory Pressure**: The percentage of heap memory in use, calculated as memory used divided by
  total memory.

> [!NOTE] This tab isn’t available to apps in
> [hybrid standalone deployments](https://docs.mulesoft.com/hybrid-standalone/).

## Export a Report as a CSV

Export a report on all apps in the selected tab as a CSV file.

1.  Navigate to a report.

    For guidance, see [Access Reports](#access-reports).

2.  Click **Export CSV** to download the CSV file.
