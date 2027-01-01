---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b192e490295c467eaac5f25da3bfe3e4b83d07b9cb97b5ffa78ae6fb5f515b70
title: Upgrade Advertising Sales Management From Spring '26 to Summer '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_upgrade_summer_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_summer_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f27170adc173491d75ed8eccfcada25cd36eaebb184adecf7978424a1b2a4623
description: If you're already running Advertising Sales Management Spring '26, and want to upgrade to Advertising Sales Management Summer '26, complete the steps outlined here.
products:
  - Media
release: "264"
---
# Upgrade Advertising Sales Management From Spring '26 to Summer '26

If you're already running Advertising Sales Management Spring '26, and want to upgrade to Advertising Sales Management Summer '26, complete the steps outlined here.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

This release contains no new features or enhancements to existing features in Advertising Sales Management.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important Carefully review the changes that you deploy to production. Compare your existing files in production with the upgrade files before deploying. Make sure you run these checks to avoid overwriting your customizations with the default upgrade files.

## Upgrade Summary

Upgrading Advertising Sales Management from one version to another requries careful planning. Team members who are assigned to perform the upgrade must have a deep understanding of version control, IDX Workbench, Git, and software development practices. The Advertising Sales Management upgrade process requires that you extract and compare the new upgrade components with your existing, customized components. Git is a great tool for this process. You can utilize the branching and pull request features of Git to directly compare feature changes with your existing customizations. Then, use IDX Workbench to deploy only the changes that you want to deploy to production without overwriting the things that you want to keep.

- **[Prepare for the Advertising Sales Management Upgrade](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_summer_26_prepare.htm&release=264.0.0&type=5)**  
    Before you upgrade Advertising Sales Management components, prepare your Salesforce org.
- **[Download Advertising Sales Management Static Resource Files for Summer '26](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_download_static_resource_files_summer_26.htm&release=264.0.0&type=5)**  
    Download and reorganize the static resource files into folders before you use IDX Workbench to deploy the Advertising Sales Management components to your target org.
- **[Deploy New and Changed Components in Summer '26](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_summer_26_install.htm&release=264.0.0&type=5)**  
    Compare changes between your target org and the Summer '26 components, then deploy the changes by using IDX Workbench.