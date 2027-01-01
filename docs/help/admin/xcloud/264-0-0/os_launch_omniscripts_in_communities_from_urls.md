---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e2d421a3713f74c4c7ea3b31047abafd28122167416a82833c7dfc450fa2415
title: Launch Omniscripts in Communities from URLs (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_omniscripts_in_communities_from_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_omniscripts_in_communities_from_urls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90b6749c0bff3081c2e1aab4665736d8336a00158a23e42722e867ef88ac17c3
description: For the managed package runtime, launch any LWC Omniscript on a Community Page by sending a URL to the Vlocity LWC Omniscript Wrapper component on the page.
products:
  - Omnistudio
release: "264"
---
# Launch Omniscripts in Communities from URLs (Managed Package)

For the managed package runtime, launch any LWC Omniscript on a Community Page by sending a URL to the Vlocity LWC Omniscript Wrapper component on the page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To add the Vlocity LWC Omniscript Wrapper component to a Community page:

1. On a Community Builder page, click on the **Components** tab.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_community_components.png)
2. Search for the **Vlocity LWC Omniscript Wrapper** component, and drag it onto the page.
3. Leave the fields in the component blank.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_omnilwc_wrapper_component.png)
4. (Optional) To test an Omniscript using the LWC Omniscript Wrapper in the Community Builder:
    
    1. In the LWC Omniscript Wrapper, check the **Stand Alone Mode** checkbox.
    2. In the LWC Omniscript Name field, enter the component name of your Omniscript with the prefix c:. The Omniscript's component name is a combination of the Type, SubType, and Language of your Omniscript without spaces.
        
        ```
        c:customTestEnglish
        ```
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_test_wrapper.png)

- **[Configure URL to Access Vlocity LWC Omniscript Wrapper Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_url_to_access_vlocity_lwc_omniscript_wrapper_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure the URL to access the Vlocity LWC Omniscript Wrapper component. Launch any LWC Omniscript on a Community Page by sending a URL to the Vlocity LWC Omniscript Wrapper component on the page.