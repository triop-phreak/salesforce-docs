---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6f0375bbde3be11cf4481dfa2cad9ab39b90aadf4a7010c79ecb68a05a06a18
title: Move or Deactivate Product Keys
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/desktopdeploy/desktop_deploy_move_or_deactivate.md
canonical_url: https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_move_or_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ceb7317cff2e7628bcd49d0effda7fda883264cae056ac1578ab414f90cd5e8a
description: Deactivate or move Tableau Desktop and Prep Builder product keys between computers.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Skip to main content](#main-content)

# Move or Deactivate Product Keys

If you no longer need Tableau Desktop or Tableau Prep Builder on a computer or you want to move it to another computer, deactivate the product key before you uninstall Tableau or you may not have the licence available to activate on another computer. If you are using Tableau Desktop or Tableau Prep Builder in an environment with login-based licence management, you do not need to deactivate any product keys if you want to move your installation to another computer.

You can activate Tableau Desktop on up to two different computers if they are used by the same person, and on one computer per user for Tableau Prep Builder.

**Note**: If the computer or virtual environment is no longer available to deactivate Tableau Desktop or Tableau Prep Builder (for example, the computer was lost or stolen), you can activate by signing in to Tableau Cloud or Tableau Server using login-based licence management, or use the product key on a new computer. If you get an error and can’t activate Tableau Desktop or Tableau Prep Builder using your product key, contact [Tableau Support](https://www.tableau.com/en-gb/support/case#create_case). If login-based licence management is not being used in your enviroment, you may have one or more separate product keys that you can use to activate Tableau Desktop and Tableau Prep Builder.

Depending on the type of product key you have, you may have a separate key for Tableau Desktop and Tableau Prep Builder or you may have one key that you can use to activate or deactivate both products.

For example a product key that starts with **TD** can be used to activate or deactivate Tableau Desktop only. A product key that starts with **TC** can be used to activate or deactivate both Tableau Desktop and Tableau Prep Builder.

If you are using separate keys for Tableau Desktop and Tableau Prep Builder, you will need to deactivate both product keys. If you are using a single **TC** key, then you only need to deactivate the key on one product and it will deactivate the key for both Tableau Desktop and Tableau Prep Builder.

For more information about the different licence types, see [User-based licences](https://help.tableau.com/current/server/en-gb/license_server_overview.htm#user-based) in the Tableau Server online help.

**Note**: For information about how to deactivate a Tableau Desktop or Tableau Prep Builder product key from the command line, see ‘Deactivate the product key’ in [Install From the Command Line](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_automate.htm).

There are two ways to deactivate a licence depending on whether the computer has internet access. Follow the procedure for your scenario.

## Deactivate a product key on a computer with internet access

1. Start the application on the computer where you originally installed it.
2. Select Help > Manage Product Keys.
3. In the Manage Product Keys dialog box, select the product key and click Deactivate.
4. Close and uninstall the application.
    
    If you just want to uninstall the application, you're done. If you're moving the application to another computer, keep going.
5. On the new computer, go to the [Product Downloads and Release Notes](http://www.tableau.com/en-gb/support/esdalt) page and download the relevant version of Tableau Desktop or Tableau Prep Builder for your computer (Windows 64-bit or Mac).
6. Install the application and activate it using the product key you deactivated earlier.

## Deactivate a product key offline (Tableau Desktop only)

Before following this procedure, verify that the computer is not connected to the internet. The procedure will not work as described if there is a connection.

1. Start Tableau Desktop.
2. Select Help > Manage Product Keys.
3. In the Manage Product Keys dialog box, select the product key to deactivate, and then click Deactivate.
    
    An error message appears and prompts you to save the `return.tlq` file for processing.
4. Click Save.
5. From a computer that has internet access, go to the [Activation](http://www.tableau.com/en-gb/support/activation) page on the Tableau website, click **Choose File**, select `return.tlq`, and then click **Upload Activation File**.
    
    Tableau sends you a `return.tlr` file.
6. Copy the `return.tlr` file to the computer where you’re uninstalling Tableau Desktop.
7. Double-click the `return.tlr` file.
    
    Nothing is displayed, but this deactivates the product key.
8. To verify that the product key is deactivated, start Tableau Desktop. If it asks you for a product key, the product key was deactivated successfully.

## Transfer a product key to another user

Before you can assign your product key to another user, you must deactivate your product key and remove Tableau Desktop from your computer.

1. Start Tableau Desktop.
2. Select Help > Manage Product Keys.
3. In the **Manage Product Keys** dialog box, select the product key to transfer, and then click **Deactivate**.
4. Close and uninstall Tableau Desktop.
5. After the product key is deactivated, go to the Tableau web site (https://www.tableau.com), and then on the **Support** menu, click **Customer Portal**, and sign in using your credentials.
6. In the **Tableau Customer Portal**, click **My Keys**, and then click the product key you want to reassign.
7. At the top of the Licence Detail screen, click **Unassign Key**.
8. Click **Assign Key**. In the **Assign Licence** dialog box, enter the first name, last name and email address of the new user, then click **Assign Key**.
    
    Tableau sends an email to the new user with instructions about how to sign in.