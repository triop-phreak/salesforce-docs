---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c18a54e800931a51101b85e56b6884a932ecd4bece694921058a5968a76bb9d
title: Configure Initial Node Settings
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/config_general.md
canonical_url: https://help.tableau.com/current/server/en-gb/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1546e69dd44bda68ef4b563fb3d7b183746a6107193dc32069e0f2bc737ee58e
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Skip to main content](#main-content)

# Configure Initial Node Settings

This topic describes how to configure essential server settings as part of the initial Tableau Server installation process.

## Prerequisite

Before proceeding with the procedures in this topic, complete the following prerequisites as outlined in [Install and Configure Tableau Server](https://help.tableau.com/current/server/en-gb/install_config_top.htm):

- [Install TSM](https://help.tableau.com/current/server/en-gb/setup.htm)
- [Activate and Register Tableau Server](https://help.tableau.com/current/server/en-gb/activate.htm)

After you have activated and registered Tableau Server, the installation program will display the Setup page.

**Note**: If you need to configure Tableau Server to connect to an LDAP directory that is not Active Directory, then you must use the TSM CLI.

![A config form with customisable installation settings.](/tableau/current/en-gb/server/en-gb/Img/config_setup_default_win.png)

### Identity store settings

You must configure the identity store settings for the Tableau Server computer. The identity store manages Tableau Server accounts. You can configure the identity store to synchronise with an external directory (for example, OpenLDAP or Active Directory) or you can configure the identity store to manage and store accounts on Tableau Server. If you will be using a single sign on solution (OpenID, SAML, Kerberos, etc.) then review the following topics before configuring the identity store:

- [Identity Store](https://help.tableau.com/current/server/en-gb/plan_identity_store.htm)
- [Authentication](https://help.tableau.com/current/server/en-gb/security_auth.htm)

**Important**: After you have configured and applied settings for the identity store, it cannot be changed.

![Identity Store window with Active Directory selected and a message indicating that you can't change the identity store after initialising.](/tableau/current/en-gb/server/en-gb/Img/tsm-ui-setup-id-store-ad.png)

If you select Active Directory, Tableau Server will populate the Domain and NetBIOS fields from the computer on which you are running Setup. In some cases, Setup may not display these attributes. For more information about how Tableau Server connects and communicates with Active Directory, see [User Management in Deployments with External Identity Stores](https://help.tableau.com/current/server/en-gb/users_manage_ad.htm).

**Allow unencrypted communications with Active Directory**

Your Active Directory infrastructure should manage certificates and trust with domain-joined computers. As such, the channel communication between Tableau Server and Active Directory resources should be encrypted. By default, Tableau Server requires an encrypted channel to Active Directory. We do not recommend allowing unencrypted communications with Active Directory, as this configuration is vulnerable to man-in-the-middle attacks. However, in some deployment scenarios, organisations do not encrypt the channel during initial configuration. Should you need to temporarily allow unencrypted communication with Active Directory, you can re-enable enforcement of encrypted communication later by running the tsm command, [wgserver.domain.allow\_insecure\_connection](https://help.tableau.com/current/server/en-gb/cli_configuration-set_tsm.htm#wgserver6), or by logging into TSM UI and toggling the setting under User Identity & Access > Identity Store.

### Run As service account

By default, Tableau Server runs under the Network Service account. To use an account that will accommodate NT authentication with data sources, specify a user name and password. See [Run As Service Account](https://help.tableau.com/current/server/en-gb/runas.htm) to learn more about creating and using a specific user account.

**Important**: Include the domain name with the user name – for example, `example\tableaurunas`.

Enter the password that you created for this account.

![Run as service account setup dialog.](/tableau/current/en-gb/server/en-gb/Img/config_setup_runas.png)

### Gateway port

The default port for web access to Tableau Server (via HTTP) is port 80. If the installation program determines that port 80 is in use when you first install Tableau Server, an alternative port (for example 8000) is used and is shown in the Port number box.

You may need to change the port for other networking needs, for example, if you have a hardware firewall or proxy in front of the Tableau Server host, this might make running a back-end system on port 80 undesirable.

![The default gateway port number is 80.](/tableau/current/en-gb/server/en-gb/Img/config_setup_gw.png)

### Product usage data

By default, Tableau Server shares usage data with Tableau that helps us better understand how you use our products, improve your overall experience and build highly intelligent features that make Tableau even more powerful.

Clear this option if you do not want usage data sent to Tableau.

![Option to disable ability to send usage data to Tableau.](/tableau/current/en-gb/server/en-gb/Img/config_setup_prod_usage.png)

You can also change this setting after installation, on the TSM Maintenance tab in the TSM Web UI, or using the TSM CLI. For more information, see [Server Usage Data](https://help.tableau.com/current/server/en-gb/usage_data_server.htm).

### Sample workbook installation

By default, Tableau Server will install sample workbooks in the Default site when you initialise the server.

![Config setup box with option to include sample workbooks.](/tableau/current/en-gb/server/en-gb/Img/config_setup_samples.png)

Alternatively, you can publish samples after installation by using the [publishsamples](https://help.tableau.com/current/server/en-gb/tabcmd_cmd.htm#publishsamples) tabcmd command.

### Initialising install

After you have configured the options on this page, click Initialise.

The initialisation process can take a while. When initialisation is complete, the following page is displayed:

![Initialisation complete success dialog.](/tableau/current/en-gb/server/en-gb/Img/config_setup_initialize_complete.png)

First, configure identity store, gateway settings, and sample workbook installation. Then apply the changes, optionally verify your LDAP connection, and then initialise Tableau Server

### Configure identity store settings

You must configure the identity store settings for the Tableau Server computer.

**Important**: After you have configured and applied settings for the identity store, it cannot be changed.

Use the json template in [identityStore Entity](https://help.tableau.com/current/server/en-gb/entity_identity_store.htm) to create a json file. After you have filled in the options with the appropriate values, you can then pass the json file with this command:

`tsm settings import -f path-to-file.json`.

### Configure gateway settings (optional)

Depending on your network requirements, you may need to configure the gateway settings for the Tableau Server computer. For example, if you are enabling SSL or configuring access to Tableau Server with a reverse proxy, you may need to configure gateway settings. See [gatewaySettings Entity](https://help.tableau.com/current/server/en-gb/entity_gateway.htm) for more information.

Use the json template in [gatewaySettings Entity](https://help.tableau.com/current/server/en-gb/entity_gateway.htm) to create a json file. After you have filled in the options with the appropriate values, you can then pass the json file with this command:

`tsm settings import -f path-to-json-file.json`.

### Configure product usage data (optional)

By default, Tableau Server shares usage data with Tableau to help us better understand how you use our products. This allows us to improve your overall experience and build highly intelligent features that make Tableau even more powerful.

Tableau collects only behavioural and usage data, never any of your confidential database values, and your usage data will never be shared or sold; its sole purpose is to improve your Tableau experience.

If you do not want to share product usage data, use the json template in [shareProductUsageDataSettings Entity](https://help.tableau.com/current/server/en-gb/entity_usage.htm) to create a json file, and specify a value of `false`. Then pass the json file with this command:

`tsm settings import -f path-to-json-file.json`.

You can also change this setting after installation, on the TSM Maintenance tab or using the TSM CLI. For more information, see [Server Usage Data](https://help.tableau.com/current/server/en-gb/usage_data_server.htm).

### Configure sample workbook installation (optional)

By default, Tableau Server will install sample workbooks in the Default site when you initialise the server.

If you do not want to install sample workbooks during installation, run the following command:

`tsm configuration set -k install.component.samples -v false`

You can publish samples after installation by using the [publishsamples](https://help.tableau.com/current/server/en-gb/tabcmd_cmd.htm#publishsamples) tabcmd command.

### Apply pending configuration changes

Now that you've created and set initial configuration, you must apply them. When you apply configuration changes, tsm will verify the settings you've set before committing them.

To apply configuration changes to Tableau Server, run this command:

`tsm pending-changes apply`

If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server/en-gb/cli_pending-changes.htm#pending-changes-apply).

Once this command has completed, TSM processes are running, and Tableau Server is configured but is not running.

### Verify LDAP configuration (Optional)

If your identity store uses LDAP, then we recommend verifying LDAP connectivity before proceeding.

To do so, run the following commands before you initialise the server:

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

User and group names must be valid names that exist in the LDAP server that you are connecting to. If your LDAP connection is set up correctly, then the user or group attributes will be returned to the shell. If your connection is not set up correctly, then an error will be returned.

### Initialise and start Tableau Server

- To initialise and start Tableau Server, use the `--start-server` option:
    
    `tsm initialize --start-server --request-timeout 1800`
    
    This saves time by starting the server running after initialisation.
- If you intend to reconfigure Tableau Server after initialisation, leave the `--start-server` option off:
    
    `tsm initialize --request-timeout 1800`
    
    This stops the server after initialisation.

Start Tableau Server. If you did not use the `--start-server` option during initialisation and have finished configuring Tableau Server, use this command to start the server:

`tsm start --request-timeout 900`

## Next Step

Once initialisation is complete, create the Tableau Server administrator user account. See [Add an Administrator Account](https://help.tableau.com/current/server/en-gb/startup.htm).

## Other articles in this section