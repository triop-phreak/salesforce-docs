---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f6abf28dfb92d6af092ac078562205fca0c349c694d6cda80e3f0f0cc9837a8
title: MDP Facebook Ads API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_fb.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fb.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b591d4ff88f47459c8de67319e5af1cd3b538953559085e3d02dc2dfc9ead49
description: Facebook Ads is a platform on which users can purchase and manage advertising space on Facebook.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Facebook Ads API Connector

Facebook Ads is a platform on which users can purchase and manage advertising space on Facebook.

Facebook Ads is a Display channel connector. The data stream type is Ads and Conversion Tag, and data lagging is 1 day.

Additional information about the Facebook Ads connector:

- MDP retrieves the reach measurements, Reach and Social Reach, from Facebook as part of the Facebook Ads API. It’s best practice to use Facebook Ads Custom to retrieve unique measurements because the values in MDP might not match the aggregation seen in the Facebook Ads manager platform.
- MDP maps the Facebook Ads Measurements 3-Second Video Views to the Measurement Video Views. Video Views is the sum of 3-Second Video Views \[1 Day After Viewing\] and 3-Second Video Views \[7 Days After Clicking\].
- Data is retrieved in the time zone set in Facebook.

- **[MDP Create a Facebook Ads Data Stream](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fb_create.htm&release=264.0.0&type=5)**  
    To create and manage ads on Facebook programmatically, create a Facebook Ads data stream.
- **[Define Reach Data in Facebook Ads Custom API Connector](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fbcustom_reach_data.htm&release=264.0.0&type=5)**  
    Define how to calculate reach data in the Facebook Ads custom API. Facebook uses user-level data to calculate reach. When a date or field is adjusted in Facebook, the granularity changes, and Facebook recalculates the reach value based on the new parameters. Processing historical reach data streams requires unique date ranges for each process. Set a unique reach value for each day based on the granularity. Every date must be processed separately to return the aggregated value for that date.
- **[Mapping Reach Data for Facebook Ads Custom API in Marketing Cloud Intelligence Data Pipelines](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fbcustom_mapping_reach_data.htm&release=264.0.0&type=5)**  
    To report reach data correctly, you must map the data correctly. Consider these best practices for optimal results.
- **[Set Up Age and Gender Breakdowns for Reach in Facebook Ads Custom Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fbcustom_mapping_reach_age_gender.htm&release=264.0.0&type=5)**  
    To retrieve Age and Gender breakdowns properly for reach data streams you must add a formula in the mapping.
- **[Troubleshooting Reach Data for Facebook Ads Custom](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_fbcustom_mapping_reach_troubleshooting.htm&release=264.0.0&type=5)**  
    After you set up reach, ensure that all parameters in the Facebook platform match the parameters and granularities set in Marketing Cloud Intelligence Data Pipelines.