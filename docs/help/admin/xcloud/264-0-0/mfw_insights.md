---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90f2e8106b813a01f5d488d4752fb10fa8cc57763c388603ae5d38a4316a44ba
title: Multi-Framework Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mfw_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mfw_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9f1d0e7fc1d3cfc5f60d333d242cf342a66a767978eb114639cf3b4468e5789
description: Use Multi-Framework Insights to measure and improve the performance of your most-used Multi-Framework apps. The dashboard identifies up to ten apps with the highest total page views over the last seven days. You can drill down into each app to see more detailed analytics and visualizations.
products:
  - Cross Cloud
release: "264"
---
# Multi-Framework Insights

Use Multi-Framework Insights to measure and improve the performance of your most-used Multi-Framework apps. The dashboard identifies up to ten apps with the highest total page views over the last seven days. You can drill down into each app to see more detailed analytics and visualizations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_note.png)

Note

As part of Scale Center, Multi-Framework Insights isn't supported in Government Cloud Plus.

## Generate the Multi-Framework Insights Report

To generate the Multi-Framework Insights report:

1. From Setup, in the Quick Find box, enter Multi-Framework Insights and click **Multi-Framework Insights**.
2. Click **Generate Insight Report**.
3. After the report finishes generating, click **Most-Used Apps Insights** to see high-level metrics for your most-used Multi-Framework apps. To see detailed metrics for a specific app, click **View details** in the Most-Used Apps Insights list or click the corresponding tab at the top of the dashboard.

## Most-Used Apps Insights

This tab displays up to ten of your apps with the most page views over the last seven days. For each app, it calculates a Performance Score based on its Largest Contentful Paint (LCP), or the time it takes to render the app’s largest visual element on the screen. The score is calculated as follows:

- Good: LCP less than or equal to 2.5 seconds.
- Needs Improvement: LCP greater than 2.5 seconds and less than 4 seconds.
- Poor: LCP greater than or equal to 4 seconds.

You can also see the following Key Metrics in this tab.

 
| Metric | Details |
| --- | --- |
| Largest Contentful Paint | Time (ms) it takes to render the largest visual element on the screen, indicating when the page's main content has loaded. The dashboard measures LCP using the 75th percentile (P75), meaning 75% of all page loads were at this speed or faster. P75 provides a better picture of the user experience for slower performance than the median (P50) or average. |
| Total Page Views | Total number of page views over the last seven days. You can use it as a way to track increasing usage of your Salesforce implementation. |
| Average Page Views | Average number of page views over the last seven days. |
| Average Daily Active Users (DAU) | The average DAU over the last seven days. DAU is the count of unique users who visited your site. |

To see more detailed Key Insights for an app, click **View details** on the app’s card in Most-Used Apps Insights or click the app name in the navigation bar at the top of the dashboard.

## Detailed App Insights

The following insights are only visible when you drill down into a specific app.

 
| Metric | Details |
| --- | --- |
| Time to First Byte | Time (ms) from when a request to load the page is sent to the server until the first byte of the response is received. |
| First Contentful Paint | Time (ms) from when the page starts loading to when any part of the page's content is rendered on the screen. |
| Experience Page Time | Time (ms) a page takes to become fully interactive, a Salesforce performance metric. |
| Interaction to Next Paint | Time (ms) from a user interaction to when the next frame is painted. |

**Performance and Usage Trends**

The Performance Trends chart helps you identify and understand performance patterns. You can see when performance is spiking, whether performance is degrading over time, or if recent changes have improved page load times.

The Performance Trends chart tracks data over the last seven days for these metrics:

- Largest Contentful Paint (LCP)
- Time to First Byte (TTFB)
- First Contentful Paint (FCP)
- Experience Page Time (EPT)
- Interaction to Next Paint (INP)

Next to Performance Trends, the Usage Trends chart monitors the scale of your org's activity. By evaluating page view and DAU data trends over the last seven days, you can visualize how usage patterns shift over time.

**Performance and Usage by Region or Country**

You can also visualize LCP data geographically using the Performance by Region or Country map. Hover over highlighted areas of the map to see performance metrics for a specific geographical area over the last seven days.

The Usage by Region or Country map offers geographic insights into your org’s reach and user base. Hover over highlighted areas to see usage metrics for a region or country.

**Performance and Usage by Browser**

The Performance by Browser bar chart compares LCP measurements for different browsers. Hover over a bar to see additional performance metrics for a specific browser.

The Usage by Browser pie chart breaks down your app’s total page views by browser. Hover over a slice to see more usage metrics for a browser.

**Performance of Most-Used Pages**

This table highlights up to ten pages with the most page views so you can identify areas of improvement with the greatest user impact. It presents P75 performance and usage metrics for up to ten pages.