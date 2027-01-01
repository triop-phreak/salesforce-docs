---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56a7f3c16577c0bd1cbe95d0f76379778ab1b7189781cb015105b01c1d165024
title: Add a Custom Field to the Product Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/loyalty_personalization_add_image_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.loyalty_personalization_add_image_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6650f367f4634c679703e9568032d35aeef121669ae260b418bba71f9d89aa
description: Add an Image URL field to the Product2 DMO to include pictures alongside recommended promotions.
products:
  - Marketing
release: "264"
---
# Add a Custom Field to the Product Data Model Object

Add an Image URL field to the Product2 DMO to include pictures alongside recommended promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Real-Time Offer Management. Additionally, you need Data Cloud and Salesforce Personalization.</td></tr></tbody></table>

1. In Data Cloud, go to the Data Streams tab.
2. Search for and select the **Product2** data stream.
3. Click **Review**.
    
    The field-mapping canvas shows your source Data Lake Objects (DLOs) on the left and target DMOs on the right.
4. Under the Product DMO, click the arrow next to the unmapped fields.
5. Click **Add New Field**.
6. Provide these details:
    
      
    | FIELD LABEL | FIELD API NAME | DATA TYPE |
    | --- | --- | --- |
    | Image URL | ImageUrl | Text |
7. Save your changes.
8. To establish the mapping connection, select **Display Url** in the DLOs and **Image Url** in the DMOs.
9. Save your changes.