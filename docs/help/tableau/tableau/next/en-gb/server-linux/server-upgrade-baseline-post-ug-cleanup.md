---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9100193add16b502b08c0baca4533d3f4d89621fb1acac8fe01ded39cb296562
title: Post Upgrade Cleanup
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-gb/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5601a3de1495b86d4b0c58cca2b7efc4971796287c5effc07dd24858103579f9
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Skip to main content](#main-content)

# Post Upgrade Cleanup

As discussed in [How Tableau Server Upgrade Works](https://help.tableau.com/v0.0/server-linux/en-gb/server-upgrade-how-upgrade-works.htm), the Tableau Server upgrade process installs a new version side-by-side with your existing version. Now that upgrade is complete and verified, you can remove the older version of Tableau Server to free up disk space. This is an optional step.

## Uninstall previous version

Use this procedure to free up disk space by uninstalling packages for previous Tableau Server versions after you have upgraded to a newer version of Tableau Server.

1. Look at the environment.bash file to confirm which version of Tableau Server is currently in use. At a command prompt, type:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Determine which versions of the Tableau Server package are installed on your computer.
    
    - On RHEL-like distributions, including CentOS, run the following command:
        
        yum list installed tableau-server"\*"
    - On Ubuntu, run the following command:
        
        apt list --installed tableau-server"\*"
3. Remove the Tableau Server package with your package manager.
    
    - On RHEL-like distributions, including CentOS, run the following command:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - On Ubuntu, run the following commands:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```