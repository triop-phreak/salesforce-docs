---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ef4d3cad325106a68db7dc9f30327e30d0b2d20828a294cbafc10b275198171
title: Region Performance for Triggered Sends Over Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_region_performance_for_triggered_sends_over_time_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_region_performance_for_triggered_sends_over_time_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f620fc076b2ecbdcf61306903c70d6639f4258bed1ad818ce79e8d41211c2ff0
description: This report shows how a single section of content performs over time across multiple jobs in Triggered Emails.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Region Performance for Triggered Sends Over Time

This report shows how a single section of content performs over time across multiple jobs in Triggered Emails.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note You must be an administrator to run this report.

 
| Field Name | Description |
| --- | --- |
| Performance by Link in Region | Region the report is tracking |
| Link Alias or URL | Link in the region that is being tracked. You specify the Link Alias when you create the link in the email. The URL appears if you don't specify a link alias. |
| Triggered Send | Name of the send that was triggered |
| Impressions Sent | Number of links that were sent in an email send using dynamic content |
| Unique Clicks | Number of recipients who clicked the link |
| Total Clicks | Total number of clicks on the link. Multiple clicks from the same subscriber are counted. |
| Click Percentage | Percentage of Unique Clicks divided by Impression Sent |

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

Twelve subscribers subscribed to Northern Trails' email list in May. Northern Trails wants to track how a link in the welcome email that was sent automatically performed for all 12 subscribers. They ran a Region Performance for Triggered Sends Over Time report and saw how the link performed in each individual email and its overall performance.

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")