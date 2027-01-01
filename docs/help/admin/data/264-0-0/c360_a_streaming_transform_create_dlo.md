---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aee186d497f9f065c8983959d51f68b221acb4edb99c97b51f7ed909064e0b2c
title: Create a Target DLO from the Data Lake Objects Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_streaming_transform_create_dlo.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_create_dlo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62569b4c47a9260ca1a2231a8dc997f31394cd28a8db63cb9b1f31700d60d24b
description: One way to create a new Target Data Lake Object (DLO) is via the Data Lake Objects tab.
products:
  - Data 360
release: "264"
---
# Create a Target DLO from the Data Lake Objects Tab

One way to create a new Target Data Lake Object (DLO) is via the Data Lake Objects tab.

1. On the Data Lake Objects tab, click **New**.
2. Decide whether to use an existing DLO as a template or create a new one.
3. Enter a name and API name.
    
    You can’t change these names after the object is created.
4. Select the appropriate category for the data in this DLO.
    
    Category selection affects billing and DMO mapping. You can’t change the DLO’s category after it’s created. [Learn more about categories in Salesforce Help](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&release=264.0.0&type=5 "When creating a data stream, select a category or type of data found in that data stream.").
5. Review the DLO’s status. When the status is Active, you can add it to a streaming data transform.

Once you create your DLO, see [Set Up a Streaming Data Transform](https://help.salesforce.com/s/articleView?id=data.c360_a_streaming_transform_setup.htm&release=264.0.0&type=5 "When you set up a streaming data transform, it reads and processes all records in the source and writes the data to the target object. The source and target objects must be different objects.") and follow the steps to create a data transform using an existing DLO as the target object.