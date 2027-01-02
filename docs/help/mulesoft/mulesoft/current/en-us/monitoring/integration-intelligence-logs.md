---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cf37ca0951caed5e1373c288b021b3a275f9462fce9550bff581817f57048969
title: Getting Logs with Integration Intelligence
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/integration-intelligence-logs.md
canonical_url: https://docs.mulesoft.com/monitoring/integration-intelligence-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d0614ab89306c564a956ed2f6eb89d70a48485e5e8991389d77f3a11ff44abc8
description: Search, analyze, and retain logs from MuleSoft Anypoint Monitoring for your Mule apps and APIs in Integration Intelligence within the Salesforce ecosystem.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Search, analyze, and retain logs from MuleSoft Anypoint Monitoring for your Mule apps and APIs in Integration Intelligence within the Salesforce ecosystem.
keywords: MuleSoft, Anypoint Monitoring, Integration Intelligence, logs, log retention, log analysis, Salesforce ecosystem, Mule app logs, API logs
---

# Getting Logs with Integration Intelligence

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/info.svg)](/monitoring/#billing)

Troubleshoot, analyze, and retain logs from Anypoint Monitoring for your Mule apps and APIs in
Integration Intelligence.

![Integration Intelligence Logs](/mulesoft/current/en-us/monitoring/_images/ii-logs.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Integration Intelligence in the Salesforce Integration app</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td><strong>Logs</strong> in Integration Intelligence</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Log count over time</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td>Filters for selecting a <a href="#lookback">time period</a>, specific log levels, loggers, and Mule apps</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td>Logs by timestamp, log level, app, logger, and log message</td></tr></tbody></table>

## Before You Begin

Meet these prerequisites:

Complete the procedures in [Setting Up Integration Intelligence](https://docs.mulesoft.com/monitoring/integration-intelligence-setup).

## Supported Deployment Types

For logs, Integration Intelligence supports Mule apps and Mule APIs deployed to these hosts:

- CloudHub

- CloudHub 2.0

- Runtime Fabric

For dashboards in Integration Intelligence, see
[Supported Deployment Types (for metrics in dashboards)](https://docs.mulesoft.com/monitoring/integration-intelligence-dashboards#supported-deployment-types).

For information about hosts, see
[Runtime Plane Hosting Options](https://docs.mulesoft.com/hosting-home/#runtime-plane-hosting-options).

## Lookback Period

Data collection for logs begins after you set up Integration Intelligence.

From the **Time Period** filter, you can select from predefined ranges for the year (including the
fiscal year), month, week, day (defaults to 30 days), or quarter (including the fiscal quarter), or
you can select a custom date range. The custom date range selector also indicates the available date
range for your data.

## Find Integration Intelligence Logs

Integration Intelligence logs are accessible from your Anypoint Platform and through the Salesforce
App Launcher:

- [Navigate to Logs from Anypoint Platform](#nav-insights)

- [Navigate to Logs from the Salesforce App Launcher](#nav-salesforce)

### Navigate to Logs from Anypoint Platform

Navigate to Integration Intelligence logs from Anypoint Platform.

![Banner for navigating to Integration Intelligence from Anypoint Insights](/mulesoft/current/en-us/monitoring/_images/ii-go-to-ii.png)

1.  Meet the prerequisites in [Before You Begin](#prereqs).

2.  Log in to Anypoint Platform with a user account that has
    [permission to access Anypoint Monitoring content](https://docs.mulesoft.com/monitoring/am-permissions).

3.  Navigate to Anypoint Monitoring:

    Click **Monitoring** from the Anypoint Platform home page or from the **Runtimes** menu in the
    header.

4.  From the banner in the Anypoint Insights header, click **Go to Integration Intelligence**.

    Integration Intelligence automatically opens to **Dashboards**, and **Logs** is accessible from
    the Integration Intelligence sidebar.

5.  From the Integration Intelligence sidebar, click **Logs**.

6.  [Check your logs](#check-logs).

### Navigate to Logs from the Salesforce App Launcher

Integration Intelligence resides in the Integration app. If you’re connected to the Salesforce org
that supports your MuleSoft telemetry data, you can navigate directly to your Integration
Intelligence logs from the App Launcher:

1.  Meet the prerequisites in [Before You Begin](#prereqs).

2.  From your Salesforce environment, click ![](/mulesoft/current/en-us/monitoring/_images/ii-app-launcher-icon.png) (App Launcher).

3.  From the App Launcher, find and select the **Integration** app.

    The launcher opens to the app’s **Intelligence** tab.

4.  From the Integration Intelligence sidebar, click **Logs**.

5.  [Check your logs](#check-logs).

## Check Logs

Use **Logs** in Integration Intelligence to troubleshoot issues.

> [!IMPORTANT] After initial ingestion, data can take up to 10 minutes to appear in Integration
> Intelligence. The first time you open **Logs**, it can take a few additional minutes for events
> and log entries to load.

1.  Navigate to **Logs**.

    For guidance see [Find Integration Intelligence Logs](#nav-ii).

2.  Optionally, narrow the scope of logs:

    - **Log Levels** includes **WARN**, **ERROR**, or **FATAL**.

    - **Logger**: Log4j logger class, such as `HttpListenerRegistry`

    - **Application**: Name of the Mule app that produces the logs.

3.  Review the log message.

    For long messages, you can click the message to display the entire message.
