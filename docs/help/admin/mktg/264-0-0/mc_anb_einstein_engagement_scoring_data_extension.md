---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb4aebee499c5b177dc9124d5297fffdc7947a4bb8d13448d6c87ec414adff2c
title: Einstein Engagement Scoring for Email Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_engagement_scoring_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c5d2301a4461be5b826f08e345d09e7f51095b82f11a41b47007528c799c8f2
description: The Einstein_MC_Predictive_Scores data extension stores Einstein Engagement Scoring for email metrics. Scoring metrics are updated weekly.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Engagement Scoring for Email Data Extension

The Einstein\_MC\_Predictive\_Scores data extension stores Einstein Engagement Scoring for email metrics. Scoring metrics are updated weekly.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_warning.png)

Warning Don’t delete or modify the data extensions named Einstein\_MC\_Predictive\_Scores and Einstein\_MC\_MobilePush\_Scores.

Einstein\_MC\_Predictive\_Scores Fields include:

- Email\_Address (text, 256 characters)
- EmailClickLikelihood (text, 256 characters)
- EmailClickScore (decimal)
- EmailOpenLikelihood (text, 256 characters)
- EmailOpenScore (decimal)
- EmailSubscribeLikelihood (text, 256 characters)
- EmailSubscribeScore (decimal)
- EmailEngagementPersona (text, 256 characters)
- ConversionLikelihood (text, 256 characters)
- ConversionScore (decimal)
- UpdatedDate (date)
- CreatedDate (date)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note The EmailOpenScore and EmailClickScore can exceed the value 1.0.

To export the data, find the Einstein\_MC\_Predictive\_Scores data extension in Email Studio or Contact Builder and click **Export**.

#### See Also

- [Contact Builder in Marketing Cloud](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_contact_builder.htm&language=en_US)