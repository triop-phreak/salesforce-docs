---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18efe1d33aef05d175eb471dc7bd6bb172fd57831c2fa21e936db19d054b8473
title: Multi-node Upgrade -- Run Upgrade Script
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/en-us/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec01542259931da665d23e1291973862d9cdf2d2082eaac2711c332d5c9d17fa
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Multi-node Upgrade -- Run Upgrade Script

**Important note:** For environments using Active Directory authentication, the account running the upgrade script must be a domain user. This user must also be a member of the local administrators group on the initial node. Running the script with a local account that isn't part of the domain results in an Active Directory communication error.

## Run Upgrade script

1. After you have installed the new version on _every node in the cluster_, run the upgrade script on the initial node. If Tableau Server is running, the script will let you know, and offer to stop it. Tableau Server must be stopped to run the upgrade script.
    
    If the final Setup screen is still open, you can select Automatically launch the upgrade script and a command window will open to run the script. Alternately, you can run the script directly from a command prompt.
    
    **Note:** If the upgrade script fails, details about the failure display in the command window and you can rerun the script to try the upgrade again. The script restarts at the point it failed. This saves time and is a good first step if your upgrade fails. For more information, see [Upgrade fails](https://help.tableau.com/current/server/en-us/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting) .
    
    - To run the upgrade script from the Setup program:
        
        1. Select Automatically launch the upgrade script and click OK:
            
            ![A dialog box that indicates the upgrade of Tableau Server is still in progress.](/tableau/current/en-us/server/en-us/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. A command window will open for the script. Because you are logged in as a user with local administrator rights, the script will run using your credentials. If you are prompted, enter your password.
        
        Clicking OK will close the Setup program dialog. If you cleared the option to automatically launch the upgrade script, you will need to run the script manually, from the command line.
    - To run the upgrade script from a command prompt:
        
        1. Open a command prompt as administrator.
            
            You must open a new command window because the Setup program updates the path for the new installation.
        2. Navigate to the scripts directory for the new version you just installed.
            
            By default:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Run the upgrade script:
            
            `upgrade-tsm`
            
            Because you are logged in as a user with local administrator rights, the script will run using your credentials. If you are prompted, enter your password. You can specify a different user and password using the `--username` and `--password` options.
            
            To see all options for the upgrade-tsm script, use the `-h` option:
            
            `upgrade-tsm -h`
        
        The upgrade script will take some time to complete.
2. When the upgrade script completes, start Tableau Server. You can do this from the TSM web UI or from a command prompt:
    
    - In TSM, click Tableau Server is stopped, and Start Tableau Server:
        
        ![Dropdown menu with the Start Tableau Server option selected.](/tableau/current/en-us/server/en-us/Img/tsm-ui-start-server.png)
    - From a command prompt:
        
        1. Open a new command prompt as administrator.
        2. Enter this command:
            
            `tsm start`

Continue to [Verify Tableau Server Upgrade](https://help.tableau.com/current/server/en-us/server-upgrade-baseline-verify-ug.htm).