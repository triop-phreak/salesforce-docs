---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8354d83779d14c6e582b4e1c5a48b34808cbdd955081da9e92935733c9c914f8
title: Google Ads Custom API Connector in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_gads_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_gads_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 512acd0dfbb1d7579d16dfe681135606d9af523d4f4f08081197135b99ff0fa9
description: Use the Google Ads Custom API connector to retrieve a custom set of measurements and dimensions. You can also use the Google Ads Custom connector when creating a Granular Data Center. Google Ads Custom is a display and search channel connector, and the data lagging is one day.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Google Ads Custom API Connector in Marketing Cloud Intelligence

Use the Google Ads Custom API connector to retrieve a custom set of measurements and dimensions. You can also use the Google Ads Custom connector when creating a Granular Data Center. Google Ads Custom is a display and search channel connector, and the data lagging is one day.

Additional information on the Google Ads Custom API Connector:

- The Google Ads Custom connector can also be used when creating a Granular Data Center.
- The connector requires manual setup.
- When retrieving all Search Impressions Share measurements, Marketing Cloud Intelligence treats values, such as greater than (>) and less than (<), as a single number, to support aggregation. For example, > 90% is treated as 90%, and <10% is 10%. Configure these special values differently in the mapping section.
- Deleted fields can’t be retrieved. Paused and inactive fields can be retrieved.
- The sliding window for the Google Ads Custom API connector is 7.
- To get weekly and monthly aggregation for unique measurements, such as Reach, contact your Marketing Cloud Intelligence success manager.

- **[Create a Google Ads Custom Data Stream in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_gads_custom_create.htm&release=264.0.0&type=5)**  
    To create and manage Google Ads reports, create a Google ads data stream.