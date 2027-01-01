---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1144e39286c0de7873b1cff13417c33208131356e7e27368da8da5e3e223ee49
title: Upgrade Advertising Sales Management Winter '24 Patch 246.13.900.522 to Winter '24 Patch 246.14.900.522.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_advertising_sales_management_winter_24_patch_246-13_to_winter_24_patch_246-14.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_winter_24_patch_246-13_to_winter_24_patch_246-14.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d02b3166ffdb8595fd50d9b589d4dfbdd302b7332e3e20d6eb0cc6123fa84d7
description: If you're already running Advertising Sales Management Winter '24 Patch 246.13.900.522, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.14.900.522.1 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your source and target orgs.
products:
  - Media
release: "264"
---
# Upgrade Advertising Sales Management Winter '24 Patch 246.13.900.522 to Winter '24 Patch 246.14.900.522.1

If you're already running Advertising Sales Management Winter '24 Patch 246.13.900.522, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.14.900.522.1 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your source and target orgs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin your upgrade process, complete the following steps:

- Download and install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html). For more information, see [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US).
- Ensure that you have the required permission sets and licenses. For more information, see [Media Cloud Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_permission_set_licenses_247865.htm&language=en_US).
- Ensure that your Communications, Media, and Energy Application Package is running the Winter '24 release. For more information, see the [Upgrade Guide for Salesforce Industries Communications, Media, and Energy](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_guide_for__salesforce_industries_communications__media__and_energy.htm&language=en_US).
- Download the [Advertising Sales Management Winter '24 Patch 246.14.900.522.1 Unmanaged Components](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000dAp7/n8I_tie59RPMw5BoSedAPMUbtFlXnw6Xcb2iizqKY2I) file.
- Download the [Advertising Sales Management Winter '24 Patch 246.14.900.522.1 Unmanaged Components datapack](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000dAnV/nRneUBs0APCAmtenSlGRg0QVb3Cqv.j0EEdgkZjCj2o).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If your org has an OmniStudio on core license added, then ensure that you turn off the following OmniStudio Settings (under **Setup**) in your org:

- OmniStudio Metadata
- Standard OmniStudio Runtime
- Omnistudio Data Mapper Versioning

1. Take a backup of any custom or modified Advertising Sales Management components in your source org. You may choose to either retrofit your modified core components to your upgraded org, or continue using the out-of-the-box core components provided with the upgraded org.
2. Expand the DataPack ZIP folder.
3. Create a root folder, and nest the vlocity folder from the expanded ZIP folder under the root folder.
4. Add the root folder as a new repository in IDX Workbench.
5. Configure IDX Workbench.
    1. After you select the repository in IDX Workbench, navigate to the repository path.
    2. Display hidden files. On Mac, press **Ctrl + Shift + .**; on Windows, click **View** and then select **Hidden Files**.
    3. Copy the YAML files you downloaded earlier and paste them into the hidden .vlocity folder in the repository.
    4. Go back to IDX Workbench and click **Cancel**.
    5. Click the edit icon and in Configure Workspace, select the repository.
    6. In Project, select the YAML file that shows up in the list.
6. Migrate the Integration Procedures and VlocityCards together to the target org.
7. Click **Save**.
8. Ensure that the **Force refresh of data from orgs checkbox** is selected, and click **Save**.
9. After the components have been migrated, in the left pane of IDX Workbench, select **Add changed items**, and then from the **Actions** menu, click **Migrate with Dependencies**.
10. Reactivate custom Lightning Web Components and FlexCards.

After you've completed these steps, go to Company Information in Setup under Settings to confirm that Advertising Sales Management is running the correct release version. For more information, see [Find the Release Version of Your Salesforce Production or Sandbox Org](https://help.salesforce.com/s/articleView?id=000383330&language=en_US).