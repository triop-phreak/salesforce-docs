---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e9d6a4587b1f338c4320124878a654eaf23dfd3651c9129d773cc91039e55a1
title: Deploy or Upgrade Advertising Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_set_up_advertising_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_advertising_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd0a81eb79c0323a71f27b45f810d3da9d4fbc846b44acfcba75308aa4be88f2
description: Deploy Advertising Sales Management components, configure user permissions, and customize the application for your ad sales program.
products:
  - Media
release: "264"
---
# Deploy or Upgrade Advertising Sales Management (Managed Package)

Deploy Advertising Sales Management components, configure user permissions, and customize the application for your ad sales program.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

## Deployment Summary

The components for Advertising Sales Management come packaged in zip files stored in the static resources section of your Salesforce org.

However, these components aren't ready to use until you download the zip files, extract them, and then deploy the extracted components to the correct locations in your Salesforce org. You will use a desktop tool called IDX Workbench to perform the deployment.

After you've deployed the Advertising Sales Management components, there are a number of follow up tasks to complete such as activating OmniScripts and FlexCards, assigning page layouts, deploying sample data for testing, and more.

For best results, you'll want the appropriate team in charge of this process. Assign the deployment tasks to system administrators, developers, or Salesforce consulting partners who are comfortable with:

- Connecting a desktop application to Salesforce (IDX Workbench in this case).
- Migrating Salesforce components with IDX Workbench.
- Troubleshooting component deployment errors.
- Creating and running Apex classes in the Developer Console.
- Communications, Media, and Energy & Utilities managed package administration.
- OmniStudio administration.

Complete deployment may require additional set up and testing before you're ready to launch your ad sales program. Salesforce recommends that you plan ample time for testing, iteration, and troubleshooting prior to your go-live.

## Upgrade Summary

Upgrading Advertising Sales Management from one version to another requires careful planning. Team members who are assigned to perform the upgrade must have a deep understanding of version control, IDX Workbench, Git, and software development practices.

The Advertising Sales Management upgrade process requires that you extract and compare the new upgrade components with your existing, customized components. Git is a great tool for doing this. You can utilize the branching and pull request features of Git to directly compare new feature changes with your existing customizations. Then, using IDX Workbench, you can deploy only the changes you want to production without overwriting the things you want to keep.

- **[Deploy Advertising Sales Management Winter '27](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_winter_27.htm&release=264.0.0&type=5)**  
    If you're a new customer deploying Advertising Sales Management Winter '27, complete these steps.
- **[Deploy Older Releases of Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_overview.htm&release=264.0.0&type=5)**  
    Perform a fresh deployment of an older version of Advertising Sales Management.
- **[Configure Permissions for Advertising Sales Management Users](https://help.salesforce.com/s/articleView?id=ind.media_asm_personas_and_required_permission_sets.htm&release=264.0.0&type=5)**  
    Administrators, Sales Representatives. Ad Operations, and Media Planners are common types of Advertising Sales Management users. Learn about the recommended permissions for these users.
- **[Upgrade Advertising Sales Management from Summer '26 to Winter '27](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_winter_27.htm&release=264.0.0&type=5)**  
    Advertising Sales Management upgrades automatically from Summer '26 to Winter '27, requiring no manual steps. Your existing data and configuration settings are preserved, and the upgrade causes no service interruption.
- **[Upgrade Older Releases of Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_overview.htm&release=264.0.0&type=5)**  
    If you are already running Advertising Sales Management on your org, and you want to upgrade from an older release to a newer release, here's how to do that.
- **[Deploy and Upgrade Task Reference for Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_migration_tasks.htm&release=264.0.0&type=5)**  
    The deployment or upgrade tasks you perform for Advertising Sales Management depend on the version of your target org.
- **[Troubleshoot Advertising Sales Management Deployment Errors](https://help.salesforce.com/s/articleView?id=ind.media_asm_troubleshooting_scenarios_and_workarounds.htm&release=264.0.0&type=5)**  
    Here are some common troubleshooting scenarios that can occur while deploying Advertising Sales Management to your target org.