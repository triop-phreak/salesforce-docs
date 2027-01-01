---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30cbbb58be81d2de1c312ac15306ae9d6ad284e9cb2fb186cd39ef834b50a795
title: Data Filter Scenario in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_data_filter_scenario.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filter_scenario.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daa1521a9d6104814ce0bfe994448027dafd5cfceca6b374c4c193e3d5539cad
description: You can use the data filter feature in Email Studio to segment a subscriber list with the filter activity.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Filter Scenario in Marketing Cloud Engagement

You can use the data filter feature in Email Studio to segment a subscriber list with the filter activity.

A marketer at Northern Trail Outfitters wants to send a message about traveling in the Midwest to newsletter subscribers. The marketer only wants to send it to subscribers who own a car or motorcycle and who live in Indiana or Ohio. The marketer creates a filter definition that uses the subscriber attributes to select only subscribers who own at least one car or at least one motorcycle. The attributes are further refined to subscribers who live in Indiana or Ohio.

The marketer clicks the names of the inner groupings to give them more descriptive names.

![Building car filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/carmotor.png)

The marketer creates a filter activity to associate the filter definition with the Newsletter list. The filter activity also specifies the name of the group to contain the segment of subscribers that satisfy the filter definition.

![Filter Activity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/filter_activity.jpg)

The marketer applies the filter, creates the group, and starts the filter activity.

![Apply filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/apply_filter.png)

When the marketer looks at the groups in the account, the Midwest Vehicle Owners from Newsletter List group appears in the list. The marketer didn’t manually create this group; the application created it when the marketer saved the filter activity.

![Car motor group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/carmotorgroup.png)

This group now behaves like any other group in the account. It can be sent to or refreshed at any time.