---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db701dfc5cbeaf3765dec97420946fff54ac4fa2ed2094886c52f0fa04c5e5f2
title: Filter Activity in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_data_filter_activity.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_data_filter_activity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4d01033512a99fbb75fe9f93a2e04c16516d23e23ebba2cc94dbf1daf121ab7
description: If you use interactions in Email Studio, you can use data filters to segment subscriber lists or data extensions. Select the data filter when you create a filter activity.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Filter Activity in Marketing Cloud Engagement

If you use interactions in Email Studio, you can use data filters to segment subscriber lists or data extensions. Select the data filter when you create a filter activity.

Create filter activities on the Activities tab in Automation Studio. If you filter a subscriber list, select the list to segment with the filter. Provide a name for the group to contain the resulting segment. If you filter a data extension, select the data filter and provide a name for the data extension to contain the resulting segment. The filtered data extension is created in the same location as the source data extension.

After you create a filter activity, start it. When you start the data filter activity or refresh the group, the system applies the logic you created in the data filter.

The subscriber list and filter definition must exist before you can select them on the filter activity. Enter the name of the resultant group or data extension that the system creates when you save the filter activity.

Filter activities provide more robust API support than subscriber groups.