---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3ac27e7d8e7c6f43b7517be9d5b6aba9ae2fe556f5c12815a32d080fbe1e7b2
title: Update Experiment and Attribution Analytics on Demand
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_persnl_exp_attrib_on_demand_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_persnl_exp_attrib_on_demand_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53f5106635004ffe115f7df56326188aee256a0f2c1e34dd47be10bd6667f6a8
description: See the latest experiment or attribution results without waiting for the next scheduled analytics update. Personalization users can now launch analytics updates from an experiment or attribution record, up to one time per hour. Previously, these analytics were updated only on a 24-hour schedule.
products:
  - Cross Cloud
release: "264"
---
# Update Experiment and Attribution Analytics on Demand

See the latest experiment or attribution results without waiting for the next scheduled analytics update. Personalization users can now launch analytics updates from an experiment or attribution record, up to one time per hour. Previously, these analytics were updated only on a 24-hour schedule.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions with the Salesforce Personalization add-on.

**How:** From an experiment or attribution configuration record, click **Update Analytics Now**. Manual updates run separately from scheduled analytics processing and don’t interrupt or change scheduled updates. For reliable results, wait at least 24 hours after you start an experiment or create an attribution configuration before you run a manual update.

#### See Also

- [_Salesforce Help:_ View Experiment Analytics](https://help.salesforce.com/s/articleView?id=mktg.persnl_exp_analytics_view.htm&language=en_US)
- [_Salesforce Help:_ View Attribution Intelligence for Active Attribution Configurations](https://help.salesforce.com/s/articleView?id=mktg.persnl_analytics_attrib_config_view.htm&language=en_US)