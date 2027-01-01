---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fa90e278f583aee728636f71fb6223cd75319722c25c15bac1fc6e4c86e0fa3
title: Search Analytics Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_es_search_analytics_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_es_search_analytics_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 392517c7a3d36ed4fb1c91d45f719cf706c14b3b7a17e671afcead8573f6245e
description: Keep a few considerations in mind when using Search Analytics.
products:
  - Cross Cloud
release: "264"
---
# Search Analytics Considerations

Keep a few considerations in mind when using Search Analytics.

- To use Search Analytics, you need a Data Cloud license and Data Cloud credits.
- To access the Search Analytics Dashboard and the User Insights Dashboard, you need CRM Analytics.
- After an event happens, it takes 24 to 48 hours for data to update in Search Analytics.
- After you enable Data Cloud, it takes 2 to 4 hours for data to be ingested into Data Cloud.
- By default, Search Analytics calculated insights (CIs) are processed once every 24 hours. This means that in the Search Analytics dashboards, charts based on the CIs are updated every 24 hours. To change the CI schedule, see [Schedule a Calculated Insight in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_a_calculated_insight_in_data_cloud.htm&type=5&language=en_US).
- If you disable Search Analytics, new data isn’t sent to the Search Analytics data model objects (DMOs) and dashboards. DMOs and dashboards aren’t deleted automatically. You can delete them manually.
- Search Analytics dashboards and CIs aren’t available in Data Cloud One companion orgs. Users can create dashboards using the Search Analytics DMOs in the Data Cloud One app.