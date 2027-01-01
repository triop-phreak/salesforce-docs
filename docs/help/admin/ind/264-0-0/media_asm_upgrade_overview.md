---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8f5d2533738ec7d7e768a6d9079972d137ef19e515d567000a465cad667dfc5
title: Upgrade Older Releases of Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 233dc3d2b8d64f0ab9e4499c6b9bb3226cee118ee0ebbb9f2f8304446ac5b96b
description: If you are already running Advertising Sales Management on your org, and you want to upgrade from an older release to a newer release, here's how to do that.
products:
  - Media
release: "264"
---
# Upgrade Older Releases of Advertising Sales Management

If you are already running Advertising Sales Management on your org, and you want to upgrade from an older release to a newer release, here's how to do that.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

The following table lists the supported upgrade paths for Advertising Sales Management, along with where to find upgrade instructions, and the YAML file for each release.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d114017e50">Source Org Version</th>
        <th class="slds-cell-wrap" scope="col" id="d114017e53">Target Org Version</th>
        <th class="slds-cell-wrap" scope="col" id="d114017e56">Upgrade Instructions</th>
        <th class="slds-cell-wrap" scope="col" id="d114017e59">YAML File</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Source Org Version" headers="d114017e50">Salesforce Industries Communications, Media, and Energy Spring '24 </td>
        <td class="slds-cell-wrap" data-label="Target Org Version" headers="d114017e53">Salesforce Industries Communications, Media, and Energy Summer '24</td>
        <td class="slds-cell-wrap" data-label="Upgrade Instructions" headers="d114017e56">
          <a href="https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_from_spring_24_to_summer_24.htm&amp;release=264.0.0&amp;type=5" title="If you're already running Advertising Sales Management Spring '24 and want to upgrade to Advertising Sales Management Summer '24, complete the steps outlined here.">Upgrade Advertising Sales Management From Spring '24 to Summer '24</a>
        </td>
        <td class="slds-cell-wrap" data-label="YAML File" headers="d114017e59">
          <p>
            <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001Jyaz/.pekPVJwWgcEslLG9LmKIXuxhPby4iwryBnW5PEkixE" target="_blank">Advertising Sales Management Spring '24 to Summer '24 Upgrade Unmanaged Components</a>
          </p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Source Org Version" headers="d114017e50">Salesforce Industries Communications, Media, and Energy Winter '24</td>
        <td class="slds-cell-wrap" data-label="Target Org Version" headers="d114017e53">Salesforce Industries Communications, Media, and Energy Spring '24</td>
        <td class="slds-cell-wrap" data-label="Upgrade Instructions" headers="d114017e56">
          <a href="https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_unmanaged_components_from_status_resource_files.htm&amp;release=264.0.0&amp;type=5" title="From the Spring '24 release and later, all unmanaged components are packaged as separate static resource files within the managed package. Complete these steps to upgrade from Winter '24 to Spring '24.">Upgrade Unmanaged Components for Advertising Sales Management from Winter '24 to Spring '24</a>
        </td>
        <td class="slds-cell-wrap" data-label="YAML File" headers="d114017e59">
          <p>
            <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000fEGj/Re1PC2v7s.wsYsJVOXm4uMLmvRc3UlhfrYsYzfEFw0o" target="_blank">Advertising Sales Management Spring '24 Unmanaged Components</a>
          </p>
          <p>
            <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000j6Fl/Ej2W0GJPGGaKV7CgtZsPawPXB6DqhkdL2SsJrdtFtOs" target="_blank">Advertising Sales Management Spring '24 Additional CSS</a>
          </p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Source Org Version" headers="d114017e50">Salesforce Industries Communications, Media, and Energy Winter '24 Patch 246.7.900.518</td>
        <td class="slds-cell-wrap" data-label="Target Org Version" headers="d114017e53">Salesforce Industries Communications, Media, and Energy Winter '24 Patch 246.13.900.522</td>
        <td class="slds-cell-wrap" data-label="Upgrade Instructions" headers="d114017e56">
          <a href="https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_winter_24_patch_246-7_to_winter_24_patch_246-13.htm&amp;release=264.0.0&amp;type=5" title="If you're already running Advertising Sales Management Winter '24 Patch 246.7.900.518, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.13.900.522 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your source and target orgs.">Upgrade Advertising Sales Management Winter '24 Patch 246.7.900.518 to Winter '24 Patch 246.13.900.522</a>
        </td>
        <td class="slds-cell-wrap" data-label="YAML File" headers="d114017e59">
          <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000ZNg5/kP22zlU_exYXGvyEsFtnOrh.3lJDjI_4htgml.jKuk8" target="_blank">Advertising Sales Management Winter '24 246.7.900.522 Unmanaged Components</a>
          <p>
            <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000ZNeT/xfrpXu9xO9XrymuQzhbUBhYRW7LDaRP0ynodNoNmVFw" target="_blank">Advertising Sales Management Winter 246.13.900.522 DataPack</a>
          </p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Source Org Version" headers="d114017e50">Salesforce Industries Communications, Media, and Energy Winter '24 Release</td>
        <td class="slds-cell-wrap" data-label="Target Org Version" headers="d114017e53">Salesforce Industries Communications, Media, and Energy Winter '24 Patch 246.7.900.518 Release</td>
        <td class="slds-cell-wrap" data-label="Upgrade Instructions" headers="d114017e56">
          <a href="https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_winter24_winter24patch.htm&amp;release=264.0.0&amp;type=5" title="If you're already running Advertising Sales Management Winter '24, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.7.900.518 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Winter '24 and Winter '24 Patch release orgs.">Upgrade From Advertising Sales Management Winter '24 to Winter '24 Patch 246.7.900.518</a>
        </td>
        <td class="slds-cell-wrap" data-label="YAML File" headers="d114017e59">
          <a href="https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Hu000000sabH/hemZ_Au_Q.F1I4b6PUvC1hFHtxl1HcKA_fGxWoLupBA" target="_blank">Advertising Sales Management Winter '24 Patch Release Unmanaged Components</a>
        </td>
      </tr>
    </tbody></table>

- **[Upgrade Advertising Sales Management From Spring '26 to Summer '26](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_summer_26.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Spring '26, and want to upgrade to Advertising Sales Management Summer '26, complete the steps outlined here.
- **[Upgrade Advertising Sales Management from Winter '26 to Spring '26](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_spring_26.htm&release=264.0.0&type=5)**  
    Advertising Sales Management upgrades automatically from Winter '26 to Spring '26, requiring no manual steps. The system preserves your existing data and configuration settings, and the upgrade causes no service interruption.
- **[Upgrade Advertising Sales Management From Summer '25 to Winter '26](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_winter_26.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Summer '25, and want to upgrade to Advertising Sales Management Winter '26, complete the steps outlined here.
- **[Upgrade Advertising Sales Management From Spring '25 to Summer '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_from_spring_25_to_summer_25.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Spring '25, and want to upgrade to Advertising Sales Management Summer '25, complete the steps outlined here.
- **[Upgrade Advertising Sales Management From Winter '25 to Spring '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_from_winter_25_to_spring_25.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Winter '25, and want to upgrade to Advertising Sales Management Spring '25, complete the steps outlined here.
- **[Upgrade Advertising Sales Management From Summer '24 to Winter '25](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_from_summer_24_to_winter_25.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Summer '24 and want to upgrade to Advertising Sales Management Winter '25, complete the steps outlined here.
- **[Upgrade Advertising Sales Management From Spring '24 to Summer '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_from_spring_24_to_summer_24.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Spring '24 and want to upgrade to Advertising Sales Management Summer '24, complete the steps outlined here.
- **[Upgrade Unmanaged Components for Advertising Sales Management from Winter '24 to Spring '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_unmanaged_components_from_status_resource_files.htm&release=264.0.0&type=5)**  
    From the Spring '24 release and later, all unmanaged components are packaged as separate static resource files within the managed package. Complete these steps to upgrade from Winter '24 to Spring '24.
- **[Upgrade Advertising Sales Management Winter '24 Patch 246.13.900.522 to Winter '24 Patch 246.14.900.522.1](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_winter_24_patch_246-13_to_winter_24_patch_246-14.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Winter '24 Patch 246.13.900.522, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.14.900.522.1 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your source and target orgs.
- **[Upgrade Advertising Sales Management Winter '24 Patch 246.7.900.518 to Winter '24 Patch 246.13.900.522](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_winter_24_patch_246-7_to_winter_24_patch_246-13.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Winter '24 Patch 246.7.900.518, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.13.900.522 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your source and target orgs.
- **[Upgrade From Advertising Sales Management Winter '24 to Winter '24 Patch 246.7.900.518](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_winter24_winter24patch.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Winter '24, and want to upgrade to the Advertising Sales Management Winter '24 Patch 246.7.900.518 release, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Winter '24 and Winter '24 Patch release orgs.
- **[Upgrade From Advertising Sales Management Summer '23 to Winter '24](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_summer23_winter24.htm&release=264.0.0&type=5)**  
    If you're already running Advertising Sales Management Summer '23, and want to upgrade to Advertising Sales Management Winter '24, complete the steps outlined here. Use the Alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Summer '23 and Winter '24 orgs.