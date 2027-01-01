---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7843324edf72bcf00508957f2b62cf64dde129f0c05b1c0d3ce51c862a5d9923
title: Salesforce Personalization and Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_data_cloud_and_einstein_personalization_learn_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_data_cloud_and_einstein_personalization_learn_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9444ffe14862daf202b2b5f1732f30ef83ca72a860655c3cdfbd21c0cb38dc10
description: To generate and present unique, personalized content experiences, Salesforce Personalization in Marketing Cloud Next uses profile and item data graphs, calculated insights, segments, and real-time behavioral data from Data 360.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Salesforce Personalization and Data 360

To generate and present unique, personalized content experiences, Salesforce Personalization in Marketing Cloud Next uses profile and item data graphs, calculated insights, segments, and real-time behavioral data from Data 360.

![Image showing the Data 360 real-time high level data flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_basics_data_cloud_rt_personalization.png)

- User interaction data is ingested from the Data 360 Web SDK. Data is simultaneously ingested into the real-time layer for immediate processing and the standard data layer for regular processing along with other ingested data.
- Data 360 identity resolution performs real-time matching to identify a user profile. If the user is unknown, a profile is created.
- The known or anonymous profile in the real-time data graph is updated with ingested engagement and profile event data.
- Real-time insights and segments are calculated. The real-time profile data graph is updated with metrics and segmentation results.
- When a personalization decision is required, Personalization calls the Data 360 profile API to obtain the updated individual profile from the real-time profile data graph.

#### See Also

- [How Salesforce Personalization Works](https://help.salesforce.com/s/articleView?id=mktg.persnl_basics_how_it_works.htm&release=264.0.0&type=5 "Salesforce Personalization uses Data 360 to isolate, organize, and prepare data for use as personalized content. Data 360 data spaces provide logical partitions to organize the data for profile unification, calculated insights, and marketing.")
- [_Salesforce Help_: About Salesforce Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US)
- [_Salesforce Help_: Data Graphs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_graphs.htm&language=en_US)
- [_Salesforce Help_: Create and Activate Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&language=en_US)
- [_Salesforce Help_: Enhance Data with Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_insights.htm&language=en_US)