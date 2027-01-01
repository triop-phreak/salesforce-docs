---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2171c04df3d510213665d8f4d456e8822acbb6c6bf20550e2d5f4948b5f722a3
title: Recent Email Sending Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_recent_email_sending_summary_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_recent_email_sending_summary_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ede3fc2e3e41c01d3652af95145d87fa30f29c638f8f99781f6c63b9da599ac9
description: The Recent Email Sending Summary provides a summary of your account activity over a specific date range . You can use this report to confirm that your email jobs were completed successfully.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Recent Email Sending Summary

The Recent Email Sending Summary provides a summary of your account activity over a specific date range . You can use this report to confirm that your email jobs were completed successfully.

 
| Field Name | Description |
| --- | --- |
| Job ID | Email send ID |
| Name | Name of email content in this email send |
| Subject | Subject line of this email send |
| Send Start Time | Date and time the email send started |
| Send Complete Time | Date and time the email send was completed |
| Emails Sent | Number of emails included in the email send |
| Emails Delivered | Number of emails not returned as undeliverable; calculated by subtracting the Undeliverable value from the Emails Sent value. |
| Undeliverable | Number of bounced emails |
| Survey Responses | Number of survey responses |
| Total Click Throughs | Number of resulting clicks; includes multiple clicks by the same subscriber |
| Unique Click Throughs | Number of emails clicked in this email send; includes a click by each subscriber only once |
| Unique Emails Opened | Number of emails opened in this email send; includes each email only once per subscriber |
| Unsubscribes | Number of unsubscribes from this email send |
| FTAF Forwarders | Number of subscribers who forwarded the email at least once |
| FTAF Recipients | Number of recipients who received the forwarded email |
| FTAF Subscribers | Number of recipients who subscribed to a list in response to receiving a forwarded email |
| Open Rate | Percentage of Emails Delivered that were Emails Opened |
| Deliverability Rate | Percentage of Emails Delivered |
| Bounce Rate | Percentage of Emails Delivered that were Emails Bounced |
| Unsubscribe Rate | Percentage of Emails Delivered that were Unsubscribes |
| Unique Click Through Rate | Percentage of Emails Delivered that resulted in Unique Click Throughs |
| Unique Complaints | Number of complaints the email send received; includes one complaint per subscriber. |
| Cumulative Complaints | Number of spam complaints this email send received; if one subscriber sent more than one complaint, that number is included here. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note

This report shows activity metrics for emails sent during a specific date range, regardless of when the activity occurred. For example, if you run a report for emails sent between June 1-7, it includes all unsubscribes from emails sent during that period, even if recipients unsubscribed weeks later. As a result, you may see different values on the report compared to system data views like Unsubscribe, which filters by the date that the activity occurred rather than the email send date.

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")