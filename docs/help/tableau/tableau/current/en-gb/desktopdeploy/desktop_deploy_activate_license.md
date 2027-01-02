---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9c76b516c027d125c31776041e6f7015294e6fc3c5ede56bec638ba1ebcd91d
title: Register and Activate from the User Interface
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/desktopdeploy/desktop_deploy_activate_license.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_activate_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ea3dec638fbbc2b402f0ef13201e148ceaaf04c3b41c93c6b2ecdfcfa70322a
description: Register and activate Tableau Desktop from the UI, including offline activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# Register and Activate from the User Interface

After the installation process is finished, the next step is to register and activate your product.

**Note:** Tableau Desktop Free Edition does not need activation but you will be prompted to sign in to Tableau.com to register.

You can activate your licence using one of the following options:

- **From the user interface**: Follow the instructions in this topic. You'll need the product key that you saved earlier. If the computer where you're installing the product has internet access, the installation process walks you through activating the product.
- **Using Login-based licence management**: If you are using Tableau Server with a login-based licence management-enabled product key, you can activate Tableau Desktop and Tableau Prep Builder with one click. For more information, see [Login-based Licence Management](https://help.tableau.com/current/server/en-gb/license_lblm.htm).
- **Install offline**: If you're installing the product on a computer that doesn't have internet access, or if your company firewall or proxy restricts access to the `licensing.tableau.com` site, follow the additional instructions in [Activate your product offline](#offline) to complete the activation process. To activate Tableau Prep Builder offline, you must use Tableau Desktop.
- **From the command line**: For instructions, see [Activate Tableau Desktop and Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_automate.htm#license) and [Register Tableau Desktop and Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_automate.htm#register).
- **Activate Online**: If you have Tableau Cloud, sign in to Tableau Cloud to activate and use Tableau Desktop or Tableau Prep Builder. For more information, see [Activate Your Tableau Cloud Site](https://www.tableau.com/en-gb/support/online-admin/license-based-management).

**Note**: To move or deactivate your product key, see [Move or Deactivate Product Keys](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_move_or_deactivate.htm)

If you are a Tableau Cloud customer or LBLM (Login-based licence management) enabled Tableau Server customer, or you purchased a Creator licence, follow these steps.

1. After the installation process is finished, open Tableau Desktop. This launches the Tableau Registration form where you can register and activate your product.
2. Fill out the fields on the registration form and then click Activate Tableau.
    
    ![The Tableau Prep Builder trial sign-up form.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/OfflineActivation_ActivateDialogRegTab.png)
3. Select one of the following options:
    
    - Use Tableau for free: Use Tableau Desktop Free Edition whenever you want. Activate a paid licence at any time to access full functionality including sharing and publishing.
    - Activate with a product key: Use this option if you are activating using the user interface and have a product key.
    - Activate by signing into a server: Use this option if you are using login-based licence management to activate your product.
    
    ![Tableau Activation screen with options for using a product key or signing in to a server](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_deploy_offline_act.png)

- **Use Tableau for free**: Sign in to or create a Tableau account to install Tableau Desktop Free Edition.
- **Activating with a product key**: If you are activating with a product key, delete any existing text in the Enter product key field. Copy your product key (from the location that you saved it to during the [Find Your Product Key](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_product_key.htm) procedure) and paste it into the text box, then click Activate.
    
    ![A Tableau activation page asking for a product key.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_activation_product_key.png)
    
    A second screen appears to complete the activation process. Click Continue to finish the process.
    
    ![A green tick confirming the successful activation of Tableau.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_activation_success.png)
    
    If Tableau can't connect to the site that authenticates that product key, it can't complete the activation and you must activate the product offline. Follow the instructions in [Activate your product offline](#offline) to complete the activation process.

- **Activate by signing in to a server**: If you are activating using login-based licence management, enter the URL for your server and click Connect.
    
    ![The Tableau server sign-in window with fields to enter your server address, and buttons to connect or cancel.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_deploy_activate_reg.png)
    
    Sign into your server, then complete the registration page if needed, and click Register.
    
    ![A Tableau sign-in page featuring fields for username, password and a sign-in button.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_activate_lblm2.png)

- **Activate by signing in to a server for Tableau Cloud**: If you are activating using Tableau Cloud, click Tableau Cloud.
    
    ![The Tableau server sign-in window with fields to enter your server address, and buttons to connect or cancel.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_deploy_activate_reg.png)
    
    Sign in to your Tableau Cloud account.
    
    ![A Tableau Cloud login screen displaying a form for users to input their email address and sign in.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_deploy_activate_cloud.png)

1. Launch Tableau Prep Builder.
2. In the Activation page, select one of the following options:
    
    - Start a trial: Select this option if you don't have a product key but want to try Tableau Prep Builder.
    - Activate with a product key: Use this option if you are activating using the user interface and have a product key.
    - Activate by signing in to a server: Use this option if you are using login-based licence management to activate your product.
    - Purchase a licence: Select this option to navigate to the Tableau website to purchase a licence.
    
    ![The Tableau Prep Builder activation window explains how to activate the software.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/prep_activate.png)

- **Activating with a product key**: If you are activating with a product key, delete any existing text in the Enter product key field, copy your product key (from the location that you saved it to from the [Find Your Product Key](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_product_key.htm) procedure) and paste it into the text box, then click Activate.

> ![Tableau Prep Builder product key activation dialog.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/prep_productkey.png)

> Complete the registration form, and then click Register.
> 
> ![The Tableau Prep Builder trial sign-up form.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/OfflineActivation_ActivateDialogRegPrep.png)

- **Activate using login-based licence management**: If you are activating using login-based licence management, enter the URL for your Tableau Server or Tableau Cloud and click Connect.

> ![Tableau Prep Builder Activation screen with a prompt for the server URL to activate the product.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_deploy_prep_activate.png)

> Sign in to your server.

> ![A Tableau sign-in page featuring fields for username, password and a sign-in button.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_activate_lblm2.png)
> 
> Tableau Cloud customers will be redirected to sign into the Cloud server.
> 
> ![A Tableau Cloud login screen displaying a form for users to input their email address and sign in.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_deploy_activate_cloud.png)

> Complete the registration page if needed, and click Register. When your registration is complete, Tableau Prep Builder opens and you can start preparing your data.

> New to Tableau Prep Builder? Try the [Get Started tutorial](https://help.tableau.com/current/prep/en-gb/help.htm#prep_get_started.htm) to learn how to build your first flow.

## Activate your product offline

**Note:** Apple Silicon installers for Tableau Desktop and Tableau Prep Builder do not currently support offline activation. This functionality is planned for a future release. If you need to activate offline, use the Intel-based installers.

If you're installing the product on a computer that doesn't have internet access, or if your company firewall or proxy restricts access to the `licensing.tableau.com` site, then you must complete the steps below to finish activating your product. You will need access to another computer that has internet access to complete all the steps in this procedure.

If you’re upgrading versions and you’ve paid your maintenance since the last time offline activation was completed (Tableau Desktop only), contact [Tableau Customer Service](mailto:customerservice@tableau.com) via email to get an updated product key before continuing with offline activation.

To activate Tableau Prep Builder offline, you will need your product key and Tableau Desktop version 2018.1 or later installed on the same computer that is offline.

1. In the Activate Tableau dialog, click Activate with a product key.
    
    ![Tableau Activation screen with options for using a product key or signing in to a server](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_deploy_offline_act.png)
2. Enter your product key and click Activate.
    
    ![A Tableau activation window. Enter a product key to activate the software. A link to the Tableau Support site is provided.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/Offline_activate_prod_key.png)
3. Tableau prompts you to save a file that you can use for offline activation. Click Save.
    
    ![A Tableau activation error message.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/OfflineActivation_SaveDialog.png)
    
    **Note:** If you're performing the offline activation process because of firewall or proxy restrictions, you might not be prompted to save the activation file. In that case, manually disconnect the computer from the network and then restart this procedure so that you can be prompted to save the activation file.
4. Save the file to a location that you can reach from a computer that does have internet access. Use the default file name (`offline.tlq`).
5. Click **Exit**.
6. From a computer that has internet access, open a web browser and go to the [Activation](http://www.tableau.com/en-gb/support/activation) page on the Tableau website.
7. Complete the instructions for Offline Activation to submit your `offline.tlq` file and create a `activation.tlf` file.
8. Save the `activation.tlf` file and then copy it to the computer where you installed Tableau Desktop.
9. On the offline computer, double-click the `activation.tlf` file to perform the offline activation.

1. Launch Tableau Desktop.
2. From the top menu, select Help > Manage Product Keys.
3. In the Manage Product Keys dialog, click Activate.
    
    ![Manage Product Keys dialog box with the Activate button highlighted.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/prep_offlineactivate.png)
4. Click Activate with a product key, enter your Tableau Prep Builder product key and then click **Activate**.
    
    ![Tableau Activation screen with options for using a product key or signing in to a server](/tableau/current/en-gb/desktopdeploy/en-gb/Img/desktop_deploy_offline_act.png)
5. Tableau Desktop detects that you are offline and shows the following message. Click Save to create an activation file.
    
    ![Offline Tableau Prep activation window indicating that the product couldn't be activated.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/prep_offline_activation2.png)
6. Save the file to a location that you can access from the offline computer. Use the default file name (`offline.tlq`).
7. From a computer that has internet access, open a web browser and go to the [Activation](http://www.tableau.com/en-gb/support/activation) page on the Tableau website.
8. Follow the instructions and select the (`offline.tlq`) file that you just created and upload it to create a `activation.tlf` file. You will need this file to activate Tableau Prep Builder.
    
    ![Offline Tableau Prep activation troubleshooting steps.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/prep_offline_activation3.png)
9. Click Upload Activation File. You should receive a confirmation dialog that the upload was successful.
    
    ![Offline Tableau Prep activation successful confirmation message.](/tableau/current/en-gb/desktopdeploy/en-gb/Img/prep_offline_activation4.png)
10. In the confirmation dialog, click the link to download the activation file to complete the activation process.
11. Copy the activation.tlf file to the computer where you installed Tableau Prep Builder.
12. On the offline computer, double-click the activation.tlf file to perform the offline activation.
13. Close Tableau Desktop.
14. Launch Tableau Prep Builder. You will be prompted to complete the registration process form to register the product. If you have previously registered a Tableau product, the fields may be populated automatically.