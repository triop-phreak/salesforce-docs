---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffe95ab0002e8d0d1a54952c2eba2ef04102e50b777e0f71321ab4fb291ec98a
title: Migrate Unmanaged Components to your Target Org for Advertising Sales Management Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_migrate_unmanaged_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_migrate_unmanaged_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4313e8d1797a5096463aa8866a363cb8c29c3f914da0a231eb8e217a3559202c
description: When you are ready to move the components of Advertising Sales Management from the trial org to a target org, you can start the migration using IDX Workbench.
products:
  - Media
release: "264"
---
# Migrate Unmanaged Components to your Target Org for Advertising Sales Management Upgrade

When you are ready to move the components of Advertising Sales Management from the trial org to a target org, you can start the migration using IDX Workbench.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

- Download the YAML file containing the list of unmanaged components. The YAML file differs according to which version of the Salesforce Industries Communications, Media, and Energy release your target org is running. For the YAML file download link, see [Upgrade Older Releases of Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_overview.htm&release=264.0.0&type=5 "If you are already running Advertising Sales Management on your org, and you want to upgrade from an older release to a newer release, here's how to do that.").
- [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=xcloud.os_install_idx_workbench.htm&type=5&language=en_US). IDX Workbench is a desktop application which enables you to migrate Vlocity DataPacks and Salesforce metadata from one org to another.

1. [Configure IDX for Migration Between Orgs](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&type=5&language=en_US).
    
    While configuring:
    
    - After you select the repository in IDX Workbench, navigate to the repository path.
    - Display hidden files. On a Mac, press **Command + Shift + .**. On a Windows system, click **View** and then select **Hidden Files**.
    - Copy the YAML files you downloaded earlier and paste them into the hidden .**vlocity** folder in the repository.
    - Go back to IDX Workbench and click **Cancel**.
    - Click the **Edit** icon and in Configure Workspace, select the repository.
    - In Project, select the YAML file that shows up in the list.
2. Migrate the components from the source org to the target org.
    
    Migrate the components in the following order:
    
    - Integration Procedures
    - Omnistudio Data Mapper
    - Vlocity Cards
    - CustomLabels
    - Static Resources
    - OrchestrationItemDefinition
    - System
    - Document Template
    - FlexiPages
3. [Set the DecisionMatrix Parameter Value for Your Advertising Sales Management Default Pricing Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_the_decisionmatrix_parameter_value.htm&release=264.0.0&type=5 "Follow these steps to set the value of the DecisionMatrix Parameter in your Default Pricing Plan to false.").