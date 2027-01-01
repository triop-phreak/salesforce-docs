---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 030e9f0295242ed049e18c5fdaa3ab44832161bb6114798a1329a86eaa65e3a0
title: Platform Events Investigations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/scale_center_platform_events_investigation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.scale_center_platform_events_investigation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 915259aeee8537d016d056ee3d9fadc2138754036b27bf4374b94c14516231fb
description: Surface high-volume platform event publishing and delivery patterns, runtime breakdowns, limit consumption breaches, and user and subscriber breakdowns in your org.
products:
  - Cross Cloud
release: "264"
---
# Platform Events Investigations

Surface high-volume platform event publishing and delivery patterns, runtime breakdowns, limit consumption breaches, and user and subscriber breakdowns in your org.

Considerations

- The Platform Events investigation works off platform telemetry already collected. It doesn't add a subscriber or count against your Platform Events quota or limits.
- No setup is required beyond enabling Scale Center.

To run a Platform Events investigation:

From Performance Analysis

1. From Setup, in the Quick Find box, enter Scale Center, then click **Performance Analysis**.
2. Click **New Analysis**.
3. For type, select **Platform Events**.
4. Select the time zone, start date, and end date.
5. Give the investigation a name, then click **Submit**.

From the Org Performance Errors Chart

1. From Setup, in the Quick Find box, enter Scale Center, then click **Org Performance**.
2. In the Errors Chart, identify a spike of interest.
3. Click the spike, then select **Platform Events** from the dropdown.
4. Give the investigation a name, then click **Submit**.

![Platform Events Investigation Categories](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-scalability-264-0-0-production-enus/7543b2bc-1753-49b0-8996-dad7a2fdf4ee/images/icon_example.png)

Platform Events Investigation Categories

 
| Category | Description |
| --- | --- |
| Key Takeaways | Summary of the most important findings across the investigation window, including limit headroom, publisher and subscriber bottlenecks, and recommended next steps. |
| Publishers | Runtime breakdown by publisher type (Apex and Flow), showing average run time, publish call duration, and which publishers contribute most to event volume. Most publisher duration comes from surrounding Apex execution, not the event bus itself. |
| Subscribers | Delivery performance by subscriber, including average delivery time and events per execution. Low events-per-execution ratios indicate a subscriber isn’t taking advantage of batching. |
| Limits | Hourly publish limit and rolling 24-hour delivery limit usage, expressed as a percentage of the org's allocation. Publish and delivery are separate allocations. Adding a subscriber to a topic increases delivery consumption without affecting publish usage. |
| Breakdown | Volume by user, integration, and topic. Identifies which users or integrations drive most publish activity and which topics consume the most delivery. Events published with no active subscribers are flagged as unnecessary limit consumption. |
| Runtime | Average publish and delivery run times over the investigation window, displayed as time-series charts. Delivery times consistently above 5 seconds per batch indicate subscriber logic that should be moved to asynchronous processing. |