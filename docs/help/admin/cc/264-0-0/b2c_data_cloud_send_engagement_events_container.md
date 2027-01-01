---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd4a8e02daf611bd410edf6a8b8acb968e58ccbf5875ba4cb0d609bcde31be5a
title: Ingesting B2C Commerce Engagement Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_send_engagement_events_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_send_engagement_events_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84441e7fede01f292ac1180b80100a12d210c3f26d5e339248dec9eb9bdf74ec
description: As shoppers interact with B2C Commerce storefronts, they generate engagement events, such as adding an item to a cart or starting checkout. Ingest this real-time data into Data 360 for harmonization, insights, and personalization.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Ingesting B2C Commerce Engagement Events

As shoppers interact with B2C Commerce storefronts, they generate engagement events, such as adding an item to a cart or starting checkout. Ingest this real-time data into Data 360 for harmonization, insights, and personalization.

- **[Install the Data Kit](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_install_the_data_kit.htm&release=264.0.0&type=5)**  
    The data kit makes it easy to define a data stream in Data 360 from B2C Commerce. It also makes it easy to configure a connector with the correct schema and mappings.
- **[Configure the Data Stream and Connector for Engagement Events](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_configure_data_stream_and_connector.htm&release=264.0.0&type=5)**  
    A data stream and its Website connector bring B2C Commerce engagement events into Data Cloud. Using the commerce-b2c-datakit, create the data stream, add a Website connector, and deploy it so a site can send events.
- **[Configure the Engagement Events Feature](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_configure_engagagement_events_feature.htm&release=264.0.0&type=5)**  
    Enabling the engagement events feature tells a B2C Commerce site to send shopper interactions to Data Cloud. In Business Manager Site Preferences, supply your Data 360 tenant ID and AppSourceId, then select which event groups the storefront sends.
- **[Engagement Events Integration Reference](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_reference_overview.htm&release=264.0.0&type=5)**  
    Engagement events capture customer interactions from B2C Commerce storefronts in near real-time and map that data into Data 360 Data Model Objects (DMOs).