---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deb0f302a7747b7899fad2c767a8e6826c037911575e91fa185cfb49ba9ca217
title: Create a Generic Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_generic_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_generic_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 415432f1b4f2df95d688e3e49b83d87fc16c16f007cde0e98400d90e8f3a029a
description: Create a generic data stream when you must upload data that doesn’t comply with any of the existing MDP data models. For example, create a generic data stream if you have survey data that you want to analyze but it doesn’t fit into any of the preset data stream types.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Generic Data Stream

Create a generic data stream when you must upload data that doesn’t comply with any of the existing MDP data models. For example, create a generic data stream if you have survey data that you want to analyze but it doesn’t fit into any of the preset data stream types.

1. On the **Import** tab, click **Data Streams List**. You can apply a generic data stream type to a new data stream or an existing one. If you haven’t created a data stream yet, refer to [Create Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams.htm&release=264.0.0&type=5 "Whenever you upload data, data streams are created. These data streams can be referenced throughout the MDP platform, for example in pivot tables and reports. There are several methods available for creating data streams in Marketing Cloud Intelligence Data Pipelines. You can use an API connector to connect via API, TotalConnect to upload external files, or LiteConnect if you have data from a single source. You can choose which method is best for you.").
2. Go to the mapping of a TotalConnect/API Custom data stream, and click **Switch Data Stream** type.
3. To create a new generic data stream, click the blue plus icon.
    
    ![Create generic data type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/dato_streams_generic_change_type.png)
4. Enter a name and description, and then click **Create**. The new generic data stream type appears in the Data Stream Type list.
    
    ![Creating a generic data stream](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_generic_create.png)
5. To share the generic data stream type with other accounts or workspaces, click **Share**.
6. Select the accounts that you want to share with, and then click **Save**.
    
    Additional information:
    
    - The generic data stream type is automatically shared with the workspaces that are shared with the data stream template.
    - When making a data stream template visible on the account level, the generic data stream type must be shared manually with all the workspaces in the account. It’s best to share the generic data stream type first, and then make it visible on the account level.
    - Generic data stream types include unique dimensions and measurements not originally available in the MDP system. For these dimensions to appear in the executive workspace, the data stream type must be shared with the executive workspace.
7. To apply the generic data stream type to your data stream, click the generic type, and then click **Continue**.
8. Map the dimensions and measurements.
9. To change the display name, click **Model Field Properties**.
    
    Unlike data-specific stream types, with generic data stream types, the default display name for dimensions and measurements is also generic. To avoid confusion later and correlate with the source data, it’s advised that you change the display name when mapping.
10. Save your work.