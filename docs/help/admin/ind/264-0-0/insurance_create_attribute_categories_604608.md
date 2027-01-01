---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f6e0ac285c609571972b7a7cd485e30edcfcad89c7d937ad0a1b92ba403791c
title: Create Attribute Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_attribute_categories_604608.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_attribute_categories_604608.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feaaec7cb94e170aa63c67e0c5c8527caab9a8b109a45d43df29a468f185e5e7
description: Attribute categories make it easy for users to find and use the right attributes when they create product specs.
products:
  - Insurance
release: "264"
---
# Create Attribute Categories

Attribute categories make it easy for users to find and use the right attributes when they create product specs.

Before You Begin

Create a plan. Organize your attributes into logical groupings and use those as attribute categories.

1. Go to the Vlocity Attributes Designer page.
2. Click **New**.
3. Enter a **Name** for your attribute category.
4. Enter a **Display Sequence** number.
    
    The lower the **Display Sequence** number, the higher up it will display in the Vlocity UI. To learn how Vlocity uses display sequence numbers for attributes and attribute categories, see Attribute Sequencing.
    
    Each attribute category must have a unique **Display Sequence** number.
5. Enter a **Code** that describes this attribute category.
    
    Make the code unique and descriptive, so other users can understand the attribute category when reading its code in other places in Vlocity.
6. Leave the **Active** option checked.
7. For **Applicable Sub-Type**, choose **Product Attribute**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    You must choose **Product Attribute** in this field if you want this attribute to show up when you're creating insurance products. It defaults to **Profile Attribute** so you must choose **Product Attribute** manually.
    
    The following settings don't apply to product attribute categories, so you can leave them alone: 
    
    - **UI Control Type**: Leave the default setting.
    - **Applicable Type**: Leave the default setting.
    - **Color Code**: Leave blank.
    - **User Attributes Created Private**: Leave blank.