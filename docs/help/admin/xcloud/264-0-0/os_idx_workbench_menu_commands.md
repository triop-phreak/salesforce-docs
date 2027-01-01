---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6af5fc9485b9f5aefb928ecdb20882180b20f5348d22f13874f550f14c6592f9
title: IDX Workbench Menu Commands (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_idx_workbench_menu_commands.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_idx_workbench_menu_commands.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 482266a9159e64e01190d1aa956af54d51a475dbbfec5fbfd9978a184a7c5dd1
description: For the managed package runtime, most of the commands in the IDX Workbench menus are like those of any application. For example, Edit > Copy copies the selected text. Commands specific to IDX Workbench are listed here.
products:
  - Omnistudio
release: "264"
---
# IDX Workbench Menu Commands (Managed Package)

For the managed package runtime, most of the commands in the IDX Workbench menus are like those of any application. For example, **Edit** | **Copy** copies the selected text. Commands specific to IDX Workbench are listed here.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **Repository** | **Settings** — Lets you open the Repository Settings window for the current repository without having to open the Configure Workspace window first. Includes the following settings:
    
    - **Expansion Path** — Determines the subfolder of the repository folder in which DataPacks are stored.
    - **Additional DataPack Query Filters** — Filters objects of the specified type in all projects that use the repository. Click **Add New Filter** to add as many filters as you need.
        
        For example, setting **DataPack Type** to **Product2** and **Additional Query Filter** to `RecordTypeId != null` excludes non-Vlocity products.
- **Project** | **Edit Project Details** — Lets you open the Edit Project window for the current project without having to open the Configure Workspace window first.
- **Jobs** | **Ensure Global Keys in Source** — Iterates over the data in the Source org and makes sure that every record that needs it has a Global Key value.
- **View** | **Reload** — Reloads the IDX Workbench application.
- **View** | **Force Reload** — Forces a reload of the IDX Workbench application.
- **View** | **Toggle Developer Tools** — Displays or hides a development environment.
- **Debug** | **Open Logs** — Opens the IDX Workbench log file.
    
    It is very important to include log data when submitting a Vlocity Support Case.
- **Debug** | **Reset Repository Data** — Resets the IDX Workbench configuration as if it were newly installed. This clears all projects. However, it doesn't delete project folders.
    
    You can restore a project in the Configure Workspace dialog by selecting **New Repository** and referencing the existing **Repository Folder** for the project.