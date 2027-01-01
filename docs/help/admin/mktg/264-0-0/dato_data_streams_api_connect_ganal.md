---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2f3604fa41e52d6c7478485aa4f9ea9370a584957811ddf94438713a21a61b7
title: Google Analytics API Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_ganal.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_ganal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b65d6ce99538cc23d65dce45eff5b1e5bcf35c912569db08ee006afaa319c681
description: Google Analytics is a web analytics service offered by Google that tracks and reports website traffic. Google Analytics is a web analytics channel connector, the data stream type is web analytics, and the data lag is one day.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Analytics API Connector in Marketing Cloud Intelligence

Google Analytics is a web analytics service offered by Google that tracks and reports website traffic. Google Analytics is a web analytics channel connector, the data stream type is web analytics, and the data lag is one day.

## Additional information for the Google Analytics connector

- When the number of sessions exceeds 500,000, Google Analytics bases its reports on a sample of the data. For maximum accuracy, Marketing Cloud Intelligence uses Higher Precision settings. Maximum sample size provides the most precise representation of your data set when retrieving data from Google Analytics.
- This API pulls in data at the site level by default. For more detailed data, use Extended Properties.

- **[Create a Google Analytics GA4 Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_ganal_create.htm&release=264.0.0&type=5)**  
    Create a Google Analytics GA4 data stream to track and view reports on website traffic.
- **[Create a Google Analytics UA Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_ganal_ua.htm&release=264.0.0&type=5)**  
    Create a Google Analytics data stream to track and view reports on website traffic.