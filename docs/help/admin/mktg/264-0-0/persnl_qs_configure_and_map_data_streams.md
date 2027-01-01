---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dcb894218be04c50814ce7092c2322516f67de4556d67676fb0477a5260a2bc
title: Configure and Map Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_configure_and_map_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_configure_and_map_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dbd455ca14660b00c65ab359c77e47c9279cfe227020fd54d8fe0ad292a376f
description: Installing the data kits add the objects and fields that store marketing data. However, the data kits only deploy datastreams used for analytics and attribution. To bring external data and make it available to your marketing tools and processes, you must deploy data streams and map them to the Data 360 objects.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure and Map Data Streams

Installing the data kits add the objects and fields that store marketing data. However, the data kits only deploy datastreams used for analytics and attribution. To bring external data and make it available to your marketing tools and processes, you must deploy data streams and map them to the Data 360 objects.

The data stream names and field values are predefined by the package and can’t be changed.

## Configure Web Personalization Data Streams

Now that you’ve set up your website connector, and installed and set up the SDK on your website, you need to create a data stream that pushes interaction details to Data 360.

One data stream with the category Engagement consolidates every engagement event. Each profile event is individually categorized into its own data stream with the category Profile.

1. In Data Cloud, navigate to the Data Streams tab, and then click **New**.
2. Under Connected Sources, click **Website** and then click **Next**.
3. From the Website dropdown, select the website connector you configured.
4. Select the events that you’d like to capture from your website, and then click **Next**.
5. Review and verify the events you selected and their associated fields, and then click **Next**.
6. Select the data space that you want to use with this data stream.
7. For each profile event, find the Refresh Mode dropdown and select **Partial**.
    
    During this process, you can select how often to refresh the data stream. We highly recommend selecting Partial, which inserts only updated data. The Incremental option overwrites rows, which can inadvertently delete field values in certain situations.
8. Click **Deploy**.

## Map Data Streams

The data streams you just created move external data into DLOs (Data Lake Objects). However, Salesforce Personalization uses data from DMOs (Data Model Objects). As a result, you must map fields from the DLOs to fields in your DMOs.

Beyond the engagement events that indicate someone’s interaction with your site, Data 360 can also use profile data for more in-depth targeting.

The process to map fields from your site into Data 360 varies for each organization. These reference documents outline the available DLO fields and recommend possible DMO mappings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note The Party Identification DMO is used as a primary key, which is used for identity resolution. A Party ID can be any unique identifier, such as a SubscriberKey, IP address, or other alphanumeric value.

- [Behavioral Events](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#behavioral-events-data-mapping)
- [Contact Point Address](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#contact-point-address-data-mapping)
- [Contact Point Email](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#contact-point-email-data-mapping)
- [Contact Point Phone](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#contact-point-phone-data-mapping)
- [Identity Data](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#identity-data-mapping)
- [Party Identification Mapping](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/integrate-salesforce-interactions-sdk.html#party-identification-data-mapping)