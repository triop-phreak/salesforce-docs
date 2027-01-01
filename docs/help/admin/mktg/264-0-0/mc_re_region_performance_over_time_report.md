---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d2d11c6c4c9ab9986a2dd11322ee3498b8ed2c8df5291c2e498f35691b02937
title: Region Performance Over Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_region_performance_over_time_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_region_performance_over_time_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97d42fd1d0c1fa8a6e355b8c108b7a574d6b6538895e65e3517351c86acf695c
description: The Region Performance Over Time report shows how a single section of content performs over a period across multiple sends. You can use this report to see how a specific link is performing over a certain period. Only emails that contain dynamic content or AMPscript can be tracked in this report.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Region Performance Over Time

The Region Performance Over Time report shows how a single section of content performs over a period across multiple sends. You can use this report to see how a specific link is performing over a certain period. Only emails that contain dynamic content or AMPscript can be tracked in this report.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note You must be an administrator to run this report.

 
| Field Name | Description |
| --- | --- |
| Performance by Link in Region | Region tracked in this report |
| Link Alias or URL | The link in the region that is being tracked. You specify the Link Alias when you create the link in the email. The URL only appears if you do not specify a link alias. |
| Job ID | ID of the email send |
| Send Date | Date and time of email send |
| Impressions Sent | Number of links that were sent in an email send using dynamic content |
| Unique Clicks | Number of recipients who clicked the link |
| Total Clicks | Total number of clicks on the link; multiple clicks from the same subscriber are counted. |
| Click Percentage | Percentage of Unique Clicks divided by Impression Sent |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")