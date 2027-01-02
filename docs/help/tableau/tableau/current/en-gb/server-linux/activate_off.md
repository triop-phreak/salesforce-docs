---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 804d92f206cbd88946efafe39b71bbdbfa163d9c2597f348ab0b14e9f46b0ce5
title: Activate Tableau Server Offline
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/activate_off.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/activate_off.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d44398f672a39febb5ac2cae509a4ddda3406c99439ec53dcfc7915eb338c9f3
description: Activate Tableau Server on an offline computer by generating and uploading a product key request file.
---
[Skip to main content](#main-content)

# Activate Tableau Server Offline

When you install Tableau Server, you have to activate at least one product key, but we recommend that you activate all Tableau Server licences found in the Tableau Customer Portal. Doing this activates the server, and specifies the number of licence levels you can assign to users. For offline activations on Tableau Server with ATR, you can use either the Offline Activation ID or Product Key Name listed in the Offline Activation ID field in the Tableau Customer Portal. For information about finding the right key, see the [Find the Correct Key to Activate on Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1) Knowledge Article.

There are also times you may need to activate licences after Tableau Server is installed, for example, if you add capacity to your server, or get a new product key. If you don't have your product key, you can get it from the [Tableau Customer Account Centre](http://myaccount.tableau.com/).

**Note:** Activating any product key after Tableau Server has already started will require a Tableau Server restart for the changes to take effect.

In most cases, you can activate your key directly from Tableau Server, either during installation, or later, using the Tableau Services Manager (TSM) Licences page, but there are some circumstances that don't allow you to do this. If your computer is not connected to the internet for example, or has a firewall that restricts access outside your intranet. In these cases you need to do an offline activation.

Tableau Server in a Container only supports licence activation using Server ATR. Offline activation is not supported.

### Offline activation and login-based licence management (LBLM)

Beginning in Tableau Server version 2023.1.0, offline activation is supported for LBLM when your server is configured to use the Authorisation-to-Run (ATR) service. You can only configure Tableau Server to use the ATR service during a new installation. Upgrading customers with existing server installations need to install a new instance of Tableau Server version 2023.1.0 or later and restore a backup of their existing installation to that new instance.

For information on this process, see [Using a Blue/Green approach for upgrading Tableau Server](https://help.tableau.com/current/server-linux/en-gb/server-upgrade-blue-green.htm).

For more information about ATR service, see [Activate Tableau Server Using the Authorisation-To-Run (ATR) Service](https://help.tableau.com/current/server-linux/en-gb/atr_service.htm).

### Offline activation and updatable subscription licences (USL)

Offline activation of updatable subscription licences requires special steps. For details, see [Activating USL in Offline or Disconnected Environments](https://help.tableau.com/current/server-linux/en-gb/license_usl.htm#USLActivatingOffline).

There are two scenarios in which you may need to do an offline activation:

- Offline activation during installation – To complete an offline activation when you are installing Tableau Server.
- Offline activation of licences after install – To complete an offline activation after your server is installed and running.

## Offline activation overview

Offline activation of Tableau Server depends on your method of activation (with or without the Authorisation-to-Run service, ATR).

**Note**: When using ATR and activating a USL licence for Tableau Server, you can use either the Product **Key Name** or the **Offline Activation ID**. We recommend using the Key Name because you do not need to determine the Offline Activation ID.

Offline activation _without_ ATR involves the following steps:

1. Generate an offline activation request file.
2. Copy the offline activation request file to a computer with internet access.
3. Upload the offline activation request file to the [Tableau activation website](https://www.tableau.com/en-gb/support/activation).
4. Download the resulting offline activation response file from the website. You'll use this file to activate Tableau Server

### Offline activation file name changes

Beginning in Tableau Server version 2023.1, the Tableau licensing system supports two underlying licensing technologies. From an administrative perspective, the only configuration difference between the two systems is the file types that are generated and consumed for offline activation. The licensing technology is determined during the initial installation of Tableau Server and cannot be changed after installation.  
  
We refer to the legacy (and still supported) version of licensing technology as FlexNet. The latest version of the technology is referred to as ATR. For more information, see [Activate Tableau Server Using the Authorisation-To-Run (ATR) Service](https://help.tableau.com/current/server-linux/en-gb/atr_service.htm). The following table describes the file naming nomenclature for each technology. The table also includes the generic reference.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th>Generic file name</th><th>Server ATR file names</th><th>FlexNet file names</th></tr><tr><td>OfflineActivationRequest</td><td>OfflineActivationRequestFile_yyyyMMdd.hhmmss.json</td><td>TableauOfflineActivationRequest.tlq</td></tr><tr><td>OfflineActivationResponse</td><td>OfflineActivationLicensingAtrs.zip</td><td>activation.tlf</td></tr></tbody></table>

**Note:** Since this documentation supports multiple versions of Tableau Server, we will use the generic file name references (OfflineActivationRequest and OfflineActivationResponse) for the rest of this topic. You can identify the licensing technology your Tableau Server installation uses according to the file type generated in the steps that follow.

If you attempt to activate your product key from the TSM licences page and see a dialog that says online activation is unavailable, you can activate the key offline. The offline activation process must be completed once for each product key.

1. Click Activate Licence Offline.
    
    ![A dialog box that states online activation is not available and offers troubleshooting methods.](/tableau/current/en-gb/server-linux/en-gb/Img/server_setup_offline_activate02.png)
2. Create an offline activation request file (OfflineActivationRequest) for the product key.
    
    Create an OfflineActivationRequest file you will upload to the Tableau activation website. If your product key is not pre-filled in the form, enter your key and click Create Offline File to generate an OfflineActivationRequest file on the local computer.
    
    ![How to create, upload and submit an offline file.](/tableau/current/en-gb/server-linux/en-gb/Img/server_setup_offline_activate04.png)
    
    Copy the OfflineActivationRequest file to a computer with internet access. You need to upload this file to the Tableau activation website to generate an activation response file.
3. Upload and submit the OfflineActivationRequest file.
    
    You will upload and submit the OfflineActivationRequest file to the Tableau activation website. This automatically generates an activation response file (OfflineActivationResponse) that you can download and copy back to the Tableau Server computer.
    
    1. On the computer where you copied the OfflineActivationRequest file, open a browser and go to [http://www.tableau.com/en-gb/support/activation](http://www.tableau.com/en-gb/support/activation) to open the Tableau Support Activation page.
    2. On the Offline Activation page, click Choose File to select the OfflineActivationRequest file.
    3. Click Upload Activation File to submit the file to the Tableau activation website.
    4. Click the `here` link to download the OfflineActivationResponse file to your computer.
        
        ![Offline activation success message.](/tableau/current/en-gb/server-linux/en-gb/Img/server_setup_offline_activate08.png)
    5. Copy the OfflineActivationResponse file to the computer where Tableau Server is installed.
4. Upload the OfflineActivationResponse file.
    
    On the Tableau Server computer, click Upload Activation File to upload the OfflineActivationResponse file to Tableau Server. When you do this successfully, the Activate Product Key button is enabled.
    
    ![A form that guides you to upload an activation file.](/tableau/current/en-gb/server-linux/en-gb/Img/server_setup_offline_activate09.png)
5. Click Activate Product Key to complete the offline activation.
6. (Skip this step if you are installing Tableau Server for the first time.) 
    
    Restart Tableau Server for licensing changes to take effect.

### Step 1. Log in to Tableau Services Manager

Before you can proceed you must log in to Tableau Services Manager (TSM). To log in to TSM, run the following command:

`[tsm login](https://help.tableau.com/current/server-linux/en-gb/cli_login.htm) -u <username>`

#### What if I can't log in?

The account that you use to configure the rest of the installation must be a member of the `tsmadmin` group that was created during initialisation. To view the user accounts in the `tsmadmin` group, run the following command:

`grep tsmadmin /etc/group`

If the user account is not in the group, run the following command to add the user to the `tsmadmin` group:

`sudo usermod -G tsmadmin -a <username>`

After you have added the user to the `tsmadmin` group, run the `tsm login` command.

### Step 2. Generate an offline activation request file

1. On the initial node, open a terminal session.
2. Type this command to get your offline activation file: 
    
    `tsm licenses get-offline-activation-file -k <product-key> -o <target-directory>`
    
    You can get your product key from the [Tableau Customer Portal](http://customer.tableau.com). The target directory must already exist. To identify which key to use for offline activations, see the [Find the Correct Key to Activate on Tableau Server](https://help.salesforce.com/s/articleView?id=001464376&type=1) Knowledge Article.
    
    **Note**: When using ATR and activating a USL licence for Tableau Server, you can use either the Product **Key Name** or the **Offline Activation ID**. We recommend using the Key Name because you do not need to determine the Offline Activation ID.
3. Copy the offline activation file (OfflineActivationRequest) from the target directory to a computer that has internet access.

### Step 3. Upload the offline activation request to the Tableau activation website

1. On the computer that has internet access, go to the Tableau [Product Activations](http://www.tableau.com/en-gb/support/drivers/activation) page.
2. Complete the instructions to upload your OfflineActivationRequest file.
    
    This creates an activation response file (OfflineActivationResponse).
3. Download the OfflineActivationResponse file from the Tableau activation website.

### Step 4. Initialise or activate your licence

1. Copy the OfflineActivationResponse file to a location accessible from the Tableau Server computer.
2. Run the following command: 
    
    tsm licenses activate -f <path-and-activation-file> 
    
    **Note:** When using ATR to activate Tableau Server, `<path-and-activation-file>` should point to the packaged OfflineActivationResponse `.zip` file. Do not unzip the OfflineActivationResponse file prior to running this command.
3. (Skip this step if you are installing Tableau Server for the first time.) 
    
    Restart Tableau Server for licensing changes to take effect: 
    
    tsm restart
4. (Optional) To verify that all licences are activated, you can run this command:
    
    tsm licenses list
    
    If you have completed the steps above, you should see a success message:
    
    Activation successful.
    
    Tableau Server is activated. If you need additional assistance, contact [Tableau Technical Support](http://www.tableau.com/en-gb/support/request).