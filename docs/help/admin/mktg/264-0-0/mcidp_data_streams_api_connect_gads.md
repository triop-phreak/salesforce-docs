---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3c570c4bb687a6757da836a799c21ff62a885cdf0790b6aab822ca0898c08f0
title: Google Ads API Connector in Marketing Cloud Intelligence Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_gads.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_gads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33957d93d932a08a7f1a0b2d28012f7311c5b48fa2949a0548de71d52207297d
description: Use the Google Ads API connector to retrieve a predefined set of dimensions and measurements from the Google Ads API. Google Ads is a display and search channel connector. The data stream type is Ads, and the data lagging is one day.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Ads API Connector in Marketing Cloud Intelligence Data Pipelines

Use the Google Ads API connector to retrieve a predefined set of dimensions and measurements from the Google Ads API. Google Ads is a display and search channel connector. The data stream type is Ads, and the data lagging is one day.

Additional information on the Google ads API connector:

- When **Get Keywords** is selected, conversions in Marketing Cloud Intelligence Data Pipelines can show a higher value than the Google Ads platform. Marketing Cloud Intelligence Data Pipelines pulls the Display Network and Search Network keywords, whereas the reports in Google Ads include only the Search Network keyword as part of the keyword breakdown.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)
    
    Note Display Network keywords receive a Google Display Network site name.
- The connector retrieves paused and inactive fields. It doesn’t retrieve deleted fields.

- **[Create a Google Ads Data Stream in Marketing Cloud Intelligence Data Pipelines](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_gads_create.htm&release=264.0.0&type=5)**  
    To manage ads on Google Ads, create a Google ads data stream.