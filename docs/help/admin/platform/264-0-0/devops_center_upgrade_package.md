---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cd150fda375953fb6f8c1eab4f43fec0586b0eb3c6cff7488ada4a079904167
title: Upgrade to the Latest DevOps Center Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_upgrade_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9246130605464c67093bfdaf7beddb4d5bc8a4499e915255bad3df05d2da72c7
description: In most cases, you don’t have to do anything to upgrade to the latest version of the DevOps Center. When we release a new package version, we update your org automatically.
products:
  - Salesforce Platform
release: "264"
---
# Upgrade to the Latest DevOps Center Version

In most cases, you don’t have to do anything to upgrade to the latest version of the DevOps Center. When we release a new package version, we update your org automatically.

However, sometimes the push upgrade doesn’t work. If you don’t have the latest version, we recommend that you manually install the package through the DevOps Center Setup page. If a newer version doesn’t exist, the package installer informs you that you already have the latest version.

The first time a project is opened after the new package version has been installed, a migration process runs automatically to update the project data to be compatible with the new version. This migration process requires that the user is a collaborator on the project’s repository.

## Missing Buttons in Page Layouts

Sometimes after an upgrade, some buttons aren’t appearing in some page layouts. These buttons are important when configuring and using DevOps Center. If you find that these buttons are missing, you can easily add them to the affected page layouts.

- View in DevOps Center button in Project layout
- View in DevOps Center button in Work Item layout
- Connect to Repository button in VCS layout

- **[Add View in DevOps Center Button to Project Layout](https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_update_project_layout.htm&release=264.0.0&type=5)**  
    If you upgraded from a previous version of DevOps Center, the View in DevOps Center button doesn’t always show up in the Project page layout. If this navigational button is missing, add it back so you can easily navigate between the Lightning Experience record pages and the DevOps Center app when creating projects. You can alternatively access the DevOps Center app using App Launcher.
- **[Add View in DevOps Center Button to Work Item Layout](https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_update_work_item_layout.htm&release=264.0.0&type=5)**  
    If you upgraded from a previous version of DevOps Center, the View in DevOps Center button doesn’t always show up in the Work Item page layout. If this navigational button is missing, add it back so you can easily navigate between the Lightning Experience record pages and the DevOps Center app when creating work items. You can alternatively access the DevOps Center app using App Launcher.
- **[Add Connect Repository Button to VCS Layout](https://help.salesforce.com/s/articleView?id=platform.devops_center_upgrade_update_vcs_layout.htm&release=264.0.0&type=5)**  
    If you upgraded from a previous version of DevOps Center, the Connect Repository button doesn’t always show up in the Source Control System (VCS) page layout. This button is required when initially setting up a source control system vendor, such as Bitbucket.