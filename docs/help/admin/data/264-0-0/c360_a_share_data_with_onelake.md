---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b86e13e0b15fb4b343ddf659a769a74fbac1d1f1ff11f44ddf81b25db871e3b
title: Share Data with Microsoft OneLake (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_share_data_with_onelake.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_share_data_with_onelake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3745fc758d00ece66718dccf6460721fe1466ee5a793f8cdc48b18297dac434
description: You can access Data 360 objects in Microsoft OneLake by creating a data share. Zero copy integration allows data to be shared without copying to Microsoft OneLake.
products:
  - Data 360
release: "264"
---
# Share Data with Microsoft OneLake (Beta)

You can access Data 360 objects in Microsoft OneLake by creating a data share. Zero copy integration allows data to be shared without copying to Microsoft OneLake.

To enable the feature, go to **Data Cloud Setup**. In the Quick Find box, type Feature Manager and select it. Click Enable next to **Data Share for OneLake (Beta)**. You can disable the feature at any time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Microsoft OneLake data sharing is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

During beta, views aren’t supported. Shared Data 360 objects are available in Microsoft OneLake as tables. Salesforce filters aren’t applied, hence all rows are available in Microsoft OneLake. Sharing data involves these high-level steps.

1. Identify the Data 360 objects to access.
2. Create a data share in Data 360.
    
    See [Create a Data Share](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_shares.htm&release=264.0.0&type=5 "Select the Data 360 objects that you want to include in a data share to share with an external system.").
3. To establish connectivity with Microsoft OneLake, create a data share target in Data 360.
    
    See [Create a Data Share Target to Connect with Microsoft OneLake (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_onelake.htm&release=264.0.0&type=5 "To establish connectivity with a Microsoft OneLake account, create a data share target in Data 360.").
4. Link the data share with the data share target so the Data 360 objects are accessible in Microsoft OneLake.
    
    See [Link or Unlink Data Shares and Data Share Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_link_data_shares_with_data_share_target.htm&release=264.0.0&type=5 "Link data shares with a data share target to make them available to an external system. You can also unlink a data share from a data share target.").

- **[Create a Data Share Target to Connect with Microsoft OneLake (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_onelake.htm&release=264.0.0&type=5)**  
    To establish connectivity with a Microsoft OneLake account, create a data share target in Data 360.