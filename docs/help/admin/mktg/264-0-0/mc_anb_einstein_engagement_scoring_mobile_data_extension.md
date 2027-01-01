---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49385ec4d7f34e11fa3fe7762a9af3b217d3d533e2dfecd782f6bc4ac5383633
title: Einstein Engagement Scoring for MobilePush Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_engagement_scoring_mobile_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_mobile_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f07322b1801e4690a658c29c26d5baa67952a09a30dc053c1dc2591feb11fdff
description: The Einstein_MC_MobilePush_Scores data extension stores Einstein Engagement Scoring for MobilePush metrics. Scoring metrics are updated weekly.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Engagement Scoring for MobilePush Data Extension

The Einstein\_MC\_MobilePush\_Scores data extension stores Einstein Engagement Scoring for MobilePush metrics. Scoring metrics are updated weekly.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_warning.png)

Warning Don’t delete or modify the data extensions named Einstein\_MC\_Predictive\_Scores and Einstein\_MC\_MobilePush\_Scores.

Einstein\_MC\_MobilePush\_Scores Fields include:

- SubscriberKey (255 character max string)
- AppID (255 character max string)
- DirectOpenScore (0-1)
- DirectOpenLevel (Most Likely, More Likely, Less Likely, Least Likely)
- InferredOpenScore (0-1)
- InferredOpenLevel (Most Likely, More Likely, Less Likely, Least Likely)
- PredictedSessionsScore (Integer)
- PredictedSessionsLevel (Most Engaged, More Engaged, Less Engaged, Least Engaged)
- PredictedTimeInApp (Time in Seconds)
- PredictedTimeInAppLevel (Most Engaged, More Engaged, Less Engaged, Least Engaged)
- EngagementScore (0-1)
- EngagementPersona (Most Engaged, More Engaged, Less Engaged, Least Engaged)
- UpdatedDate (date)
- CreatedDate (date)

To export the data, find the Einstein\_MC\_Predictive\_Scores data extension in Email Studio or Contact Builder and click **Export**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note The SubscriberKey field must be all lowercase.

#### See Also

- [Contact Builder in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_contact_builder.htm&language=en_US)