---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00279effd1f396ed5ec01237a305e2d7408b15bae4a983fbaf858c3fce8efab6
title: Email Performance by Attribute Report in Analytics Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_email_performance_by_attribute_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_performance_by_attribute_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5cd009a90cb538173512107afef107eaf3898c5c24c43de5371a990d9721d2e
description: Run this report to view data for a specific subscriber included in a specific send. This report runs against Legacy List-Based Attributes only and doesn’t account for the Sendable DEs field. To display the relevant data, give the Sendable DEs field the same name and ensure that the data is within the Legacy List-Based Attributes.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Email Performance by Attribute Report in Analytics Builder

Run this report to view data for a specific subscriber included in a specific send. This report runs against Legacy List-Based Attributes only and doesn’t account for the Sendable DEs field. To display the relevant data, give the Sendable DEs field the same name and ensure that the data is within the Legacy List-Based Attributes.

 
| Field Name | Description |
| --- | --- |
| Email Name | Name of content in the email send |
| Email Send Date | Date of send |
| Attribute Selected | Attribute data is based on |
| Attribute Value | Specific value of the attribute |
| Send Count | Total number of emails sent |
| % if Send | Percentage of total emails sent |
| Opens | Number of emails opened |
| Open Rate | Percentage of emails opened |
| Clicks | Total number of email clicks |
| Click Rate | Percentage of clicks received over the number of subscribers sent to. This number is calculated by dividing The Unique Clicks by the Implicit Deliveries. |
| Bounce | Total number of emails bounced |
| Bounce Rate | Percentage of emails sent that bounced |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")