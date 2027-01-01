---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed5801a81f8aee0b4211b5db22deb4cd01ae214ca5b19453e13eac9cd21babf3
title: Create New Profile Attribute Categories (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_new_profile_attribute_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_new_profile_attribute_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adad4f0ab50aaf05158bf5762857e1fca8557e8e00f74c1c488260bbc271ec11
description: For the managed package runtime, the type of attribute is defined at the Attribute Category level. Attributes Categories must created before you can add attributes to the category. Typically, Profile Attributes are used with Vlocity Intelligence and can be automatically assigned (see ).
products:
  - Omnistudio
release: "264"
---
# Create New Profile Attribute Categories (Managed Package)

For the managed package runtime, the type of attribute is defined at the Attribute Category level. Attributes Categories must created before you can add attributes to the category. Typically, Profile Attributes are used with Vlocity Intelligence and can be automatically assigned (see ).

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Attributes can be Product Attributes or Profile Attributes. Product attributes are used with Policy Product Management.

To create a new attribute category:

1. On the Vlocity Attributes Designer tab, click **New**.
2. In the **Name** field, enter the attribute category name.
    
    For example, Number of Bedrooms.
3. In the **Display Sequence** field, enter a number to indicate the sequence in which the category is displayed on the record detail page or Housing Listing.
4. In the **Code** field, enter a unique code for the category. The code is not visible in the user interface.
5. Select the **UI Control Type** for the attributes in the new category.
    
    Each attribute category has a specific user interface control type for its attributes:
    
    - Select **On-Off** to add or remove attributes from categories.
    - Select **3-State** to set attributes to positive, neutral, or negative.
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_attributes_3state.png)
    - Select **1-5 Scale** to set attributes to a number from 1 to 5.
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_attributes_1to5.png)
    
    - Select **Text Comment** to add text to attributes.
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_attributes_textcomments.png)
    - Select **Multi-Select** for housing filters.
6. From the **Applicable Types** list, select the objects for which the new category is valid.
    
    For example, you might want a Personal Interests category on Contacts, but not Accounts. If the category is valid for all objects, select **Any**.
    
    When creating housing filters, select **Any**.
7. From the **Applicable Subtype** picklist, select one of the following:
    
    - For Profile record attributes, select **Profile Attribute**.To enable private profile attributes, check **User Attributes Created Private**.
    - For Product record attributes, select **Product Attribute**. Use product attributes with Product Policy Management. Policy Product Management Definitions
    - For attributes for housing filters, select **Inventory Item**.
8. Update the **Color Code**, which determines the category tag color. Enter the color code as a Hex value.
9. Click **Save**.