---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f25fb1ca3010719958638f8343202a86e29d1a81507525f02e31a0652d64b34
title: Email Performance for All Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_email_performance_for_all_domains_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_performance_for_all_domains_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e18241b77b231ceb2f7fe2316c98f1690d2ed7d32a0d83ca107faf23ec331b71
description: This report shows performance data for each email domain included in sends during a specific period. You can use this analysis identify domains that are bouncing your email so you can begin to resolve the delivery issue.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Email Performance for All Domains

This report shows performance data for each email domain included in sends during a specific period. You can use this analysis identify domains that are bouncing your email so you can begin to resolve the delivery issue.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note This report only works for standard Email Studio emails. It doesn’t work for triggered emails or journey emails.

 
| Field Name | Description |
| --- | --- |
| Domain Name | Name of the domain used in the email send |
| Email Sent | Total number of emails sent to the domain |
| % of Total Sent | Percentage of total emails sent to the domain |
| Delivered | Number of delivered emails sent to the domain |
| Bounce | Number of bounced emails sent to the domain; includes all bounces for all subscribers. |
| Bounce % | Bounce rate for emails sent to the domain |
| Opened | Number of opened emails sent to the domain; contains all opens for all subscribers |
| Open % | Open rate for emails sent to the domain |
| Clicked | Number of emails sent to the domain that received clicks; includes all clicks for all subscribers |
| Click % | Click-through rate for emails sent to the domain |
| Unsubscribed | Number of emails sent to the domain that resulted in the recipient unsubscribing; contains all unsubscribes for all subscribers |
| Unsubscribe Rate | Unsubscribe rate for emails sent to the domain |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")