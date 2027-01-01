---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7415a5e4a4f34c099b61ff34b35099dfc4c749efcce626ade797d5082f0b7f12
title: Technical Open Commerce API (OCAPI) Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_technical_ocapi_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_technical_ocapi_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bae4eccc8ddef02022fa2b9f67506e1a3d78595d48a96e5c39135565df661e0b
description: The Technical Open Commerce API (OCAPI) Dashboard in B2C Commerce Reports & Dashboards reports on your site’s OCAPI requests, with metrics for average response time, request volume, non-200-level responses, and response time distribution. The metrics update daily, and all times are in Greenwich Mean Time (GMT).
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Technical Open Commerce API (OCAPI) Dashboard

The Technical Open Commerce API (OCAPI) Dashboard in B2C Commerce Reports & Dashboards reports on your site’s OCAPI requests, with metrics for average response time, request volume, non-200-level responses, and response time distribution. The metrics update daily, and all times are in Greenwich Mean Time (GMT).

**Average Response Time**

The Average Response Time report shows the trend of average response time per request. Response time appears in milliseconds. The graphs plots response time points for each day during the selected period. To see response times, hover over the plot line. Track controller response time to troubleshoot and identify your resource optimization.

**Request Report**

The number of requests for filtered OCAPI resources per day.

**Non200-Level Responses**

The Non200-Level Responses report plots trended frequency as a percent of total requests that resulted in a non200-level response code during the dashboard time period. To see the number and type of non200-level response for a day, hover over a plot point on the graph.

**Response Time Distribution**

This report shows the number of requests by response time in 500-millisecond segments. For example, during the dashboard period, a site received 10 million requests. And, 7 million requests had a response time of 0-400 milliseconds. Also, 3 million requests had a response time of 500-999 milliseconds. The bar graph shows the number of requests in each response segment, and the percentage of total responses represented. Review the performance of your system and controllers. A peak in response time coupled with a high number of controller requests can indicate a controller issue.

**OCAPI Requests**

This report lists the OCAPI API request during the dashboard time period. Use the report to track OCAPI API use and response times.