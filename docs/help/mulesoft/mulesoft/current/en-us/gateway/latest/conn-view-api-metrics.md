---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8a8ae03c331ececf8efa8a8715b4f6be31fd8258391e526a62ae4ff56a1db8f1
title: Viewing Key Metrics in API Manager for Omni Gateway in Connected Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/conn-view-api-metrics.md
canonical_url: https://docs.mulesoft.com/gateway/latest/conn-view-api-metrics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d63a998c1df638335d2d06c82562e90ba7feb93f00006b239c8a77bca4c5c9a2
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Viewing Key Metrics in API Manager for Omni Gateway in Connected Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

API Manager and Anypoint Monitoring collect metrics on active Omni Gateway API instances. You can
view charts related to these metrics and filter the data by date.

The metrics available in API Manager are considered **Key Metrics** and are described here. **Key
Metrics** are available with all Anypoint Platform subscriptions. For additional Omni Gateway API
metrics not included in the **Key Metrics** section, use
[Anypoint Monitoring](https://docs.mulesoft.com/monitoring/anypoint-insights) (Anypoint Integration Advanced package or
Titanium subscriptions only). You can navigate to Anypoint Monitoring by clicking **Anypoint
Monitoring** from Anypoint Platform.

> [!NOTE] The **Mule API Analytics** tab in API Manager is currently not available for Omni Gateway
> APIs. Use the **Key Metrics** or the additional metrics in Anypoint Monitoring.

## Key Metrics

1.  Log in to Anypoint Platform.

2.  In the navigation bar or the Anypoint Platform page, click **API Manager**.  
    The **API Instances** page appears, showing a list of API instances that are available in your
    organization.

3.  Click the API instance.  
    The **API Summary** page appears, showing general information and the status of the API
    instance.

    To see an API instance in Anypoint Monitoring, from the **Key Metrics** section click **View
    more metrics in Anypoint Monitoring dashboard** or navigate to Anypoint Monitoring directly.

The **Key Metrics** section shows four charts. If charts do not appear for your API instance,
refresh your browser.

## Understanding Key Metrics

The **Key Metrics** section of the API summary contains the following charts:

Total Requests

Sum of requests in the selected time period for the given API.

Data is aggregated in one minute increments.

Total Policy Violations

Sum of requests that return policy violations.

Data is aggregated in one minute increments.

Total Errors

Sum of HTTP response codes that occur in the selected time period. The response codes counted in
this metric are 400, 401, 402, 403, 404, 405, 408, 409, 410, 411, 412, 413, 415, 416, 417, 420, 422,
429, 500, 502, 503, 504, 504, 510, and 511.

Data is aggregated in one minute increments. In the chart, HTTP response codes are abbreviated as
4xx and 5xx.

Average Response Time

Average response time of requests in the selected time period for the given API.

Data is aggregated in one minute increments.

## Setting the Time Period for Key Metrics

You can view the data points collected for the last given period of time (such as the last 5 or 30
minutes) or over a given date and time range. Use the drop-down in the calendar icon to select the
time period to display.

## See Also

- [Using Omni Gateway API Alerts](https://docs.mulesoft.com/gateway/latest/use-api-alerts)

- [Configuring Alerts in Anypoint Monitoring](https://docs.mulesoft.com/monitoring/alerts-hf).

- [Monitoring Metrics from Anypoint Insights](https://docs.mulesoft.com/monitoring/anypoint-insights)
