---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 138740cd04c51a0625e90e7ae12e48c296833f7c726d3b50c33d6596b60c23d9
title: Push Account Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_push_account_summary_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_push_account_summary_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c53de8df963ae0168a1c3135d79b4df9b4c0d6a6ec3b92d6378e617b5ef3b7d
description: Learn about the information presented in the MobilePush Account Summary report in the Reports tool.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Push Account Summary

Learn about the information presented in the MobilePush Account Summary report in the Reports tool.

  
| Field Name | Variable | Definition |
| --- | --- | --- |
| Contacts | Opt-Out | Number of contacts that have opted out during this time period |
|   | Opt-In | Number of contacts that have opted in during this time period |
| Message Count by Send Type | Outbound Total | Number of messages sent during this time period (same as Sent under Outbound Message Tracking) |
|   | Scheduled | Number of scheduled messages sent |
|   | Automation | Number of automated messages sent |
|   | API Trigger | Total number of API triggered messages |
| Outbound Message Tracking | Sent | Number of messages sent during this time period (same as Outbound Total under Message Count by Send Type) |
|   | Opened | Percentage of messages opened |
|   | Undeliverable | Percentage of messages that were undeliverable |
| Message Count by Campaign |   | Number of messages sent in each campaign, listed by Campaign Name |
| Campaign Name |   | Name of a campaign that sent messages during this time period |
| Message Count by App |   | Number of messages sent per app, listed by App Name |
| App Name |   | Name of the app that sent messages during this time |
| Average Time in App | Average Time In App with Push-Enabled | Average amount of time spent in the app per user who has opted in to push notifications |
|   | Average Time in App without Push-Enabled | Average amount of time spent in the app per user who has not opted in to push notifications |

#### See Also

- [Mobile Studio Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_re_mobile_studio_reports.htm&release=264.0.0&type=5 "View a list and description of Mobile Studio reports available in the Reports tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")