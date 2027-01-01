---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df4258ade8d5cdf343410458325596b6e43f27b95e60a6e7b7915a30e7fd7680
title: Manage Marketing Items Across Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_manage_packages_across_environments.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_manage_packages_across_environments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a702210e4a14e1700a6786753cde829c64a67aab1d2783ae1d089762a3654d79
description: Use packaged solutions to deploy best practices and company or industry-specific solutions across your Marketing Cloud Engagement business units. You can create packages containing fully configured journeys, automations, content assets, data extensions, attribute groups, and more. Then keep those items current and version-controlled by updating your packaged solutions across all instances.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Manage Marketing Items Across Business Units

Use packaged solutions to deploy best practices and company or industry-specific solutions across your Marketing Cloud Engagement business units. You can create packages containing fully configured journeys, automations, content assets, data extensions, attribute groups, and more. Then keep those items current and version-controlled by updating your packaged solutions across all instances.

The packaging and deployment process involves these high-level steps.

1. Define your package.
    1. Choose the items that you want to add, such as specific journeys or automations. Dependencies are automatically included.
    2. Define any custom fields in the selected items.
2. Download the packaged solution.
    - If you plan to deploy using the Engagement package manager, download as a ZIP.
    - To host the file in a secure location and link to it from another package, download the JSON.
3. Deploy the packaged solution.
    1. If you have a ZIP file, upload it to Package Manager. Or, if you’re deploying from an installed package, select **Choose Solution Package** and find your package in the list.
    2. You can create a subfolder for the package or use prefixes or suffixes to customize the file names of the items in the package.
    3. If the package contains custom fields, enter the required data.
    4. Choose an action for each item being deployed.
4. After your package is deployed, keep it updated.
    1. Open the original package definition.
    2. Recreate the package.
    3. Redeploy the package using the same name.
    4. When you choose an action for the items being deployed, you can update existing items with the new version.

For more information, review these topics.

- **[Package Items for Use in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_package_solution.htm&release=264.0.0&type=5)**  
    Create a packaged solution to contain fully configured journeys, automations, content assets, data extensions, attribute groups, and more.
- **[Customize Branding in Packaged Items](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_package_manager_customization.htm&release=264.0.0&type=5)**  
    Include custom fields within the items in your packaged solution to enable the user who deploys the package to customize branding. For example, if an asset contains a logo that varies across environments, you can create a custom field where the correct logo is inserted during deployment.
- **[Deploy Packaged Items](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_deploy_packaged_solution.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement business units and enterprise accounts support package installations from AppExchange and ZIP.
- **[Update Packaged Items](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_edit_package_solution.htm&release=264.0.0&type=5)**  
    To keep your Marketing Cloud Engagement packages working as expected, update them regularly.