---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56ec05c4198e9a1cfb1999223de98133832c79f76473db625338fdb06ee61048
title: Impression Tracking for Triggered Sends Report in Analytics Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_impression_tracking_for_triggered_sends_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_impression_tracking_for_triggered_sends_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17d426e5d937b747dc6be9ec6d0b096263dff559665e2bddd69887c481750d39
description: Use the Impression Tracking for Triggered Sends report for Email Studio in Marketing Cloud Analytics Builder to monitor triggered sends over a specific time. You can only track emails that use dynamic content or AMPscript.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Impression Tracking for Triggered Sends Report in Analytics Builder

Use the Impression Tracking for Triggered Sends report for Email Studio in Marketing Cloud Analytics Builder to monitor triggered sends over a specific time. You can only track emails that use dynamic content or AMPscript.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Only admins can run this report.

The report relies on click and JobURL data. If the dynamic content has no URLs or clicks, the Impression Tracking Details section is empty.

Send Summary  
| Field Name | Description |
| --- | --- |
| Event | Occurrence being tracked |
| Unique | Number of unique occurrences for every event listed. For example, if the Delivered field shows 4, it means that four triggered emails were delivered during the report period. |
| Total | Total number of occurrences |
| Percentage | Percentage of the event to the total number of delivered emails for the report period |

Impression Tracking Details  
| Field Name | Description |
| --- | --- |
| Region Name | Name of the impression region tracked |
| Link Name | Name of the linked image or text |
| Impressions Sent | Number of impression regions that were sent |
| Unique Clicks | Number of unique clicks a link receives |
| Total Clicks | Total number of clicks a link receives |
| Region CTR (Click Through to Read) | Percentage of unique clicks compared to the number of impressions sent |

#### See Also

- [Email Studio Reports in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_email_studio_reports.htm&release=264.0.0&type=5 "View a list and description of available Email Studio reports available in the Reporting tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")