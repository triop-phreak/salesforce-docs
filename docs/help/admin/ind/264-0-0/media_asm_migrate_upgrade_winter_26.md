---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 675fd98854fff182ac5079e4c41f2efa432239e9617e13275176b127b27e9989
title: Upgrade Advertising Sales Management From Summer '25 to Winter '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_upgrade_winter_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_winter_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20067ab4de7b773bc439ce4ace289128953bc4ea3e897fc57f3862faeff4e510
description: If you're already running Advertising Sales Management Summer '25, and want to upgrade to Advertising Sales Management Winter '26, complete the steps outlined here.
products:
  - Media
release: "264"
---
# Upgrade Advertising Sales Management From Summer '25 to Winter '26

If you're already running Advertising Sales Management Summer '25, and want to upgrade to Advertising Sales Management Winter '26, complete the steps outlined here.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Carefully review the changes that you deploy to production. Compare your existing files in production with the upgrade files before deploying. Make sure you run these checks to avoid overwriting your customizations with the default upgrade files.

## Upgrade Summary

Upgrading Advertising Sales Management from one version to another requries careful planning. Team members who are assigned to perform the upgrade must have a deep understanding of version control, IDX Workbench, Git, and software development practices. The Advertising Sales Management upgrade process requires that you extract and compare the new upgrade components with your existing, customized components. Git is a great tool for this process. You can utilize the branching and pull request features of Git to directly compare feature changes with your existing customizations. Then, use IDX Workbench to deploy only the changes that you want to deploy to production without overwriting the things that you want to keep.

The media planning grid has been enhanced to gather additional details and for improved localisation support. A set of custom labels have been added for the sfiAdsDataGrid custom Lightning Web Component. When upgrading to Winter '26, make sure to deploy the custom labels. If you use Omnistudio on Managed Packages, the custom labels are available in a static resource named Media\_ASM\_sfdx\_datapacks. For Omnistudio, the custom labels are available in a static resource named Media\_ASM\_OS\_Core\_RT\_sfdx\_datapacks. Here are the list of custom labels introduced in Winter '26:

- sfiAdsSearch
- sfiAdsSelect
- sfiAdsStartDateLabel
- sfiAdsEndDateLabel

Without these custom labels, the media planning grid won't load in Winter '26. After the custom labels are deloyed, ask users who work on the media planning grid to clear their browser cache.

- **[Prepare for the Advertising Sales Management Upgrade](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_winter_26.htm&release=264.0.0&type=5)**  
    Before you upgrade Advertising Sales Management components, prepare your Salesforce org.
- **[Download Advertising Sales Management Static Resource Files for Winter '26](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_winter_26.htm&release=264.0.0&type=5)**  
    Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.
- **[Deploy New and Changed Components in Winter '26](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_winter_26.htm&release=264.0.0&type=5)**  
    Compare changes between your target org and the Winter '26 components, then deploy the changes by using IDX Workbench.

## Prepare for the Advertising Sales Management Upgrade

Before you upgrade Advertising Sales Management components, prepare your Salesforce org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Familiarize yourself with the [Advertising Sales Management Known Issues](https://help.salesforce.com/s/articleView?id=ind.media_advertising_sales_management_known_issues.htm&language=en_US), regarding the use of an older version of Advertising Sales Management on the latest version of the Communications, Media, and Energy managed package.

1. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html), and familiarize yourself with the process to [configure IDX Workbench for deployment between orgs](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&language=en_US).
    
    If you're migrating from an org that was set up by using static resources, follow this documentation. However, if you're upgrading by using static resource files, then set the local repository that you extracted the static files into as the source in IDX Workbench.
    
    Salesforce recommends that you use macOS with the Alpha version of IDX Workbench.
2. Download a Advertising Sales Management Winter '26 YAML file based on whether you use Omnistudio for Managed Packages or Omnistudio:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d37807e199-option" id="d37807e203">Omnistudio for Managed Packages</th><td style="vertical-align:top;" headers="d37807e199-desc d37807e203"><a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/258_upgrade_mp_runtime.project.yaml" target="_blank">YAML file</a></td></tr><tr class=""><th style="vertical-align:top;" headers="d37807e199-option" id="d37807e214">Omnistudio</th><td style="vertical-align:top;" headers="d37807e199-desc d37807e214"><a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/258_upgrade_std_runtime.project.yaml" target="_blank">YAML file</a></td></tr></tbody></table>
    
    The YAMLs contain only components that were updated in this release. No new components were added in the release.

## Download Advertising Sales Management Static Resource Files for Winter '26

Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.

Advertising Sales Management components are built using the capabilities of either Omnistudio for Managed Packages or Omnistudio. Depending on whether you use Omnistudio for Managed Packages or Omnistudio, you must download the relevant static resource file:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37807e275">Omnistudio Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37807e278">Resource Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d37807e281">Static Resource File</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Omnistudio Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37807e275 ">Omnistudio for Managed Packages</td>

                <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37807e278 ">Data packs</td>

                <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d37807e281 ">
                  <ul>
                    <li>Media_ASM_Datapacks</li>

                    <li>Media_ASM_sfdx_datapacks</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Omnistudio Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37807e275 ">Omnistudio</td>

                <td data-label="Resource Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d37807e278 ">Data packs</td>

                <td data-label="Static Resource File" class="slds-cell-wrap" style="vertical-align:top;" headers="d37807e281 ">
                  <ul>
                    <li>Media_ASM_OS_Core_RT_Datapacks</li>

                    <li>Media_ASM_OS_Core_RT_sfdx_datapacks</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

To learn about the differences between Omnistudio and Omnistudio for Managed Packages, see [Differences Between Omnistudio and Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_omnistudio_and_omnistudio_for_vlocity.htm&language=en_US).

1. From **Setup**, in the Quick Find box, enter Static Resources and select it.
2. Based on whether you use Omnistudio for Managed Packages or Omnistudio, click each of the relevant static resources and click **View All** to download the files.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d37807e363-option" id="d37807e367">Omnistudio for Managed Packages</th><td style="vertical-align:top;" headers="d37807e363-desc d37807e367">Media_ASM_Datapacks AND Media_ASM_sfdx_datapacks</td></tr><tr class=""><th style="vertical-align:top;" headers="d37807e363-option" id="d37807e376">Omnistudio</th><td style="vertical-align:top;" headers="d37807e363-desc d37807e376">Media_ASM_OS_Core_RT_Datapacks AND Media_ASM_OS_Core_RT_sfdx_datapacks</td></tr></tbody></table>
3. Extract the contents of the downloaded ZIP files to the vlocity folder under IDX Workbench.

## Deploy New and Changed Components in Winter '26

Compare changes between your target org and the Winter '26 components, then deploy the changes by using IDX Workbench.

To avoid losing important customizations that you made in Advertising Sales Management, identify and select only your intended changes.

1. Launch the IDX Workbench application, and add the IDX\_Workbench folder from your local system as a new repository.
2. Select the new repository as the source.
    
    If you're using an org that's set up with static resources, then you can set that org as the source, and migrate components from the source org to your target org.
3. Set up the org that you want to upgrade to the latest version as the target org.
4. After you select the repository in IDX Workbench, go to the repository path.
5. To show hidden files, on your Mac, press **Command + Shift + .**.
6. Move the YAML file that you downloaded earlier to the hidden .vlocity folder in the repository.
7. Go back to IDX Workbench, and click **Cancel**.
8. Click **Edit** and in Configure Workspace, select the repository.
9. In Project, select the YAML file that shows up in the list, and save your changes.
10. In the left pane of IDX Workbench, select the repository.
11. In Project, select the YAML file that shows up in the list, and save your changes.
12. In the left pane of IDX Workbench, from the filter, select **Hide Dependencies**, and then from Actions, click **Migrate**.
13. Salesforce recommends that you [enable explicit pricing](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_explicit_pricing.htm&language=en_US), for optimized performance.
    
    Skip this step if you've enabled explicit pricing in an earlier release.