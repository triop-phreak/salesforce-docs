---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62583d5f2378c9dab590dd4d844b35a026b8a38805a1166790194349afd64ae3
title: Response Trend Analysis for an Email Send
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_response_trend_analysis_for_an_email_send_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_response_trend_analysis_for_an_email_send_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 939b365b3e515a060069360eca901179e65ba557206d2d086c2ed4241103c4be
description: Use this report to analyze when subscribers respond to your email relative to when you send it. For example, if you want to send an announcement of an event at a specific time, you can run this report against other sends to determine how far in advance you must send the message to ensure that most your subscribers open it.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Response Trend Analysis for an Email Send

Use this report to analyze when subscribers respond to your email relative to when you send it. For example, if you want to send an announcement of an event at a specific time, you can run this report against other sends to determine how far in advance you must send the message to ensure that most your subscribers open it.

 
| Field Name | Description |
| --- | --- |
| Interval Start Time | Interval, selected by you, into which the responses are divided on the report |
| Sent | Number of emails sent during this interval; the gray column is a cumulative total of emails sent for all intervals to that point |
| Bounced | Number of emails bounced during this interval; the gray column is the cumulative total of bounces for all intervals to that point |
| Unique Opened | Number of subscribers who opened the email during this interval; the gray column contains the cumulative total of opens for all intervals to that point. These values count only the first time a subscriber opens an email. |
| Opened | Number of emails opened during this interval; the gray column contains the cumulative total opens for all intervals to that point. These values count all opens of the email. |
| Unique Clicked | Number of emails clicked during this interval; the gray column contains the cumulative total of clicks for all intervals to that point. These values count only one click per email. |
| Clicked | Number of email clicks during this interval; the gray column contains the cumulative total of clicks for all intervals to that point. These values count all clicks in the email. |
| Unsubscribes | Number of unsubscribes from the email during this interval; the gray column contains the cumulative total of unsubscribes for all intervals to that point. |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")