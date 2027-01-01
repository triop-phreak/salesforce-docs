---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6782f4f27b2229f3f9c98e16d79a13c1dbc78f804dc60f24fcc22f5249299a58
title: Measures for Events That Don’t Occur in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_measures_for_events_that_do_not_occur.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_measures_for_events_that_do_not_occur.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89dc9fc59bfd2332fd25047bd926952460bb196731399c7b1bcc0c38153ad7d5
description: In Email Studio, measures calculate a total value for subscribers, where the value is greater than zero. If the value is zero, meaning there are no statistics, the value is not calculated for a subscriber. In other words, each open for a subscriber is counted. If a subscriber does not perform any Opens, they can’t be counted.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Measures for Events That Don’t Occur in Marketing Cloud Engagement

In Email Studio, measures calculate a total value for subscribers, where the value is greater than zero. If the value is zero, meaning there are no statistics, the value is not calculated for a subscriber. In other words, each open for a subscriber is counted. If a subscriber does not perform any Opens, they can’t be counted.

Instead, use the Not Opened (or Not Clicked) event to segment on unengaged subscriber. These events count the opposite of opens and clicks. In the example of Job 1234 above, the Not Open event would have one record returned in the measure result set. When using Not Opened or Not Clicked, make sure to specify in your data filter where 0 means "give me subscribers where the Not Opened count is greater than 0."

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_example.png)

Example Suppose that you send an email to five people using Job 1234. Of those five people, four people open your email at least once, and two people click through your email.

Tracking for Job 1234

 
| Subscriber | Opens in Tracking |
| --- | --- |
| A | 2 |
| B | 1 |
| C | 0 |
| D | 3 |
| E | 1 |

If you create a measure to count total opens for Job 1234, the measure query behind the scenes returns data for four people, not five.

 
| Subscriber | Opens in Tracking |
| --- | --- |
| A | 2 |
| B | 1 |
| D | 3 |
| E | 1 |