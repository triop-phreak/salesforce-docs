---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e834151cde36f6239c0e9d36f998f440e29550d4819af6668d50c8cec5ed874
title: Add a Vlocity Lightning Profiler to a Community (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_profile_attributes_to_a_lightning_or_community_page_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_profile_attributes_to_a_lightning_or_community_page_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b511200d7776e3515766bd69703a06580eeb646845f2f345f6ed7b123bd48e22
description: For the managed package runtime, the Vlocity Lightning Profiler component adds profile attributes related to a record to a custom Lightning page
products:
  - Omnistudio
release: "264"
---
# Add a Vlocity Lightning Profiler to a Community (Managed Package)

For the managed package runtime, the Vlocity Lightning Profiler component adds profile attributes related to a record to a custom Lightning page

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In your org, go to Setup > All Communities. Click the **New Community** button to create a new community. Or, choose an existing community to open by clicking **Builder** next to its name. For more information on the Community Builder, see [Community Builder Overview](https://help.salesforce.com/articleView?id=community_designer_overview.htm&type=5&language=en_US).
2. Click the blue and white lightning icon to open the Components pane. From the list of Custom Components, select **Vlocity Lightning Profiler** component and drag it to the canvas area.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_profiler_commjunity_builder_drag.png)
3. In the properties pane that pops up, enter a visible title for the component in the **Profile Title** field.
4. (Optional) If the Vlocity Profiler component is not used on a record page, enter a specific sObject ID in the **Context ID** field.
5. (Optional) Enter the values for these properties:
    
    - **Take Context ID from field on current record**: Based on a relationship field on the page, enter the relationship field name. For example, AccountId.
    - **Use Category Color Codes**: To enable category color codes, select this checkbox. To learn how to set attribute category colors, see [Create New Profile Attributes (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_new_profile_attributes.htm&release=264.0.0&type=5 "For the managed package runtime, attributes act like tags that provide more information about the entity in the profile. Typically, Profile Attributes are used with Vlocity Intelligence and can use attribute assignment rules. Product attributes are used with Policy Product Management.").
6. View the profile attributes in the canvas area or click the **Preview** button to view page in preview mode.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_profiler_app_builder_community_page.png)