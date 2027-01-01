---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae35de9bbc255c542530bf9fb5580820cb40a5b78a6f29a6ba748a87c70ddbb2
title: Create New Profile Attribute Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_create_new_profile_attribute_categories_26499.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_create_new_profile_attribute_categories_26499.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d76bd5d1245d632e00419a3bc03128eba731462efd1774ef1971d393bd9f77bd
description: The type of attribute is defined at the Attribute Category level. Attributes Categories must created before you can add attributes to the category. Typically, Profile Attributes are used with Vlocity Intelligence and can be automatically assigned.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Create New Profile Attribute Categories

The type of attribute is defined at the Attribute Category level. Attributes Categories must created before you can add attributes to the category. Typically, Profile Attributes are used with Vlocity Intelligence and can be automatically assigned.

To create a new attribute category:

1. On the Vlocity Attributes Designer tab, click **New**.
2. In the **Name** field, enter the attribute category name.
    
    For example, Number of Bedrooms.
3. In the **Display Sequence** field, enter a number to indicate the sequence in which the category is displayed on the record detail page or Housing Listing.
4. In the **Code** field, enter a unique code for the category. The code is not visible in the user interface.
5. Select the **UI Control Type** for the attributes in the new category.
    
    Each attribute category has a specific user interface control type for its attributes:
    
    - Select **On-Off** to add or remove attributes from categories.
        
        ![Attributes in the Interests category are on-off.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_attributes_onoff.png)
    - Select **3-State** to set attributes to positive, neutral, or negative.
        
        ![Attributes in the Service Lines category are 3-state.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_attributes_3state.png)
    - Select **1-5 Scale** to set attributes to a number from 1 to 5.
        
        ![Attributes in the Purchase Criteria category are 1-5.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_attributes_1to5.png)
    - Select **Text Comment** to add text to attributes.
        
        ![Attributes in the Family category are of the Text Comment type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_attributes_textcomments.png)
    - Select **Multi-Select** for housing filters.
6. From the **Applicable Types** list, select the objects for which the new category is valid.
    
    For example, you might want a Personal Interests category on Contacts, but not Accounts. If the category is valid for all objects, select **Any**.
    
    When creating housing filters, select **Any**.
7. From the **Applicable Subtype** picklist, select one of the following:
    
    - For Profile record attributes, select **Profile Attribute**.To enable private profile attributes, check **User Attributes Created Private**.
    - For Product record attributes, select **Product Attribute**. Use product attributes with Product Policy ManagementPolicy Product Management Definitions.
    - For attributes for housing filters, select **Inventory Item**.
8. Update the **Color Code**, which determines the category tag color. Enter the color code as a Hex value.
9. Click **Save**.