---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cb3992dd0f48d103fd9e682847d3b21fd8efebacd2366e857bae5f83ae11e67
title: Adding Profile Attributes to a Lightning (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_profile_attributes_to_a_lightning_or_community_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_profile_attributes_to_a_lightning_or_community_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eae18eca3bdfc3809fd3fe3979d7787c8c64fd55103d72a9c110db095ae71a6e
description: For the managed package runtime, the Vlocity Lightning Profiler component adds profile attributes related to a record to a custom Lightning page.
products:
  - Omnistudio
release: "264"
---
# Adding Profile Attributes to a Lightning (Managed Package)

For the managed package runtime, the Vlocity Lightning Profiler component adds profile attributes related to a record to a custom Lightning page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To add a Vlocity Lightning Profiler component to a custom Lightning page:

1. In your org, go to Setup > Lighting App Builder. Click the **New** button to create a new app. Or, choose an existing app to open by clicking **Edit** next to its name. For information on the Lightning App Builder, see [Lightning App Builder](https://help.salesforce.com/articleView?id=lightning_app_builder_overview.htm&language=en_US).
2. In the properties pane, drag the **Vlocity Lightning Profiler** component from the list of Custom - Managed components into the canvas area.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_profiler_app_builder_drag.png)
3. In the **Profile Title** field, enter a visible title for the component.
4. If the Vlocity Profiler component is not used on a record page, enter a specific sObject ID in the **Context ID** field.
5. (Optional) Enter the values for these properties:
    
    - **Take Context ID from field on current record**: To enable the Profiler to get attributes based on the relationship field, if present, enter the relationship field name. For example AccountId.
    - **Use Category Color Codes**: To enable category color codes, select this checkbox. To learn how to set category colors, see [Create New Profile Attribute Categories (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_new_profile_attribute_categories.htm&release=264.0.0&type=5 "For the managed package runtime, the type of attribute is defined at the Attribute Category level. Attributes Categories must created before you can add attributes to the category. Typically, Profile Attributes are used with Vlocity Intelligence and can be automatically assigned (see ).").
6. Save and Activate the app to view the profile attributes on a record page.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_profiler_app_builder_lightning_page.png)