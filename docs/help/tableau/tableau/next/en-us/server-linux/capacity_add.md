---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de9b1293bfeb3d19bba0f5813a79bdf7919a970793c8a41ca0c99c80eb660526
title: Add Capacity to Tableau Server
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/capacity_add.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0df35891c8b31a90d4f671891d6812b0e7c4fe1b5032210c603f87e37b1bd5f
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Skip to main content](#main-content)

# Add Capacity to Tableau Server

You may need to add capacity to your Tableau Server installation to allow you to increase the number of users (if you have a user-based license) or the number of cores (if you have a core-based license).

Tableau will provide you with a new product key that adds capacity to your existing Tableau Server installation. You need to activate this key and use it together with your existing product key(s) to get the combined capacity you are licensed for. Each feature (e.g., "Data Management") and license type (e.g., "Explorer") requires a key. For more information about the relationship between keys and licenses, see [tsm licenses list](https://help.tableau.com/v0.0/server-linux/en-us/cli_licenses_tsm.htm#TSMLicenseList).

Follow the steps below to add a product key to Tableau Server.

If your Tableau Server is not connected to the internet, then you must perform an offline activation. See [Activate Tableau Server Offline](https://help.tableau.com/v0.0/server-linux/en-us/activate_off.htm).

**Note:** If you have upgraded to Tableau Server version 2021.1 or later, you no longer need to restart Tableau Server when you add capacity. For more information, see [Zero Downtime Licensing](https://help.tableau.com/v0.0/server-linux/en-us/license_zero_downtime.htm).

1. Open TSM in a browser:
    
    `https://<tsm-computer-name>:8850`
2. Click Licensing on the Configuration tab and click Activate License:
    
    ![Licensing configuration page that displays a list of Tableau Server licenses and their expiration dates.](/tableau/next/en-us/server-linux/en-us/Img/licensing.png)
3. Enter or paste your new product key and click **Activate**:
    
    ![License activation popup with a field for entering a 20-digit Tableau Server product key.](/tableau/next/en-us/server-linux/en-us/Img/license-activate02_tsm.png)
4. After activating the license, you may be prompted to register with Tableau. On the Register page, enter your information into the fields and click Register.
    
    ![Registration step of Tableau Server activation wizard, with required fields for populating contact information, company information, and regional details.](/tableau/next/en-us/server-linux/en-us/Img/install_02_register.png)

1. Copy the product key to your computer.
2. Run the following command:
    
    `tsm licenses activate --license-key <license key>`
3. After activating the license, you may need to register Tableau Server. To do this, create a registration file and then pass it as an option with the `tsm register` command.

1. Generate a template that you can edit by running the following command:
    
    `tsm register --template > /path/to/<registration_file>.json`
2. Edit the template file to create your completed registration file.
    
    Here is an example of a registration file in the required format:
    
    {
     "zip" : "97403",
     "country" : "USA",
     "city" : "Springfield",
     "last\_name" : "Simpson",
     "industry" : "Energy",
     "eula" : "yes",
     "title" : "Safety Inspection Engineer",
     "phone" : "5558675309",
     "company" : "Example",
     "state" : "OR",
     "department" : "Engineering",
     "first\_name" : "Homer",
     "email" : "homer@example.com"
    }
3. After saving changes to the file, pass it with the `--file` option to register Tableau Server:
    
    `tsm register --file /path/to/<registration_file>.json`
    
    For example:
    
    `tsm register --file /usr/share/tableau-reg-file.json`