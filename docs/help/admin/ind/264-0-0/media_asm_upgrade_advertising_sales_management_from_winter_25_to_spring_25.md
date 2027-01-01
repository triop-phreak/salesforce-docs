---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc9b79bc11012c58eb23f4887e6592f426712a37c844866904677f1bdac805ff
title: Upgrade Advertising Sales Management From Winter '25 to Spring '25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_advertising_sales_management_from_winter_25_to_spring_25.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_advertising_sales_management_from_winter_25_to_spring_25.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91c8215082d6729a99f7f0f377a40b51d84c9cbc73390f302c7baeb95adb24df
description: If you're already running Advertising Sales Management Winter '25, and want to upgrade to Advertising Sales Management Spring '25, complete the steps outlined here.
products:
  - Media
release: "264"
---
# Upgrade Advertising Sales Management From Winter '25 to Spring '25

If you're already running Advertising Sales Management Winter '25, and want to upgrade to Advertising Sales Management Spring '25, complete the steps outlined here.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

This release contains no new features or enhancements to existing features in Advertising Sales Management.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Carefully review the changes that you deploy to production. Compare your existing files in production with the upgrade files before deploying. Make sure you run these checks to avoid overwriting your customizations with the default upgrade files.

## Upgrade Summary

Upgrading Advertising Sales Management from one version to another requries careful planning. Team members who are assigned to perform the upgrade must have a deep understanding of version control, IDX Workbench, Git, and software development practices. The Advertising Sales Management upgrade process requires that you extract and compare the new upgrade components with your existing, customized components. Git is a great tool for this process. You can utilize the branching and pull request features of Git to directly compare feature changes with your existing customizations. Then, use IDX Workbench to deploy only the changes that you want to deploy to production without overwriting the things that you want to keep.

## Prepare for the Advertising Sales Management Upgrade

Before you upgrade Advertising Sales Management components, prepare your Salesforce org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Familiarize yourself with the [Advertising Sales Management Known Issues](https://help.salesforce.com/s/articleView?id=ind.media_advertising_sales_management_known_issues.htm&language=en_US), regarding the use of an older version of Advertising Sales Management on the latest version of the Communications, Media, and Energy managed package.

1. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html), and familiarize yourself with the process to [configure IDX Workbench for deployment between orgs](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&type=5&language=en_US).
    
    If you're migrating from an org that was set up by using static resources, follow this documentation. However, if you're upgrading by using static resource files, then set the local repository that you extracted the static files into as the source in IDX Workbench.
    
    Salesforce recommends that you use macOS with the Alpha version of IDX Workbench.
2. Download the [Advertising Sales Management Winter '25 to Spring '25 Upgrade YAML file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg00000263Bl/0JMMu2Kqws8H6RO5ECHubsxspnfaZhsv2mEfc7zqmLM) that contains the list of all Advertising Sales Management core components for this release.
    
    The YAML file lists all the Advertising Sales Management core components that are either new or were changed in this release.

## Download Advertising Sales Management Static Resource Files for Spring '25

Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From **Setup**, in the Quick Find box, enter Static Resources and select it.
2. Click the **Media\_ASM\_Datapacks** static resource file and click **View File** to download the file.
3. Extract the contents of the Media\_ASM\_Datapacks ZIP file to the vlocity folder under IDX Workbench.

## Deploy New and Changed Components in Spring '25

Compare changes between your target org and the Spring '25 components, then deploy the changes by using IDX Workbench.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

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