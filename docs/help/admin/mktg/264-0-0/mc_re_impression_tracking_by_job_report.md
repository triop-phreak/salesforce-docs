---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb97c1dc86a49f447dc36af2011803d6ce5ff47b0a8f625429c73eb6b4647802
title: Track Impressions by Job Report for Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_impression_tracking_by_job_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_impression_tracking_by_job_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb6c7bac9c0036416f2373d0c7fa7094c70620a44f1c862d82d2af1362580c95
description: The Impression Tracking by Job report in Analytics Builder is two reports combined into one. The Job Summary section shows overview tracking information. The Impression Tracking Details section lists the different areas of the report that contained impression tracking and contains data for each area. You can only track emails that use dynamic content or AMPscript.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Track Impressions by Job Report for Email Studio

The Impression Tracking by Job report in Analytics Builder is two reports combined into one. The Job Summary section shows overview tracking information. The Impression Tracking Details section lists the different areas of the report that contained impression tracking and contains data for each area. You can only track emails that use dynamic content or AMPscript.

To use this report, enable impression tracking by contacting Salesforce support.

Only admins can run this report.

1. Select and run the report.
2. Be aware of the information in the different sections.
    
    Job Summary  
    | Field Name | Description |
    | --- | --- |
    | Event | Occurrence tracked |
    | Unique | Number of unique occurrences per link in the impression region |
    | Total | Total number of occurrences |
    | Percentage | Percentage of Unique Clicks divided by Impression Sent for that region |
    
    Impression Tracking Details  
    | Field Name | Description |
    | --- | --- |
    | Region Name | Name of impression region you’re tracking |
    | Link Name | Name of linked image or text |
    | Impressions Sent | Number of impression regions sent |
    | Unique Clicks | Number of unique clicks a link receives |
    | Total Clicks | Total number of clicks a link receives |
    | Region CTR(Click Through to Read) | Percentage of unique clicks compared to the number of impressions sent |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")