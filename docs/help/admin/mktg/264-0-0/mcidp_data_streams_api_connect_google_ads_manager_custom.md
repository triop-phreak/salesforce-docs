---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2347e97b2e58dd78c4702ce9353e7f4d2ba20d9b7b3fa1c5364a5ef739cffa5e
title: Google Ads Manager Custom API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_google_ads_manager_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_google_ads_manager_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a5f00ba88f0b78af7f42ece1e80081770681af499a79fa5c5f489d6ef164f70
description: Google Ad Manager Custom, formerly known as DoubleClick for Publishers (DFP). Use the Google Ad Manager custom API connector to create the dimension and metric combinations that work best for your use cases. With the custom connector you can analyze your custom data that isn’t available in the standard connector.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Ads Manager Custom API Connector

Google Ad Manager Custom, formerly known as DoubleClick for Publishers (DFP). Use the Google Ad Manager custom API connector to create the dimension and metric combinations that work best for your use cases. With the custom connector you can analyze your custom data that isn’t available in the standard connector.

- **Channel**: Display
- **Data Lag**: 1 day

## Extended Properties

- **Data stream type** - Choose the type of data set to map the report to.
- **Dimensions, measurements, dimensions attributes** - specify the dimensions, dimension attributes and measurements separated with a comma, according to the syntax and limitations as described in Google Ad Manager documentation: [https://developers.google.com/ad-manager/api/reporting](https://developers.google.com/ad-manager/api/reporting)
- **Filter by placement IDs** - When adding a filter statement to your request, the reports only returns data for the placements you specified in the request.
- **Filter by custom targeting key IDs** - To include the 'Custom Dimension' in the dimensions box, you must specify at least one targeting key in this box.