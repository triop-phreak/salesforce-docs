---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d6caf1025b8f79913540ea8ed69462f458221fba654210afc173f641a380257
title: Salesforce Data Entry Dashboard View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_data_entry_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_data_entry_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92ed4f0d002d8cf395cb316536a58ef8eb260893b20e646d32926843ceeb1860
description: The Salesforce Data Entry view helps you stay within data entry limits and avoid contact injection disruptions in Journey Builder. Salesforce Data Events count toward your total Salesforce data entry limits.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Salesforce Data Entry Dashboard View

The Salesforce Data Entry view helps you stay within data entry limits and avoid contact injection disruptions in Journey Builder. Salesforce Data Events count toward your total Salesforce data entry limits.

In the Journeys Dashboard, the Salesforce Data Entry view lists the journeys in your business unit that use Salesforce Data Entry events as the entry source. Journeys that use Salesforce data are marked with the Salesforce logo. The view also lists all standard and custom objects used within your business unit. Click an object name to see which journeys use the object as an entry source.

A warning appears if your total enterprise count has 50 or more events in a single object, even if a single business unit count is less than 50. To ensure that contacts are successfully injected into journeys and minimize impact to other business units, [resolve excess Salesforce Data Events](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_data_entry_filters.htm&language=en_US).