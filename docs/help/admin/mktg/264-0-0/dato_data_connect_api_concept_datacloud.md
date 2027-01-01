---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9698a16bebae99c618825415003b72243d11705a47c6507f1e2f1f1aa38e4fa2
title: Pull Data 360 Data into Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_connect_api_concept_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_connect_api_concept_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f88e8b2d07151684af790fcce8513079be40edf1eb195b123bb8742f7e376fc
description: Data 360 unifies your data from multiple sources so that you can build a comprehensive view of your customer. Pull in a small amount of data with TotalConnect or try the Granular Data Center connector for larger amounts. You can also install the Data Cloud app to get predefined insights.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Pull Data 360 Data into Marketing Cloud Intelligence

Data 360 unifies your data from multiple sources so that you can build a comprehensive view of your customer. Pull in a small amount of data with TotalConnect or try the Granular Data Center connector for larger amounts. You can also install the Data Cloud app to get predefined insights.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Not supported in Government Cloud. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5&_ga=2.7589874.1149140045.1774339876-1245613472.1770704711)

- **[Set Up Access to Pull Data 360 Data](https://help.salesforce.com/s/articleView?id=mktg.dato_data_connect_cdp_prerequisites.htm&release=264.0.0&type=5)**  
    Before you can pull in data from Data 360 into Marketing Cloud Intelligence, authenticate access between the apps.
- **[Use TotalConnect to Pull Data 360 Data into Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_connect_api_cdp_totalconnect.htm&release=264.0.0&type=5)**  
    If you have Data 360 data and you want to bring it into Marketing Cloud Intelligence, you can use the TotalConnect connector. With this connector you can fetch up to 50,000 rows per query and run up to 1,000 queries per day. After you connect your data, a data stream is created and you can then get insights on your data.
- **[Use the Granular Data Center to Pull Data 360 Data into Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_connect_api_cdp_gdc.htm&release=264.0.0&type=5)**  
    To analyze a lot of data, use the Granular Data Center connector to pull in your data. You can query up to 15 million rows at one time.