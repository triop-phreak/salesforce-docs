---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2496209b1096deae4f8e02dc2f0929833b824ea5c44dfe5e713703e3097aea09
title: List Size Over Time Report for Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_list_size_over_time_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_list_size_over_time_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5113c59f0f36b01e57f9ea1bf696d3f3ca151c8a768a87b922050cdeb54f061f
description: To check how your Marketing Cloud Engagement lists grow over time, use the List Size Over Time report in Analytics Builder. Because the data shows first-time events for a status change, data could overlap. Also, more than one event or status can occur with a subscriber in the time period that you define. The report shows you the most recent status change that occurred during the specified time.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# List Size Over Time Report for Email Studio

To check how your Marketing Cloud Engagement lists grow over time, use the List Size Over Time report in Analytics Builder. Because the data shows first-time events for a status change, data could overlap. Also, more than one event or status can occur with a subscriber in the time period that you define. The report shows you the most recent status change that occurred during the specified time.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)

Tip The accuracy of this report improves over longer periods. We recommend using it to measure list growth over a period of 1 month or longer.

A full inbox could cause a subscriber to move in and out of the Bounced and Held statuses.

When you create the report, you can select all subscribers, my list, or my groups. For the Child business unit, the All Subscribers option isn’t available when creating the report. Enable All Subscribers Access to use the options for a Child business unit.

 
| Field Name | Description |
| --- | --- |
| Added | Subscribers added for the report period |
| Bounced | Subscribers who experienced a bounce for the first time during the report period |
| Undeliverable | Subscribers whose email address was marked as Undeliverable during the report period |
| Unsubscribed | Subscribers who opted out of the list during the report period |
| Active | Number of subscribers in the list that aren’t in a status of Bounced, Undeliverable, or Unsubscribed at the end of the report period |

You can’t reconcile counts by adding or subtracting Added, Bounced, Undeliverable, and Unsubscribe counts to a previous Active total to match a newer Active total.

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")