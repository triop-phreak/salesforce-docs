---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef3982f814564ad8c3ca95ce8b2dc3e25397f2987f21d6b991bdc5cb7bc51c72
title: Campaign Email Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_campaign_email_tracking_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_campaign_email_tracking_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b068fe6559fb8af2eb6d50bc2040a6c968031f6ea2dfa7a5ad8bff957af1f157
description: The Campaign Email Tracking report shows send tracking data for a specific campaign.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Campaign Email Tracking

The Campaign Email Tracking report shows send tracking data for a specific campaign.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Triggered Sends tracking information is not included in this report.

 
| Field Name | Description |
| --- | --- |
| Email Name | Name of the email sent to this list |
| Send Date | Date of the email send |
| Send | Total number of emails sent |
| % of Send | Percentage of total emails sent |
| Opens | Number of emails opened |
| Open Rate | Percentage of emails opened |
| Clicks | Total number of email clicks |
| Click Rate | Percentage of clicks received over the number of subscribers sent to. This number is calculated by dividing The Unique Clicks by the Implicit Deliveries. |
| Bounces | Total number of emails bounced |
| Bounce Rate | Percentage of emails sent that bounced |
| Unsubscribes | Number of emails included in the send that resulted in unsubscribes |
| Unsubscribe Rate | Percentage of subscribers who unsubscribed as compared to people who did not. This number is calculated by dividing Unique Unsubscribes by Implicit Deliveries. |
| Shares | Total number of shares the send received |
| Delivered | Number of successfully delivered emails included in this list |
| Delivery Rate | Percentage of messages delivered |
| Conversions | Number of conversions received during the interval you defined |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")