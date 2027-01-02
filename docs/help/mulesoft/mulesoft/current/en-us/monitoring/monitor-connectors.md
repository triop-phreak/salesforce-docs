---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2c832a09d7a890c4460e10e4feed91f1ff5cfebed4552ae3cbc9e2c37f4f7e24
title: Getting Performance Metrics from Connectors
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/monitor-connectors.md
canonical_url: https://docs.mulesoft.com/monitoring/monitor-connectors
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 821bf051b7077eddb30a685fc3d5be3955f87fbef2dc465d05e764cd79d87c06
description: View performance metrics for supported Anypoint connectors in your Mule apps using MuleSoft Anypoint Monitoring and Anypoint Insights.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: View performance metrics for supported Anypoint connectors in your Mule apps using MuleSoft Anypoint Monitoring and Anypoint Insights.
keywords: MuleSoft, Anypoint Monitoring, connector metrics, Anypoint connectors, connector performance, Mule app connectors, Anypoint Insights, connector monitoring
---

# Getting Performance Metrics from Connectors

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/info.svg)](/monitoring/#billing)

View performance metrics for supported Anypoint connectors in your Mule apps using Anypoint Insights
in Anypoint Monitoring.

## Supported Mule Versions

To monitor connectors, you must use a
[supported Mule version](https://docs.mulesoft.com/release-notes/mule-runtime/mule-esb) for your apps:

- Hybrid deployments

- CloudHub and CloudHub 2.0 deployments

> [!NOTE] If your app uses Java 17, you must specify the version during deployment. For a list of
> compatible connectors, see
> [Java 17 Compatible Anypoint Connectors](https://help.salesforce.com/s/articleView?language=en_US&id=000782248&type=1).

## Connector Metrics

The type of connector determines the charts that are displayed. Unless otherwise specified, the
following metrics are for outbound requests only.

<table><colgroup><col> <col></colgroup><thead><tr><th>Connector</th><th>Charts</th></tr></thead><tbody><tr><td><p><strong>Anypoint MQ (Inbound)</strong></p></td><td><div><div><ul><li><p>Requests: Average number of Anypoint MQ connector inbound requests, grouped by operation and automatic intervals</p></li><li><p>Response Time: Average response time of Anypoint MQ connector inbound requests, grouped by operation and automatic intervals</p></li><li><p>Failures: Average number of Anypoint MQ connector inbound request failures, grouped by operation and automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>Anypoint MQ (Outbound)</strong></p></td><td><div><div><ul><li><p>Requests: Average number of Anypoint MQ connector outbound requests, grouped by operation and automatic intervals</p></li><li><p>Response Time: Average response time of Anypoint MQ connector outbound requests, grouped by operation and automatic intervals</p></li><li><p>Failures: Average number of Anypoint MQ connector outbound request failures, grouped by operation and automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>Database</strong></p></td><td><div><div><ul><li><p>Requests: Average number of Database connector requests, grouped by automatic intervals</p></li><li><p>Response Time: Average response time of Database connector requests, grouped by automatic intervals</p></li><li><p>Failures: Average number of Database connector request failures, grouped by automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>FTP</strong></p></td><td><div><div><ul><li><p>Requests: Average number of FTP connector requests, grouped by automatic intervals</p></li><li><p>Response Time: Average response time of FTP connector requests, grouped by automatic intervals</p></li><li><p>Failures: Average number of FTP connector request failures, grouped by automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>HTTP</strong></p></td><td><div><div><ul><li><p>Requests: Average number of HTTP connector requests, grouped by automatic intervals</p></li><li><p>Response Time: Average response time of HTTP connector requests, grouped by automatic intervals</p></li><li><p>Failures: Average number of HTTP connector request failures, grouped by automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>Object Store</strong></p></td><td><div><div><ul><li><p>Requests: Average number of Object Store connector requests, grouped by operation and automatic intervals</p></li><li><p>Response Time: Average response time of Object Store connector requests, grouped by operation and automatic intervals</p></li><li><p>Failures: Average number of Object Store connector request failures, grouped by operation and automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>Salesforce</strong></p></td><td><div><div><ul><li><p>Requests: Average number of Salesforce connector requests, grouped by automatic intervals</p></li><li><p>Response Time: Average response time of Salesforce connector requests, grouped by automatic intervals</p></li><li><p>Failures: Average number of Salesforce connector request failures, grouped by automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>SFTP</strong></p></td><td><div><div><ul><li><p>Requests: Average number of SFTP connector requests, grouped by automatic intervals</p></li><li><p>Response Time: Average response time of SFTP connector requests, grouped by automatic intervals</p></li><li><p>Failures: Average number of SFTP connector request failures, grouped by automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>SMTP</strong></p></td><td><div><div><ul><li><p>Requests: Average number of SMTP connector requests, grouped by automatic intervals</p></li><li><p>Response Time: Average response time of SMTP connector requests, grouped by automatic intervals</p></li><li><p>Failures: Average number of SMTP connector request failures, grouped by automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>Web Services</strong></p></td><td><div><div><ul><li><p>Requests: Average number of Web Services connector requests, grouped by automatic intervals</p></li><li><p>Response Time: Average response time of Web Services connector requests, grouped by automatic intervals</p></li><li><p>Failures: Average number of Web Services connector request failures, grouped by automatic intervals</p></li></ul></div></div></td></tr><tr><td><p><strong>Other</strong></p></td><td><div><div><p>The connector type "Other" is any connector not specified in this table.</p></div><div><ul><li><p>Requests: Average number of requests of connectors of type Other, grouped by automatic intervals</p></li><li><p>Response Time: Average response time of requests of connectors of type Other, grouped by automatic intervals</p></li><li><p>Failures: Average number of request failures of other types of connectors, grouped by automatic intervals</p></li></ul></div></div></td></tr></tbody></table>

## Access Connector Monitoring

1.  Log in to Anypoint Platform with a user account that has
    [permission to access Anypoint Monitoring content](https://docs.mulesoft.com/monitoring/am-permissions).

2.  Navigate to Anypoint Monitoring:

    Click **Monitoring** from the Anypoint Platform home page or from the **Runtimes** menu in the
    header.

3.  Open **Insights**.

4.  Navigate to a Mule app that uses a supported connector.

5.  In the detail page for the app, click **Connectors** to view connector metrics.

    If you don’t see the **Connectors** tab, verify that you have the Anypoint Integration Advanced
    package or a Titanium subscription to Anypoint Platform and that the app you selected is running
    on a supported version of Mule.
