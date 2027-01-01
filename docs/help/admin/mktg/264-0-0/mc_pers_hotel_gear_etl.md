---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa2faab3f334b6d080eac8ead7ddc655567436df09dfda56fc359f81f614f86f
title: Booking ETL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_hotel_gear_etl.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_etl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a859f8f0610869b62ac00fa15d08491a4b48c8c0bf127af5f3055c642d7f8f
description: You can send data from your hotel booking system to Personalization using the Booking ETL data feed.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Booking ETL

You can send data from your hotel booking system to Personalization using the Booking ETL data feed.

- **[Booking ETL File Requirements](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_etl_requirements.htm&release=264.0.0&type=5)**  
    Learn about requirements for using the Booking ETL data feed.
- **[Booking ETL File Schema](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_etl_schema.htm&release=264.0.0&type=5)**  
    If you send data from your hotel booking system to Personalization, configure your file according to the Booking ETL file schema.
- **[Guidelines for Sending Multiple Identities in a Booking ETL File](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_etl_multiple_identities.htm&release=264.0.0&type=5)**  
    If you use the multiple identities system, you must include at least one identity attribute in the Booking ETL file. You can send multiple identity attributes for a single bookingID by adding multiple identity attribute columns in the file.
- **[Use the Salesforce Interactions SDK to Track Booking Transactions](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_web_sdk.htm&release=264.0.0&type=5)**  
    Use the Marketing Cloud Personalization module of the Salesforce Interactions SDK and configure your sitemap to track a booking transaction by mapping the order object.
- **[Update a Booking](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_booking_update.htm&release=264.0.0&type=5)**  
    You can use the Booking ETL data feed to update booking information in Personalization, such as updating a check-in time that wasn’t in the initial booking.