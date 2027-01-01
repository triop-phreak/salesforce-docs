---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bdeb9d04813918cd70a68f0d5545066c987937c23852690f938d4fd71eebfb4
title: Technical Salesforce Commerce API (Shopper Commerce API (SCAPI)) Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_technical_scapi_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_technical_scapi_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0c689b6b2d4f1761746bc5e67dabfd1165216139095c5825435885eaf1d8775
description: The Technical Salesforce Commerce API (SCAPI) Dashboard in B2C Commerce Reports & Dashboards reports on your site’s SCAPI requests. Along with response-time and request-volume metrics, it includes a Cache Hit Ratio report, which shows cache hit, cache miss and store, and cache miss rates that the OCAPI dashboard doesn’t provide. The metrics update daily, and all times are in Greenwich Mean Time (GMT).
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Technical Salesforce Commerce API (Shopper Commerce API (SCAPI)) Dashboard

The Technical Salesforce Commerce API (SCAPI) Dashboard in B2C Commerce Reports & Dashboards reports on your site’s SCAPI requests. Along with response-time and request-volume metrics, it includes a Cache Hit Ratio report, which shows cache hit, cache miss and store, and cache miss rates that the OCAPI dashboard doesn’t provide. The metrics update daily, and all times are in Greenwich Mean Time (GMT).

**Average Response Time**

The Average Response Time report shows the trend of average response time per request. Response time appears in milliseconds. The graphs plots response time points for each day during the selected period. To see response times, hover over the plot line. Track controller response time to troubleshoot and identify your resource optimization.

**Cache Hit Ratio**

The Cache Hit Ratio report shows three ratios for the selected time period, cache hit, cache miss and store, and cache miss.

- The Cache Hit report is the percentage of responses retrieved from the web adapter page cache.
- Cache Miss and Store is the percentage of responses created by an appserver, marked as cacheable, and stored in the web adapter page cache.
- Cache Miss is the percentage of responses not retrieved from the web adapter page cache.

**Request Report**

The number of requests for filtered SCAPI resources per day.

**Non200-Level Responses**

The Non200-Level Responses report plots trended frequency as a percent of total requests that resulted in a non200-level response code during the dashboard time period. To see the number and type of non200-level response for a day, hover over a plot point on the graph.

**Response Time Distribution**

This report shows the number of requests by response time in 500-millisecond segments. For example, during the dashboard period, a site received 10 million requests. And, 7 million requests had a response time of 0-400 milliseconds. Also, 3 million requests had a response time of 500-999 milliseconds. The bar graph shows the number of requests in each response segment, and the percentage of total responses represented. Review the performance of your system and controllers. A peak in response time coupled with a high number of controller requests can indicate a controller issue.

**SCAPI Requests**

This report lists the SCAPI API request during the dashboard time period. Use the report to track SCAPI API use and response times.