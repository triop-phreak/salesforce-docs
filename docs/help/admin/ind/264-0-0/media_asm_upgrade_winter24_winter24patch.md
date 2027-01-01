---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3de14cedc154c910e9dbf1edce73ecd4db4af8617a99806397639e112c49ba85
title: Upgrade From Advertising Sales Management Winter '24 to Winter '24 Patch 246.7.900.518
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_winter24_winter24patch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_winter24_winter24patch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a49eeb439ba6f346bff9991aa5ad35fba85010968333414bb90f41cde81098f
description: If you're already running Advertising Sales Management Winter '24, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.7.900.518 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Winter '24 and Winter '24 Patch release orgs.
products:
  - Media
release: "264"
---
# Upgrade From Advertising Sales Management Winter '24 to Winter '24 Patch 246.7.900.518

If you're already running Advertising Sales Management Winter '24, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.7.900.518 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Winter '24 and Winter '24 Patch release orgs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you can begin your upgrade process, complete the following steps.

- Download and install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html). For more information, see [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US).
- Ensure that you have the required Permissions Sets and Licenses. For more information, see [Media Cloud Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_permission_set_licenses_247865.htm&language=en_US&type=5).
- Upgrade Communications, Media, and Energy Application Package to Winter '24. For more information, see [Upgrade Guide for Salesforce Industries Communications, Media, and Energy](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_guide_for__salesforce_industries_communications__media__and_energy.htm&language=en_US).
- Download the [Advertising Sales Management Winter '24 Patch release unmanaged components datapack](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Hu000000sabR/KQKCI78GEtL1AYSqn2bWLV0MZj1p_KXIajS8M_UuVh4).

After you've successfully completed your prerequisite steps, complete the following steps to upgrade Advertising Sales Management from the Winter '24 release to the Winter '24 Patch release.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

If your org has OmniStudio on core licenses added, then ensure that you turn off the following OmniStudio Settings (under Setup) in your org:

- OmniStudio Metadata
- Standard OmniStudio Runtime
- Omnistudio Data Mapper Versioning

1. Take a backup of any custom or modified Advertising Sales Management components in your source org. You may choose to either retrofit your modified core components to your upgraded org, or continue using the out-of-the-box core components provided with the upgraded org.
2. Activate custom Lightning Web Components and Flexcards (where present in the DataPack).
3. To enable pagination, ensure that the IsGridPaginationEnabled custom setting is present in your source org under **Setup**, and the value is set to true.

After you've completed these steps, go to Company Information in Setup under Settings to confirm that Advertising Sales Management is running the correct release version. For more information, see [Find the Release Version of Your Salesforce Production or Sandbox Org](https://help.salesforce.com/s/articleView?id=000383330&language=en_US&type=1).