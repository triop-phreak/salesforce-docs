---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13e12551d1052593b770f0ef0dcc6e20226ce9ff599fe60f3e44e5f6c9496365
title: Set Up Data 360 for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a119674be3e9b7b0305f65b941cf24ea784537b677129e63d9eae1558a1a79d9
description: Connect, harmonize, and analyze your asset, customer, sales, and service data at scale by setting up Data 360 for Manufacturing Cloud. Easily start your implementation by installing the Manufacturing data kit that comes with predefined data streams and calculated insights. Ingest asset operations and back-office data from different sources into Data 360 by using data model objects. Harmonize, query, transform, and segment your data. Empower sales and service teams to make data-driven decisions, optimize business operations, maximize asset operational performance, and elevate customer satisfaction.
products:
  - Manufacturing
release: "264"
---
# Set Up Data 360 for Manufacturing Cloud

Connect, harmonize, and analyze your asset, customer, sales, and service data at scale by setting up Data 360 for Manufacturing Cloud. Easily start your implementation by installing the Manufacturing data kit that comes with predefined data streams and calculated insights. Ingest asset operations and back-office data from different sources into Data 360 by using data model objects. Harmonize, query, transform, and segment your data. Empower sales and service teams to make data-driven decisions, optimize business operations, maximize asset operational performance, and elevate customer satisfaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_important.png)

Important

Industry-specific features, managed, or unmanaged packages included in the Services may only be used by customers with an active subscription to the relevant industry services offering. Customer understands that the above limitation is contractual in nature (i.e., this limitation is not enforced in the Services as a technical matter) and therefore agrees to strictly review its Users' use of such subscriptions and enforce such limitation. SFDC may review Customer's use of such subscriptions at any time through the Services.

The access to the Manufacturing data kit, predefined calculated insights, data streams, and Manufacturing-specific data model objects in Data 360 will be controlled contractually for the following SKUs.

- Manufacturing Cloud - Enterprise Edition
- Manufacturing Cloud - Unlimited Edition
- Manufacturing Cloud - Performance Edition
- Manufacturing Cloud - Enterprise Edition (Restricted Use)
- Manufacturing Cloud - Unlimited Edition (Restricted Use)
- Manufacturing Cloud - Performance Edition (Restricted Use)
- Manufacturing Cloud - EE - EU OZ
- Manufacturing Cloud - UE - EU OZ

Understand the privacy and consent requirements before you set up Data 360 in your org. See [Ethics, Privacy, and Consent](https://help.salesforce.com/s/articleView?id=data.c360_a_consumer_rights.htm&type=5&language=en_US).

- **[Configure Settings Before Using Data 360 for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_prerequisites.htm&release=264.0.0&type=5)**  
    Before you use the Manufacturing data kit and the Manufacturing Cloud data model objects, complete the basic setup required to work in Data 360. You must set up Data 360, enable the required Manufacturing Cloud features, connect Data 360 to your Salesforce CRM org, and configure the security permissions.
- **[Ingestion of External Manufacturing Data Into Data 360](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_ingest_data.htm&release=264.0.0&type=5)**  
    To ingest asset, customer, and back-office data into Data 360, connect your external data sources to Data 360. For example, you can bring in data from your telematics providers to proactively monitor equipment performance and analyze asset operator performance. You can also bring in data from inventory management systems, supply chain management systems, and systems that store sensor, machine, and production line operations data.
- **[Manufacturing Cloud Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_data_model_objects.htm&release=264.0.0&type=5)**  
    Data model objects (DMOs) store different types of data in Data 360. Get access to standard model objects as part of the SSOT package that’s automatically installed in your org with Manufacturing Cloud and Data 360. You can use some DMOs only if you use Manufacturing Cloud in your org, while you can use others to model customer, asset, sales, and service information for manufacturing companies.
- **[Manufacturing Cloud Telematics Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_telematics_data_model_objects.htm&release=264.0.0&type=5)**  
    Manufacturing telematics data model objects help manufacturers model and store data on asset operations, operator behavior, and types of faults and issues encountered during asset usage. The Salesforce Standard Data Model SSOT package contains telematics data model objects that manufacturing companies can use if use Manufacturing Cloud and Data 360 in their org.
- **[Manufacturing Data Kit](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_parent.htm&release=264.0.0&type=5)**  
    Get your Data 360 implementation up and running by installing the predefined Manufacturing data kit. A data kit packages Data 360 components, such as data streams and calculated insights, and helps you deploy the components in your org. The Manufacturing data kit contains predefined calculated insights and data streams that help you manage asset, customer, and back-office data in Data 360. Install the data kit in your org, deploy the data streams, and activate the calculated insights.
- **[Data 360 Visualization in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_viz_parent.htm&release=264.0.0&type=5)**  
    Drive data-driven decision-making by helping sales and service teams view visualizations on asset, customer, and back-office data stored in Data 360. The predefined Data 360 visualization flexcards surface and visualize data from calculated insights and data model objects on record pages in the Manufacturing app. Get started quickly by adding the preset flexcards to Asset and Account record pages. You can also configure and customize other visualization flexcards to show data from a data model object or calculated insight of your choice. Extend the flexcards based on your implementation of Data 360 and business needs.
- **[Additional Data 360 Features in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_additional.htm&release=264.0.0&type=5)**  
    Use Data 360 with Manufacturing Cloud to transform external data, build segments and insights, and visualize the key performance metrics in your Salesforce CRM org. Sales and service teams can easily explore driver performance data, monitor asset health, and act on real-time data from the Manufacturing app.

#### See Also

- [About Salesforce Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&language=en_US)
- [Trailhead: Unlock Your Data with Data 360](https://trailhead.salesforce.com/content/learn/trails/unlock-your-data-with-data-cloud)