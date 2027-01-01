---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29f9b39ab9f4fea5389c6408d4d36a0d4ec1ab7581bfe0b9d42458cb6adc562a
title: Create a Omnistudio Data Mapper for Cost and Margin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_dataraptor_for_cost_and_margin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_dataraptor_for_cost_and_margin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa9c7e4b6ef66d07668c00d10bec5a3f491074e481796947a7e9e884973328c
description: You must create a Data Mapper before you can use Data Mapper as a data source to identify and extract the order item (Order Product) or the line item. As an example, you can use the product code and quantity.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Omnistudio Data Mapper for Cost and Margin

You must create a Data Mapper before you can use Data Mapper as a data source to identify and extract the order item (Order Product) or the line item. As an example, you can use the product code and quantity.

For more information about Data Mapper, see [OmniStudio Data Mappers](https://trailhead.salesforce.com/content/learn/modules/omnistudio-dataraptors).

1. From the App Launcher, search for Data Mapper Designer using the quick find search.
2. Click **New** to create a new Data Mapper and select the following options:
    
    - Interface Type: Extract
    - Input Type: JSON
    - Output Type: JSON
3. Click the Extract tab and click **Add an Extract Step**, for example, OrderItem, QuoteLineItem, or OpportunityLineItem.
4. Specify the following options in the Extract tab. For example, you can query the OrderItem object by orderId.
    
    ![Cost and Margin](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/dr_extract_tab.png)
5. Click the Output tab and specify the Output JSON Path fields you want to extract for the calculation matrix, for example, Product Code, ID, and Quantity.
    
    This output from the Data Mapper is the input to the calculation matrix.
    
    - Extract JSON Path: Product ID
    - Output JSON Path: data:ProductCode
    - Output Data Type: String
        
        ![Cost and Margin](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/dr_extract_output.png)
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    Ensure that the Output Data Type matches the matrix input headers. For example, Quantity must be of data type Number and the input header, Quantity, in the calculation matrix must be of Integer.