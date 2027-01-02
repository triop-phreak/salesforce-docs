---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a1d0412db68c638cb673ebff7fc5a035c57eb5a4d85cbf881e1123d7c0e6409
title: Multi-node Upgrade -- Run Upgrade Script
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/en-gb/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0e8b98df553683d85e7170492ce3fe2be93e5fc2c51f7b9d371f3d72df88028
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Multi-node Upgrade -- Run Upgrade Script

**Important note:** For environments using Active Directory authentication, the account running the upgrade script must be a domain user. This user must also be a member of the local administrators’ group on the initial node. Running the script with a local account that isn’t part of the domain results in an Active Directory communication error.

## Run Upgrade script

1. After you have installed the new version on _every node in the cluster_, run the upgrade script on the initial node. If Tableau Server is running, the script will let you know, and offer to stop it. Tableau Server must be stopped to run the upgrade script.
    
    If the final Setup screen is still open, you can select Automatically launch the upgrade script and a command window will open to run the script. Alternately, you can run the script directly from a command prompt.
    
    **Note:** If the upgrade script fails, details about the failure are displayed in the command window and you can rerun the script to try the upgrade again. The script restarts at the point it failed. This saves time and is a good first step if your upgrade fails. For more information, see [Upgrade fails](https://help.tableau.com/current/server/en-gb/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting).
    
    - To run the upgrade script from the Setup program:
        
        1. Select Automatically launch the upgrade script and click OK:
            
            ![A dialog box that indicates the upgrade of Tableau Server is still in progress.](/tableau/current/en-gb/server/en-gb/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. A command window will open for the script. Because you are logged in as a user with local administrator rights, the script will run using your credentials. If you are prompted, enter your password.
        
        Clicking OK will close the Setup program dialog. If you cleared the option to automatically launch the upgrade script, you will need to run the script manually, from the command line.
    - To run the upgrade script from a command prompt:
        
        1. Open a command prompt as administrator.
            
            You must open a new command window because the Setup program updates the path for the new installation.
        2. Navigate to the scripts directory for the new version you have just installed.
            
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
        
        ![Dropdown menu with the Start Tableau Server option selected.](/tableau/current/en-gb/server/en-gb/Img/tsm-ui-start-server.png)
    - From a command prompt:
        
        1. Open a new command prompt as administrator.
        2. Enter this command:
            
            `tsm start`

Continue to [Verify Tableau Server Upgrade](https://help.tableau.com/current/server/en-gb/server-upgrade-baseline-verify-ug.htm).