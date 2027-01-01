---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d413edcf7b66cbd9e65341940b5ee41e41faecf84e6bf5673f79172842efbc7e
title: Upgrade From Advertising Sales Management Summer '23 to Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_summer23_winter24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_summer23_winter24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69d5485bfe414bc48a161da75c955e9d360683e4cb4f63727cfecdc60d012d8d
description: If you're already running Advertising Sales Management Summer '23, and want to upgrade to Advertising Sales Management Winter '24, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Summer '23 and Winter '24 orgs.
products:
  - Media
release: "264"
---
# Upgrade From Advertising Sales Management Summer '23 to Winter '24

If you're already running Advertising Sales Management Summer '23, and want to upgrade to Advertising Sales Management Winter '24, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Summer '23 and Winter '24 orgs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you can begin your upgrade process, complete the following steps.

- Download and install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html). For more information, see [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US).
- Ensure that you have the required Permissions Sets and Licenses. For more information, see [Media Cloud Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_permission_set_licenses_247865.htm&language=en_US&type=5).
- [Upgrade Communications, Media, and Energy Applications Package to Spring '23](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_cme_parent_spring_23.htm&type=5&language=en_US).

After you've successfully completed your prerequisite steps, complete the following steps to upgrade Advertising Sales Management from the Summer '23 release to the Winter '24 release.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

If your org has OmniStudio on core licenses added, then ensure that you turn off the following OmniStudio Settings (under Setup) in your org:

- OmniStudio Metadata
- Standard OmniStudio Runtime
- Omnistudio Data Mapper Versioning

1. Take a backup of any custom or modified Advertising Sales Management components in your source org. You may choose to either retrofit your modified core components to your upgraded org, or continue using the out-of-the-box core components provided with the upgraded org.
2. [Migrate Unmanaged Components to your Target Org for Advertising Sales Management Upgrade](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_migrate_unmanaged_components.htm&release=264.0.0&type=5 "When you are ready to move the components of Advertising Sales Management from the trial org to a target org, you can start the migration using IDX Workbench.").
3. Activate custom Lightning Web Components and FlexCards.
4. [Set the DecisionMatrix Parameter Value for Your Advertising Sales Management Default Pricing Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_the_decisionmatrix_parameter_value.htm&release=264.0.0&type=5 "Follow these steps to set the value of the DecisionMatrix Parameter in your Default Pricing Plan to false.").
5. (Optional) [Disable Bulk Attribute Updates for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_disable_bulk_attribute_updates.htm&release=264.0.0&type=5 "In an Advertising Sales Management org running the Salesforce Industries Communications, Media, and Energy 242.7 release or later, bulk attribute updates are enabled by default. With this feature, you can update multiple attributes for a single placement at a time.").
6. [Run the Generate Compile Data EPC Job](https://help.salesforce.com/s/articleView?id=ind.comms_epc_generate_compile_data.htm&language=en_US).
7. Ensure that the IsGridPaginationEnabled Custom Setting is present in your org under **Setup**. If IsGridPaginationEnabled is not present in your org, then migrate this custom setting.
8. {Optional) Download and migrate the [Salesforce Industries Media Cloud Advertising Sales Management Sample Pricing Classes DataPack](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Hu000000sajz/ZaMXbiB5Wc3T1_pGpe7uYKrlzinVDQKmfJFodWmaYok).

After you've completed these steps, go to Company Information in Setup under Settings to confirm that Advertising Sales Management is running the correct release version. For more information, see [Find the Release Version of Your Salesforce Production or Sandbox Org](https://help.salesforce.com/s/articleView?id=000383330&language=en_US&type=1).