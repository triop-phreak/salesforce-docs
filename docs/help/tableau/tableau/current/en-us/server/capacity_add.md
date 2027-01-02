---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5258d9a830e0bd26198317c31d0028ed0ca02523aa4e7a39de6618119872ff8d
title: Add Capacity to Tableau Server
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/en-us/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c130731b7ebe5af26215d1b13411689204ab83aa5db3e75fd981f19516ed2d1
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Skip to main content](#main-content)

# Add Capacity to Tableau Server

You may need to add capacity to your Tableau Server installation to allow you to increase the number of users (if you have a user-based license) or the number of cores (if you have a core-based license).

Tableau will provide you with a new product key that adds capacity to your existing Tableau Server installation. You need to activate this key and use it together with your existing product key(s) to get the combined capacity you are licensed for. Each feature (e.g., "Data Management") and license type (e.g., "Explorer") requires a key. For more information about the relationship between keys and licenses, see [tsm licenses list](https://help.tableau.com/current/server/en-us/cli_licenses_tsm.htm#TSMLicenseList).

Follow the steps below to add a product key to Tableau Server.

If your Tableau Server is not connected to the internet, then you must perform an offline activation. See [Activate Tableau Server Offline](https://help.tableau.com/current/server/en-us/activate_off.htm).

**Note:** If you have upgraded to Tableau Server version 2021.1 or later, you no longer need to restart Tableau Server when you add capacity. For more information, see [Zero Downtime Licensing](https://help.tableau.com/current/server/en-us/license_zero_downtime.htm).

1. If the computer where you are running Tableau Server has been configured to connect to the internet through a forward proxy, follow the procedure in the topic, [Configure Product Key Operations with Forward Proxy](https://help.tableau.com/current/server/en-us/activate_proxy.htm), before continuing.
2. Open TSM in a browser:
    
    `https://<tsm-computer-name>:8850`
3. Click Licensing on the Configuration tab and click Activate License:
    
    ![Licensing configuration page that displays a list of Tableau Server licenses and their expiration dates.](/tableau/current/en-us/server/en-us/Img/licensing.png)
4. Enter or paste your new product key and click **Activate**:
    
    ![License activation popup with a field for entering a 20-digit Tableau Server product key.](/tableau/current/en-us/server/en-us/Img/license-activate02_tsm.png)
5. After activating the license, you may be prompted to register with Tableau. On the Register page, enter your information into the fields and click Register.
    
    ![Registration step of Tableau Server activation wizard, with required fields for populating contact information, company information, and regional details.](/tableau/current/en-us/server/en-us/Img/install_02_register.png)

1. If the computer where you are running Tableau Server has been configured to connect to the internet through a forward proxy, follow the procedure in the topic, [Configure Product Key Operations with Forward Proxy](https://help.tableau.com/current/server/en-us/activate_proxy.htm), before continuing.
2. Copy the product key to your computer.
3. Run the following command:
    
    `tsm licenses activate --license-key <license key>`
4. After activating the license, you may need to register Tableau Server. To do this, create a registration file and then pass it as an option with the `tsm register` command.
    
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
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`