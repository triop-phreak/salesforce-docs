---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e4f3e3e180906f23f02d7beb9f4dd19f9afdcf4e21896b6dd1e3b85eac8ee4e
title: Activate and Register Tableau Server
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/activate.md
canonical_url: https://help.tableau.com/current/server/en-us/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 132853da28a966815cdc82b2bcd313fd487acce68e56b2f964d8609f75d0c283
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[Skip to main content](#main-content)

# Activate and Register Tableau Server

Before you can use Tableau Server, you must activate and register it.

Tableau Server requires at least one product key that both activates the server and specifies the number of license levels you can assign to users. You can access your product keys from the [Customer Portal](https://customer.tableau.com/).

If you need to activate Tableau Server on a computer that is offline, see [Activate Tableau Server Offline](https://help.tableau.com/current/server/en-us/activate_off.htm). If you need to activate additional product keys to add capacity to an existing Tableau Server installation, see [Add Capacity to Tableau Server](https://help.tableau.com/current/server/en-us/capacity_add.htm).

## Prerequisite

Before proceeding with the procedures in this topic, complete the following prerequisites as outlined in [Install and Configure Tableau Server](https://help.tableau.com/current/server/en-us/install_config_top.htm):

- [Install TSM](https://help.tableau.com/current/server/en-us/setup.htm)
- TSM uses port 8850. If you are running a local firewall, open port 8850.
- [Configure Product Key Operations with Forward Proxy](https://help.tableau.com/current/server/en-us/activate_proxy.htm)

1. If the computer where you are installing Tableau Server has been configured to connect to the internet through a forward proxy, follow the procedure in the topic, [Configure Product Key Operations with Forward Proxy](https://help.tableau.com/current/server/en-us/activate_proxy.htm), before continuing.
2. [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-us/sign_in_tsm.htm).
    
    The account you use must have administrative privileges on the computer where TSM is installed.
3. On the **Activate** page, Enter or paste your product key and click **Activate Product Key**.
    
    **Note:** In versions prior to 2023.3.0 an option to activate a trial license displays. This option was retired (removed) starting version 2023.3.0. To learn about options for trying Tableau Server, contact your account representative.
    
    After your product key is activated, it appears under **Activated Product Keys**.
    
    ![A Tableau Server activation screen, featuring a field for the 20-character license product key entry.](/tableau/current/en-us/server/en-us/Img/install_01_activate.png)
4. To activate another product key, type over they key you just entered to add the new product key, and then click Activate Product Key. After your product key is activated, it appears under Activated Product Keys. Continue adding product keys in this manner until you're done.
5. When you're finished activating product keys, click Next.
    
    **Note:** If the product keys you have activated don't have the necessary capacity, such as not enough cores or only a Viewer role product key, Tableau Services Manager displays the Insufficient licenses applied dialog box. Click Activate Another Product Key to add another product key and increase capacity on your Tableau Server installation.
    
    ![A notification that the activation of product keys for Tableau Server deployment is insufficient.](/tableau/current/en-us/server/en-us/Img/install_01_insufficient_product_keys.png)
6. On the Register page, enter your information into the fields and click Register.
    
    ![Registration step of Tableau Server activation wizard, with required fields for populating contact information, company information, and regional details.](/tableau/current/en-us/server/en-us/Img/install_02_register.png)

### Configure for forward proxy

If the computer where you are installing Tableau Server has been configured to connect to the internet through a forward proxy, follow the procedure in the topic, [Configure Product Key Operations with Forward Proxy](https://help.tableau.com/current/server/en-us/activate_proxy.htm), before continuing.

### Activate Tableau Server

To activate Tableau Server for production use, you must have a product key.

To activate a product key, run the following command:

```
tsm licenses activate -k <product key>
```

To activate a two-week trial, run the following command:

```
tsm licenses activate -t
```

If you are unable to activate Tableau, for example, if you get an error like this:

License Server not available

see [Activate Tableau Server Offline](https://help.tableau.com/current/server/en-us/activate_off.htm).

**What if I get an access denied error when I attempt to run TSM commands?**

Verify that the account you are using is a member of the Local Administrators group on the Windows computer where you are installing Tableau Server.

### Register Tableau Server

After activation, you need to register Tableau Server. To do this, create a registration file and then pass it as an option with the `tsm register` command.

1. Generate a template that you can edit by running the following command:
    
    `tsm register --template > /path/to/<registration_file>.json`
2. Edit the template file to create your completed registration file.
    
    Here is an example of a registration file in the required format:
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **Notes:**
    
    - The `opt_in` field indicates your preference for receiving marketing communications from Tableau. The default value is `false` for many countries. Country-specific laws can impact the default for this field. For more information, see [Privacy Information](https://www.salesforce.com/ap/company/privacy/) on the Salesforce website.
    - The `eula` field confirms you accept the End User License Agreement (EULA). The default value is `accept`. You must accept the EULA to use Tableau Server. If you don't accept, you can't run Tableau Server.
3. After saving changes to the file, pass it with the `--file` option to register Tableau Server:
    
    `tsm register --file /path/to/<registration_file>.json`
    
    For example:
    
    `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`

If you have a product key for Data Management or Advanced Management, you must activate that key to use the additional functionality. Product keys for these licenses should only be activated after at least one capacity product key has been activated on the server.

- For license information on Tableau Data Management, see [License Data Management](https://help.tableau.com/current/server/en-us/dm_license.htm).
- For license information on Tableau Advanced Management, see [About Tableau Advanced Management on Tableau Server](https://help.tableau.com/current/server/en-us/itm_intro.htm).

## Next step

- [Configure Initial Node Settings](https://help.tableau.com/current/server/en-us/config_general.htm)

## Other articles in this section