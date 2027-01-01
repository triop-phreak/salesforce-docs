---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9925e3fe75c4ec4bc296b8eb1470fdd00d8ab770f05d5a4978c98c41798c246
title: Update Packaged Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_edit_package_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_edit_package_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64a05bf99660939d8de09273479cfb3a06438110fc7af807ca0c0a530e6be92c
description: To keep your Marketing Cloud Engagement packages working as expected, update them regularly.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update Packaged Items

To keep your Marketing Cloud Engagement packages working as expected, update them regularly.

Before you begin, identify the deployed package you want to update and the package definition associated with it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note There’s no limit to the number of items that you can include in a packaged solution. But each item must be smaller than 5 MB, and the packaged solution can’t exceed 50 MB.

1. Hover over the Platform menu and select **Package Manager**.
2. On the Packaging tab, find the package definition associated with the deployed package.
3. Next to the package definition, click ![Expand Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/expandtoolbar.png) and select **Edit**.
    
    The items previously included in the package are automatically selected.
4. You can add more items or remove existing items.
    
    To view all selected items, click **Show Details**. To return to the grid view, click **Hide Details**.
    
    When you select an item, all its dependencies are included, such as email messages and data extensions.
5. Finish creating the package. You can use the same options that you used in the original package or different options.
6. Click **Download Package**.
    
    If you plan to deploy using the Engagement package manager, download as a ZIP.
    
    To host the file in a secure location and link to it from another package, download the JSON.
7. On the Deployment tab, click **Deploy** to start the deployment process.
8. In the Item Validation and Usage section, use the Action menu to select how to handle updated items.
    
    For each updated item, you can keep the existing version, update to the new version, or keep both items by renaming the new version.
    
    You can update all supported items, except filter data extensions, synchronized data extensions, and data extensions that your business unit doesn’t have permission to update.
    
    If your package contains new items, you can create or skip them.
    
    You can skip items only if they have no required dependencies or if they’re a dependency of an item that has been skipped or reused.
9. Finish deploying the updated package.

#### See Also

- [Permissions for Setting Up Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_permissions_setup.htm&release=264.0.0&type=5 "Review the permissions that enable Setup and admin functionality in Marketing Cloud Engagement.")
- [Package Items for Use in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_package_solution.htm&release=264.0.0&type=5 "Create a packaged solution to contain fully configured journeys, automations, content assets, data extensions, attribute groups, and more.")
- [Deploy Packaged Items](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_packaged_solution.htm&release=264.0.0&type=5 "Marketing Cloud Engagement business units and enterprise accounts support package installations from AppExchange and ZIP.")
- [Package Manager Supported Actions](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_package_manager_supported_actions.htm&release=264.0.0&type=5 "Here are some actions you can take when deploying a packaged solution with Package Manager in Marketing Cloud Engagement.")