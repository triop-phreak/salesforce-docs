---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e42fbc85cd8700499995df0117b1dbada7e303856e22638bf1d3dc560fa12b2
title: View Frequency Split Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_view_eef_split_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_view_eef_split_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 324a3059d9b208e0a1fef6e18c1b466c276d5b32f8571d2f0dada2949e39fca1
description: Einstein Engagement Frequency’s activity-level analytics in Journey Builder show how many contacts were evaluated after reaching the activity, and which paths those contacts took in the journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# View Frequency Split Analytics

Einstein Engagement Frequency’s activity-level analytics in Journey Builder show how many contacts were evaluated after reaching the activity, and which paths those contacts took in the journey.

When one or more contacts have insufficient data for Einstein to assign a frequency score, Einstein assigns the score according to global model data. When a contact is assigned a score according to global model data, a No appears in the Personalized column. In this case, activity-level analytics sometimes don’t match analytics on the Einstein Engagement Frequency dashboard.

When the Frequency Split is used in a Single Send Journey, only two paths appear.

1. In Journey Builder, open an active journey, and click a Frequency Split activity.
    
    The analytics drawer opens.
2. To see a list of all contacts that reached the activity, when, and which contacts were assigned a personalized path, click **View Details**.
3. To access a summary view, select **Activity Summary**.

#### See Also

- [The Einstein Engagement Frequency Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_eef_dashboard.htm&language=en_US)