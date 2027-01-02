---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7eaa4abad3463b09f72a08231c44a6460859f994b91d2b6d70ac9d11ee7b6b07
title: Configure Product Key Operations with Forward Proxy
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/activate_proxy.md
canonical_url: https://help.tableau.com/current/server/en-us/activate_proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e309f958e4124889a024528ebfd958dfd994ec5dc84bd9bca0a10d86a75a9f4
description: Activate, refresh, or deactivate Tableau Server product keys when the host uses a forward proxy.
---
[Skip to main content](#main-content)

# Configure Product Key Operations with Forward Proxy

If the computer where Tableau Server is installed has been configured to connect with a forward proxy server, then you must run the procedure in this topic to activate, refresh, or deactivate product keys for Tableau Server.

Alternatively, you can activate a product key offline, see [Activate Tableau Server Offline](https://help.tableau.com/current/server/en-us/activate_off.htm).

To access and subsequently configure product key information for your Tableau Server installation, the Windows service, **Tableau Server Administrative Controller**, must run under the Run As service account. For normal operation, this service runs under the Network Service system account. This procedure describes how to specify the Run As service account as the temporary account used to log on for the **Tableau Server Administrative Controller** service. After you have successfully run the product key operation, you must then change the log on credentials back to the Network Service system account.

## Before you begin

- If you are running a distributed deployment of Tableau Server, run the procedure in this topic on the initial node in the cluster.
- To run this procedure, you must know the Run As service account name and password. See [Change the Run As Service Account](https://help.tableau.com/current/server/en-us/runas_acct.htm).
- Review your forward proxy configuration. The procedures below are for organizations that have set up the forward proxy using the "Internet Properties" on the Windows computer where Tableau Server is running. See [Configuring Proxies and Load Balancers for Tableau Server](https://help.tableau.com/current/server/en-us/proxy.htm).

## Step 1: Verify proxy configuration

1. Log onto the computer where Tableau Server is installed or will be installed.
2. Open the Local Area Network (LAN) Settings dialog box. (A quick way to get to this dialog box is to search for `Internet Options` in the Windows Start menu. In the Internet Properties dialog box, click the Connections tab, and then click LAN settings.)
3. Under Proxy server, verify that Use a proxy server for your LAN is selected and that the proxy server address and port has been specified.
    
    ![A dialog with options to configure a local area network.](/tableau/current/en-us/server/en-us/Img/proxy_forward_ie_lan_settings_config.png)

## Step 2: Temporarily change log on account for Tableau Server Administrative Controller service

1. Log onto the same computer that you verified in Step 1 above,
2. Open the Services (Local) Microsoft Management Console. (A quick way to get to this console is to search for `Services` in the Windows Start menu.)
3. Right-click **Tableau Server Administrative Controller**, click Properties. On **Tableau Server Administrative Controller Properties** page, click the Log On tab.
4. On the Log On tab, change `Network Service` to your Run As service account. Enter the password and then click OK.
5. In the Services (Local) Microsoft Management Console, right-click **Tableau Server Administrative Controller**, and then click Restart.

## Step 3: Temporarily change log on account for Tableau Server Activation service

**Note:** This step applies to versions: 2023.1.3 or later, 2022.3.7 or later, 2022.1.15 or later. Beginning with these versions, the Activation Service is installed even if you are using the Legacy activation method.

1. Log onto the same computer that you verified in Step 1 above,
2. Open the Microsoft Management Console. (A quick way to get to this console is to search for `Services` in the Windows Start menu.)
3. Right-click **Tableau Server Activation Service**, click Properties.
4. On the **Tableau Server Activation Service Properties** page, click the Log On tab.
5. On the Log On tab, change `Local System account` to your Run As service account. Enter the password and then click OK.
6. In the Services (Local) Microsoft Management Console, right-click **Tableau Server Activation Service**, and then click Restart.

## Step 4: Activate, refresh, or deactivate Tableau product keys

While the Tableau Server Administrative Controller is running under your Run As service account, you can activate, refresh, or deactivate your Tableau product key.

- To activate as part of the setup process, see [Activate and Register Tableau Server](https://help.tableau.com/current/server/en-us/activate.htm).
- To refresh a product key, see [Refresh Expiration Date and Attributes for the Product Key](https://help.tableau.com/current/server/en-us/license_refresh.htm).
- To deactivate a product key, see [tsm licenses deactivate](https://help.tableau.com/current/server/en-us/cli_licenses_tsm.htm#TSMDeactivate).

## Step 5: Revert the log on account back to Network Service (Administrative Controller)

After you have completed your product key operation, you must change the log on account for Tableau Server Administrative Controller back to the `Network Service`account.

Revert the log on account for Administrative Controller:

1. Open the Services (Local) Microsoft Management Console.
2. Right-click **Tableau Server Administrative Controller**, click Properties. On **Tableau Server Administrative Controller Properties** page, click the Log On tab.
3. On the Log On tab, click the Browse button.
4. On the Select User dialog box, enter `Network Service`, and then click OK to resolve the name and return to the Log On tab.
5. On the Log On tab, clear the passwords from the `Network Service` account, and then click OK.
6. In the Services (Local) Microsoft Management Console, right-click **Tableau Server Administrative Controller**, and then click Restart.

## Step 6: Revert the log on account back to Local System account (Activation service)

If you changed the log on account for the Tableau Server Activation service (Step 3 above), after you have completed your product key operation, you must change the log on account back to the `Network Service`account.

Revert the log on account for Activation service:

1. Open the Services (Local) Microsoft Management Console.
2. Right-click **Tableau Server Activation Service** and click Properties.
3. On the Tableau Server Activation Service Properties page, click the Log On tab.
4. On the Log On tab, select Local System account and click OK.
5. In the Services (Local) Microsoft Management Console, right-click **Tableau Server Activation Service**, and then click Restart.