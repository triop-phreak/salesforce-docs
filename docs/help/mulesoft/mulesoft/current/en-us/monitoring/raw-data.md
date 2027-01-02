---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c05ae44fff4d3cfe3b866fd836497669798105c7a1666ce75018ea2292627db
title: Downloading Archived Log Data
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/raw-data.md
canonical_url: https://docs.mulesoft.com/monitoring/raw-data
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7978fd2133f540f830db190f868447898894d85618ca0f90ae3764482bfc559e
description: Download archived log data collected by MuleSoft Anypoint Monitoring for Mule apps running in hybrid, CloudHub, or Runtime Fabric deployments.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Download archived log data collected by MuleSoft Anypoint Monitoring for Mule apps running in hybrid, CloudHub, or Runtime Fabric deployments.
keywords: MuleSoft, Anypoint Monitoring, raw data, archived logs, log download, log export, compliance logs, Mule app data
---

# Downloading Archived Log Data

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/info.svg)](/monitoring/#billing)

Download archived log data (raw data) collected by Anypoint Monitoring on Mule apps that are running
in hybrid, CloudHub, or Runtime Fabric deployments. This data is helpful for security, compliance,
or other purposes when you need to examine or collect your warehoused data.

![Raw Data downloads in Anypoint Monitoring](/mulesoft/current/en-us/monitoring/_images/raw-data.png)

Log data is archived regularly.

## Download Raw Log Data

1.  Log in to Anypoint Platform with a user account that has
    [permission to access Anypoint Monitoring content](https://docs.mulesoft.com/monitoring/am-permissions).

2.  Navigate to Anypoint Monitoring:

    Click **Monitoring** from the Anypoint Platform home page or from the **Runtimes** menu in the
    header.

3.  In the sidebar, click **Raw Data**.

4.  Select the **Environment** and **Resource**.

5.  Provide the date for the data you want to download, for example: `07/31/2026`.

6.  Locate and download log data that you want to examine.

## Troubleshoot

These factors impact the availability of data on the selected date:

- The app must be connected and running.

- Your subscription must support this feature.

## See Also

[Logs in Anypoint Monitoring](https://docs.mulesoft.com/monitoring/logs)
