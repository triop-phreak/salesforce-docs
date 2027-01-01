---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e0e7ce8f86e8ab1d6e29a9d6f4cb897f9fc180f7ed0d357a98d40aecdcf604e
title: Analyze Mobile App Adoption and Stability with Mobile Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_mobile_insights_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_mobile_insights_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10ebfa7c9fc401534b18b661efdf14ed4987874f0767cb4e87622899cbdb5dc5
description: Track how your mobile workers adopt the Field Service mobile app, how stable the app is, and where technical issues slow down service delivery.
products:
  - Field Service
release: "264"
---
# Analyze Mobile App Adoption and Stability with Mobile Insights

Track how your mobile workers adopt the Field Service mobile app, how stable the app is, and where technical issues slow down service delivery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Field Service Mobile Insights includes two dashboards. The Usage dashboard shows whether your mobile workers use the app. The Telemetry dashboard shows how well the app performs. Use the filters on both dashboards to move from org-wide trends to troubleshooting for an individual mobile worker.

## Filter Dashboard Data

Filters apply to the Usage and Telemetry dashboards.

- **Date Range**: Select **Today** for live monitoring, or **Last 7 Days** or **Last Week** for trends.
- **Device Type**: Show data for specific device models, such as iPhone 16 or Samsung Galaxy, to troubleshoot hardware-specific issues.
- **OS**: Compare performance between iOS and Android.
- **App Version**: Track the rollout of a new app version.
- **Resource Name**: Show data for one mobile worker to address a specific support issue.

## Usage Dashboard

The Usage dashboard shows app adoption and daily activity so you can see whether your mobile workers use the app.

- **Daily Active Users**: The current number of mobile workers who use the app, compared to the total number of assigned licenses.
- **Mobile Active Users Over Time**: A line chart of daily active users for each week in the selected period.

Distribution charts show the environment that your mobile workers use.

- **Device Type**: The number of users for each device model, such as iPhone 16, iPhone 15, Samsung Galaxy, or iPad Air.
- **App Version**: The number of users for each installed app version.
- **By OS**: The number of users for each operating system.

## Telemetry Dashboard

The Telemetry dashboard shows the technical health of the app. Higher stability means less downtime and more satisfied mobile workers. Each metric compares the current period to the previous period.

- **Crash-Free Sessions**: The percentage of app sessions that ended without a crash. Keep this number high for a good user experience.
- **Session Crashes**: The total number of app crashes. Investigate increases, especially when the crash-free percentage is also low.
- **Total Sessions**: The total number of app sessions started. Use this number to understand the scale behind the crash-free percentage.

The Crash-Free Sessions Over Time chart tracks stability for iOS and Android on a 90%–100% scale, with a separate line for each OS and weekly points on the x-axis. Use it to compare operating systems. A significant drop for one OS points to an OS-specific performance issue.

## Tips for Using Mobile Insights

- **Investigate stability drops**: If the Crash-Free Sessions Over Time chart shows a sharp decline for one OS, check for recent app version releases or OS updates that can cause instability.
- **Compare adoption to licenses**: Check the Daily Active Users card regularly to make sure that nearly all your mobile workers use their licenses.
- **Isolate hardware issues**: If a team reports app issues, use the Device Type filter to find out whether the problem is limited to a certain device model, such as older tablets.