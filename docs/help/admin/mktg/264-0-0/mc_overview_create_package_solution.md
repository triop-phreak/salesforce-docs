---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86257b1ba692738895894acfb18d6f52bfa66c5ab4a374927b5738dfbaa88a9b
title: Package Items for Use in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_create_package_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_package_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a415f5d002299c7d7552f70a33b6a4a23220c12c946a4bdd01dfd239192430b
description: Create a packaged solution to contain fully configured journeys, automations, content assets, data extensions, attribute groups, and more.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Package Items for Use in Marketing Cloud Engagement

Create a packaged solution to contain fully configured journeys, automations, content assets, data extensions, attribute groups, and more.

Before you begin, identify which items you want to package. Dependencies are packaged automatically.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note There’s no limit to the number of items that you can include in a packaged solution. But each item must be smaller than 5 MB, and the packaged solution can’t exceed 50 MB.

1. Hover over the Platform menu, and select **Package Manager**.
2. On the Packaging tab, click **Create** and select **New Definition** or **From Existing**.
3. Select the items to include in the package. You can select any combination of supported objects.
    
    The selection view defaults to journeys, but you can click the tabs to view other objects.
    
    To view all selected items, click **Show Details**. To return to the grid view, click **Hide Details**.
    
    When you select an item, all its associated items are also included, such as email messages and data extensions.
4. Click **Save & Continue**.
    
    The number of items and dependencies packaged appears in the screen header.
5. To create items in the root folders of each app when you deploy the package rather than in the same folder structure of the source, deselect **Preserve Folder Structure**.
6. Click **Package Items**.
7. Review the items included and resolve any issues.
8. Click **Next**.
9. If the package includes customizable assets, such as personalization strings, logos, or names, configure and save the defaults and parameters.
10. Click **Download Package**.
    
    If you plan to deploy using the Engagement package manager, download as a ZIP.
    
    To host the file in a secure location and link to it from another package, download the JSON.

To update the package, use the same package definition to create a package containing updated versions of all items and deploy it.

#### See Also

- [Permissions for Setting Up Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_permissions_setup.htm&release=264.0.0&type=5 "Review the permissions that enable Setup and admin functionality in Marketing Cloud Engagement.")
- [Customize Branding in Packaged Items](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_package_manager_customization.htm&release=264.0.0&type=5 "Include custom fields within the items in your packaged solution to enable the user who deploys the package to customize branding. For example, if an asset contains a logo that varies across environments, you can create a custom field where the correct logo is inserted during deployment.")
- [Deploy Packaged Items](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_packaged_solution.htm&release=264.0.0&type=5 "Marketing Cloud Engagement business units and enterprise accounts support package installations from AppExchange and ZIP.")
- [Update Packaged Items](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_edit_package_solution.htm&release=264.0.0&type=5 "To keep your Marketing Cloud Engagement packages working as expected, update them regularly.")