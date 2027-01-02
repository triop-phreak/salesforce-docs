---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 904a8e968484f9d74c0058abe8ef587dc72ec6ee06018dcf97bbc8e33cecb68e
title: Post Upgrade Cleanup
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server/en-us/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ead44beb7c40b2224cda00ed67df2bcb6a4005ab443513e83d9e577334cb1f26
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Skip to main content](#main-content)

# Post Upgrade Cleanup

As discussed in [How Tableau Server Upgrade Works](https://help.tableau.com/v0.0/server/en-us/server-upgrade-how-upgrade-works.htm), the Tableau Server upgrade process installs a new version side-by-side with your existing version. Now that upgrade is complete and verified, you can remove the older version of Tableau Server to free up disk space. This is an optional step.

## Uninstall previous version

To uninstall a version of Tableau Server:

1. Open Control Panel, click Uninstall a program, and locate the version you want to uninstall.
    
    Be sure you select the correct version to uninstall:
    
    - Uninstalling previous versions of Tableau Server does not impact the running version and simply removes unnecessary files from those previous versions.
    - **Do not** uninstall the current, running version. Uninstalling the current, running version of Tableau Server stops server and removes server-specific files and folders, but may leave some elements behind. Uninstalling does not create a backup of your repository data.
2. With the Tableau Server version selected, click Uninstall.

## Delete 'Tableau Server' folders from `\packages` directory

After an upgrade, you will see multiple versions of Tableau Server folders in the \\packages folder. When the upgrade is completed successfully, you can delete the folders related to the older version you upgraded from. You can identify these by the version code in the folder name. For example, `scripts.<version_code>`. For more information about version codes, see [View Server Version](https://help.tableau.com/v0.0/server/en-us/version_server_view.htm).