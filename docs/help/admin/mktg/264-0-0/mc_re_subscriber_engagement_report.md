---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b444178acf910fc6773f2c0bb8b192fc7011879b999f884cd4e07cf11cb2cd2
title: Subscriber Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_subscriber_engagement_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_subscriber_engagement_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8e7ee648d0e3622d2b15a5ab88f4e1f180c25bcc2f9b71f3798f2bc5a7e1c02
description: Use this report to identify your most engaged subscribers. You could target these subscribers for special offers. This report includes the number of emails that you have sent each subscriber over a specified period, and the number of emails the subscriber has opened or clicked.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Subscriber Engagement

Use this report to identify your most engaged subscribers. You could target these subscribers for special offers. This report includes the number of emails that you have sent each subscriber over a specified period, and the number of emails the subscriber has opened or clicked.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note You can specify the percentage of subscribers to include in this report based on the highest click-to-sent ratio. You can also limit the report to include only subscribers to whom you have sent a minimum number of emails.

 
| Field Name | Description |
| --- | --- |
| Email Address | Subscriber's email address |
| Delivered | Number of emails sent to the subscriber over the time period of the report |
| Clicked On | Number of the Delivered emails in which the subscriber clicked a link, regardless of whether the click occurred over the time period of the report |
| Clicked to Delivered Ratio | Percentage of Delivered emails Clicked On |
| Opened | Number of Delivered emails the subscriber opened, regardless of whether the open occurred over the time period of the report |
| Opened to Delivered Ratio | Percentage of Delivered emails that were Opened |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")