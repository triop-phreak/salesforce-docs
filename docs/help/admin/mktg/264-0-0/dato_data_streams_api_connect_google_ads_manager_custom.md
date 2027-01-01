---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1975957e3543c8cea0f9c85d31f53de4c21b42d30c829b3ffcd03c036ed97de
title: Google Ads Manager Custom API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_google_ads_manager_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_google_ads_manager_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59f453979bbddfa90e50d4eb37f620c8584d0fd037027d0922aefb487afc8324
description: Google Ad Manager Custom, formerly known as DoubleClick for Publishers (DFP). Use the Google Ad Manager custom API connector to create the dimension and metric combinations that work best for your use cases. With the custom connector you can analyze your custom data that isn’t available in the standard connector.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Ads Manager Custom API Connector

Google Ad Manager Custom, formerly known as DoubleClick for Publishers (DFP). Use the Google Ad Manager custom API connector to create the dimension and metric combinations that work best for your use cases. With the custom connector you can analyze your custom data that isn’t available in the standard connector.

- Channel: Display
- Data Lag: 1 day

## Extended Properties

- **Data stream type** - Choose the type of data set to map the report to.
- **Dimensions, measurements, dimensions attributes** - specify the dimensions, dimension attributes and measurements separated with a comma, according to the syntax and limitations as described in Google Ad Manager documentation: [https://developers.google.com/ad-manager/api/reporting](https://developers.google.com/ad-manager/api/reporting)
- **Filter by placement IDs** - When adding a filter statement to your request, the reports only returns data for the placements you specified in the request.
- **Filter by custom targeting key IDs** - To include the 'Custom Dimension' in the dimensions box, you must specify at least one targeting key in this box.