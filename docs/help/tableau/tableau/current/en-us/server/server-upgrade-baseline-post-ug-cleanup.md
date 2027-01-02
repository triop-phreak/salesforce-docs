---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b18f80599b86deafbe054f47a7aecf45ade5eecbe1936f8f16ce21cc1f94423d
title: Post Upgrade Cleanup
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server/en-us/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95b39e43a1f5f0f83a3f64c2395d2a27a60603518a1c092f20290783a2d0da43
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Skip to main content](#main-content)

# Post Upgrade Cleanup

As discussed in [How Tableau Server Upgrade Works](https://help.tableau.com/current/server/en-us/server-upgrade-how-upgrade-works.htm), the Tableau Server upgrade process installs a new version side-by-side with your existing version. Now that upgrade is complete and verified, you can remove the older version of Tableau Server to free up disk space. This is an optional step.

## Uninstall previous version

To uninstall a version of Tableau Server:

1. Open Control Panel, click Uninstall a program, and locate the version you want to uninstall.
    
    Be sure you select the correct version to uninstall:
    
    - Uninstalling previous versions of Tableau Server does not impact the running version and simply removes unnecessary files from those previous versions.
    - **Do not** uninstall the current, running version. Uninstalling the current, running version of Tableau Server stops server and removes server-specific files and folders, but may leave some elements behind. Uninstalling does not create a backup of your repository data.
2. With the Tableau Server version selected, click Uninstall.

## Delete 'Tableau Server' folders from `\packages` directory

After an upgrade, you will see multiple versions of Tableau Server folders in the \\packages folder. When the upgrade is completed successfully, you can delete the folders related to the older version you upgraded from. You can identify these by the version code in the folder name. For example, `scripts.<version_code>`. For more information about version codes, see [View Server Version](https://help.tableau.com/current/server/en-us/version_server_view.htm).