---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24afb8e2104ee27ca7b963a654e2b73033b9351634a52d2512c2f6264229f2b9
title: Prepare to Deploy Advertising Sales Management Summer '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_prepare_to_install_advertising_sales_management_summer_24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_prepare_to_install_advertising_sales_management_summer_24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb4a6f475527aa57bb3a739a4fd404614f8bea5b3b492c6bd3000125e673e593
description: Before you deploy Advertising Sales Management Summer '24, perform these steps.
products:
  - Media
release: "264"
---
# Prepare to Deploy Advertising Sales Management Summer '24

Before you deploy Advertising Sales Management Summer '24, perform these steps.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards | Omnistudio Admin |

1. If you haven't signed up for automatic upgrades, then manually upgrade your target org to the latest Communications, Media, and Energy managed package.
    
    You can view the latest release version in the ​[​Industries Communications, Media, and Energy Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US)​.
2. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note Salesforce recommends that you use macOS with the Alpha version of IDX Workbench.
3. Make sure that your user profile has all the required permission sets and permission set licenses to complete the Advertising Sales Management deployment
4. Download the [Advertising Sales Management Summer '24 YAML file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001LWHF/.yG7vX4QxTvAvw2C5vMElRRJPxNE8CdY8o75IxG3DAo). The YAML file contains the list of Advertising Sales Management core components for this release.
5. [Manually Update Remote Site Settings for FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&type=5&language=en_US).
6. (Optional) Set up advanced visualizations for account relationships.
    
    In Summer '24, we've introduced the visualization of relationship graphs by using Actionable Relationship Center (ARC) templates. For more information, see [Actionable Relationship Center (ARC) in Media Cloud](https://help.salesforce.com/s/articleView?id=ind.media_asm_actionable_relationship_center_arc_in_media_cloud.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If you choose not to deploy Relationship Graphs, then do not import the `Account_Vlocity_Media_Ad_Sales_Record_Page.flexipage-meta FlexiPage`.

**See Also**

- [Installation Guide for Salesforce Industries Communications, Media, and Energy](https://help.salesforce.com/s/articleView?id=ind.comms_installation_guide_for__salesforce_industries_communications__media__and_energy.htm&language=en_US)
- [Industries Communications, Media, and Energy Major Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US)
- [IDX Workbench Desktop Application](https://help.salesforce.com/s/articleView?id=xcloud.os_idx_workbench_desktop_application.htm&type=5&language=en_US)
- [IDX Workbench Configuration for Deployment](https://help.salesforce.com/s/articleView?id=xcloud.os_idx_workbench_configuration_for_deployment.htm&type=5&language=en_US)