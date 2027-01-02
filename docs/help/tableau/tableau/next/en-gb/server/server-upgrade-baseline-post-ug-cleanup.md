---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94d764f5294c03e0d840adb03a1edce8ffbef48983c609fda43bdd46a0679b13
title: Post Upgrade Cleanup
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8badaef3bfbdb43a42f4baeb1c5b271881ce40073853129d32dcb257a735a646
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Skip to main content](#main-content)

# Post Upgrade Cleanup

As discussed in [How Tableau Server Upgrade Works](https://help.tableau.com/v0.0/server/en-gb/server-upgrade-how-upgrade-works.htm), the Tableau Server upgrade process installs a new version side-by-side with your existing version. Now that upgrade is complete and verified, you can remove the older version of Tableau Server to free up disk space. This is an optional step.

## Uninstall previous version

To uninstall a version of Tableau Server:

1. Open Control Panel, click Uninstall a program, and locate the version you want to uninstall.
    
    Be sure you select the correct version to uninstall:
    
    - Uninstalling previous versions of Tableau Server does not affect the running version and simply removes unnecessary files from those previous versions.
    - **Do not** uninstall the current, running version. Uninstalling the current, running version of Tableau Server stops server and removes server-specific files and folders, but may leave some elements behind. Uninstalling does not create a backup of your repository data.
2. With the Tableau Server version selected, click Uninstall.

## Delete 'Tableau Server' folders from `\packages` directory

After an upgrade, you will see multiple versions of Tableau Server folders in the \\packages folder. When the upgrade is completed successfully, you can delete the folders related to the older version you upgraded from. You can identify these by the version code in the folder name. For example, `scripts.<version_code>`. For more information about version codes, see [View Server Version](https://help.tableau.com/v0.0/server/en-gb/version_server_view.htm).