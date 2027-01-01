---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e69f78149f4a80978be926881c79e48e04ad0ce925047e8ac855daf5da09f2a8
title: Set Up Data Cloud for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_set_up_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_set_up_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdbc859e9c01fd6039c0e2ea797eb69ccb1a8cd7afcef3f865d58c57c4aaa324
description: Set up Data Cloud for your automotive business and configure settings that help users work with the Automotive data kit.
products:
  - Automotive
release: "264"
---
# Set Up Data Cloud for Automotive Cloud

Set up Data Cloud for your automotive business and configure settings that help users work with the Automotive data kit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Connect Automotive Cloud with Data Cloud to unify and harmonize the data from your vehicles, assets, and customers, in real time. The Automotive data kit gives you a head start with predefined data streams and calculated insights. You can also ingest telematics data from your vehicles into Data Cloud by using data model objects that specifically store vehicle health and driver performance data. In Data Cloud, you can segment the data and create actionable insights that inform decisions around driver safety, personalized offers and subscriptions, and predictive services.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_important.png)

Important

Industry-specific features, managed, or unmanaged packages included in the Services may only be used by customers with an active subscription to the relevant industry services offering. Customer understands that the above limitation is contractual in nature (i.e., this limitation is not enforced in the Services as a technical matter) and therefore agrees to strictly review its Users' use of such subscriptions and enforce such limitation. SFDC may review Customer's use of such subscriptions at any time through the Services.

The access to the Automotive data kit, predefined calculated insights, data streams, and Automotive-specific data model objects in Data Cloud will be controlled contractually for the following SKUs.

- Automotive Cloud - Enterprise Edition
- Automotive Cloud - Unlimited Edition
- Automotive Cloud - Performance Edition
- Automotive Cloud - Enterprise Edition (Restricted Use)
- Automotive Cloud - Unlimited Edition (Restricted Use)
- Automotive Cloud - Performance Edition (Restricted Use)
- Automotive Cloud - EE - EU OZ
- Automotive Cloud - UE - EU OZ

Understand the privacy and consent requirements before you set up Data Cloud in your org. See [Ethics, Privacy, and Consent](https://help.salesforce.com/s/articleView?id=data.c360_a_consumer_rights.htm&type=5&language=en_US).

- **[Configure Basic Settings for the Automotive Cloud Data Kit](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_setup_prereqs.htm&release=264.0.0&type=5)**  
    Before you use the Automotive Cloud data kit and the Automotive Cloud specific data model objects, complete the basic setup required to work in Data Cloud.
- **[Ingest External Automotive Data into Data Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_ingest_data.htm&release=264.0.0&type=5)**  
    To ingest vehicle and customer data into Data Cloud, connect your external data source to Data Cloud. For example, you can bring in data from your telematics providers to analyze vehicle health and monitor driver performance. You can also bring in data from dealer management systems and captive finance systems related to customer behavior, revenue and sales history, and financial information.
- **[Automotive Cloud Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.auto_connected_vehicle_dmo_parent.htm&release=264.0.0&type=5)**  
    Get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org when you enable Automotive Cloud and Data Cloud. Whereas some data model objects are available only with Automotive Cloud enabled in the org, other objects in the SSOT package can also be used to model sales, service, and finance information for an automotive business.
- **[Automotive Cloud Telematics Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.auto_connected_vehicle_telematics_dmo_parent.htm&release=264.0.0&type=5)**  
    Automotive telematics data model objects help you analyze the data related to a driver’s behavior patterns, a vehicle’s performance, and the types of events and issues encountered during trips. The Salesforce Standard Data Model SSOT package contains telematics data model objects that automotive companies can use if they have Automotive Cloud and Data Cloud enabled in their org.
- **[Automotive Data Kit](https://help.salesforce.com/s/articleView?id=ind.auto_data_kit_parent.htm&release=264.0.0&type=5)**  
    The Automotive Cloud data kit gives you a head start with easy-to-use predefined calculated insights and data streams. Use the data streams in the data kit to bring in data from the Automotive app into Data Cloud. Harmonize, segment, and unify the data in Data Cloud so that you can build segments and calculated insights. Use the calculated insights in the data kit to get an aggregated view of customer and vehicle lifetime value, and customer satisfaction metrics. You can use the Automotive data kit as the starting point for your implementation of Data Cloud and then you can extend or customize the data streams and calculated insights as required.
- **[Create Your Own Automotive Data Kit](https://help.salesforce.com/s/articleView?id=ind.auto_create_own_datakit.htm&release=264.0.0&type=5)**  
    You can create your own data kit and add data streams and calculated insights to it if you don’t want to use the predefined Automotive data kit. For example, you can create data streams to map the custom objects in Automotive Cloud that your company uses to the data model objects in Data Cloud, or you can create calculated insights based on your requirements. For such scenarios, create a data kit to add your own data streams and calculated insights.
- **[Data Streams and Calculated Insights in the Manufacturing Data Kit](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_mfg_datakit.htm&release=264.0.0&type=5)**  
    The Manufacturing data kit contains prebuilt data streams and calculated insights and can be used in the same way as the Automotive data kit. If your company tracks assets other than vehicles, you can use the Manufacturing data kit. Customize the data streams and calculated insights as per your requirements.
- **[Data Cloud Visualization in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_visualization.htm&release=264.0.0&type=5)**  
    Drive data-driven decisions by helping your sales and service teams visualize the vehicle, asset, customer, and telematics data stored in Data Cloud. The predefined Data Cloud visualization flexcards show the data from the calculated insights and data model objects on record pages in the Automotive app. Get started by adding the predefined flexcards to the Vehicle, Asset, and Account record pages. You can also configure and customize other visualization flexcards to show data from any data model object or calculated insight of your choice. Extend the flexcards based on your implementation of Data Cloud and business needs.
- **[Additional Data Cloud Features in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_viz_additional.htm&release=264.0.0&type=5)**  
    When you use Data Cloud with Automotive Cloud, you can transform external data, build segments and insights, and visualize the key performance metrics in your Salesforce CRM org. Help your sales and service teams easily explore driver performance data and monitor vehicle health, and act on real-time data all from the Automotive app.
- **[Create Data Cloud Enrichments in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_dmo_rl_pointer.htm&release=264.0.0&type=5)**  
    Leverage Data Cloud enrichments to integrate cleansed and harmonized data from various sources into your Salesforce CRM. Provide a more complete view of your customers. Enrich CRM records with key metrics like a customer's lifetime value from a calculated insights object, providing a holistic view of the customer's value to your organization. View a complete history of a vehicle or customer by adding related lists to a record page, such as a list of all vehicle telematics events associated with a specific car.