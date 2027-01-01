---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 415135b8999ad605605cdb106702885e6038c0d67c06b0c8ac3cf1f179a458fb
title: Upgrade Advertising Sales Management Self-Care from Summer '22 to Winter '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_selfcare_238_to_240.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_238_to_240.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb3141cd686b0b10d2c4986d358ff5ecb64e95fa9f79a305a082db5fb293619a
description: If you're already running Advertising Sales Management Self-Care Summer '22 and want to upgrade to Advertising Sales Management Winter '23, complete the steps outlined here. Use the alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Summer '22 and Winter '23 orgs.
products:
  - Media
release: "264"
---
# Upgrade Advertising Sales Management Self-Care from Summer '22 to Winter '23

If you're already running Advertising Sales Management Self-Care Summer '22 and want to upgrade to Advertising Sales Management Winter '23, complete the steps outlined here. Use the alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Summer '22 and Winter '23 orgs.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before you begin, complete the following steps.

- Ensure that you have the required Permission Sets and Licenses. For more information, see [Media Cloud Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.comms_t_mediaentertainment_permission_set_licenses_247865.htm&language=en_US).
- [Upgrade Communications, Media, and Energy Applications Package to Winter '23](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_cme_parent_winter_23.htm&type=5&language=en_US).
- Download and install the [alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html). For more information, see [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=ind.energy_install_idx_workbench.htm&language=en_US).
- Take a backup of any customized or modified Advertising Sales Management components in your source org. You may choose to either retrofit your modified core components to your upgraded org, or continue using the out-of-the-box core components provided with the upgraded org.

After you have completed the prerequisite steps in your org, complete the following steps to upgrade your Advertising Sales Management Self-Care from the Summer '22 to the Winter '23 release.

## Migrate Unmanaged Components to Your Target Org

When you are ready to move the additional components for the latest release of Advertising Sales Management from the trial org to a target org, you can start the migration using IDX workbench.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Download [the YAML file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000002JUO/.7zdPAaHmutp2pRqEVaSpV62x.xETOODwfigDAVTW_U) listing the additional components for the latest release of Advertising Sales Management.

1. Install IDX Workbench.
    
    IDX Workbench is a desktop application that enables you to migrate Vlocity DataPacks and Salesforce metadata from one org to another.
2. Configure IDX Workbench for migration between orgs.
    
    While configuring:
    
    - After you select the repository in IDX Workbench, navigate to the repository path.
    - Display hidden files. On a Mac, press **Command + Shift + .**. On a Windows system, click **View** and then select **Hidden Files**.
    - Copy the YAML file you downloaded earlier and paste them into the hidden **.vlocity** folder in the repository.
    - Go back to IDX Workbench and click Cancel.
    - Click the **Edit** icon and in Configure Workspace, select the repository.
    - In **Project**, select the YAML file that shows up in the list.
3. Migrate the components from the source org to the target org in the following order:
    
    - Integration Procedures
    - Omnistudio Data Mapper
    - Vlocity Cards
    - CustomLabels
    - Static Resources
    - OrchestrationItemDefinition
    - System
    - Document Template
    - FlexiPages
4. [Upgrade Advertising Sales Management Self-Care from Summer '22 to Winter '23](https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_238_to_240.htm&release=264.0.0&type=5 "If you're already running Advertising Sales Management Self-Care Summer '22 and want to upgrade to Advertising Sales Management Winter '23, complete the steps outlined here. Use the alpha version of IDX Workbench to identify out-of-the-box unmanaged components to view the differences between your Summer '22 and Winter '23 orgs.")

## Activate Custom Lightning Web Components and FlexCards

As part of migrating your Advertising Sales Management org, you must change the prefix of the OmniScript in the input parameters used in FlexCards and Lightning Web Components, and check the order in which input parameters are passed.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. In the App Launcher, search for FlexCards and click **OmniStudio FlexCards**.
2. Deactivate and activate the migrated FlexCards to ensure that the Lightning Web Components are activated.

## Set the DefaultMatrix Parameter Value for your Default Pricing Plan

Follow these steps to set the value of the DecisionMatrix Parameter in your Default Pricing Plan to false.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Use the App Launcher to navigate to the **Vlocity Product Console**.
2. Click the search icon next to **Pricing Plan** under the Pricing section.
3. Enter Default in the search bar, and click **Default Pricing Plan**.
4. In the left pane, click **Pricing Plan Steps**.
5. Click the edit icon corresponding to AdSalesAttributePricing.
6. In the Parameters field, edit the value of DecisionMatrix to false.