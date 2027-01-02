---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58a9e6bbb90309974d4b598231237a3db7857b42d39a3b7a12e614ffe8beca49
title: Configure Initial Node Settings
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/config_general.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 291dd1457a70db3a4707839c2bf783a5a3f5307b1237e9ce4ccc1ea807927cf9
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Skip to main content](#main-content)

# Configure Initial Node Settings

This topic describes how to configure essential server settings as part of the initial Tableau Server installation process.

## Prerequisite

Before proceeding with the procedures in this topic, complete the following prerequisites as outlined in [Install and Configure Tableau Server](https://help.tableau.com/current/server-linux/en-us/install_config_top.htm):

- [Install and Initialize TSM](https://help.tableau.com/current/server-linux/en-us/setup.htm)
- [Activate and Register Tableau Server](https://help.tableau.com/current/server-linux/en-us/activate.htm)

You may also need to configure your local firewall for Tableau Server traffic. See [Configure Local Firewall](https://help.tableau.com/current/server-linux/en-us/config_firewall_linux.htm).

After you have activated and registered Tableau Server, the installation program will display the Setup page.

**Note**: If you need to configure Tableau Server to connect to an LDAP directory that is not Active Directory, then you must use the TSM CLI.

![A configuration form that allows you to set identity storage, gateway port, product usage data, and sample workbooks.](/tableau/current/en-us/server-linux/en-us/Img/config_setup_default_lin.png)

### Identity store settings

You must configure the identity store settings for the Tableau Server computer. The identity store manages Tableau Server accounts. You can configure the identity store to synchronize with an external directory (for example, OpenLDAP or Active Directory) or you can configure the identity store to manage and store accounts on Tableau Server. If you will be using a single sign on solution (OpenID, SAML, Kerberos, etc) then review the following topics before configuring the identity store:

- [Identity Store](https://help.tableau.com/current/server-linux/en-us/plan_identity_store.htm)
- [Authentication](https://help.tableau.com/current/server-linux/en-us/security_auth.htm)

**Important**: After you have configured and applied settings for the identity store, it cannot be changed.

If you select Active Directory, Tableau Server will populate the Domain and NetBIOS fields from the computer on which you are running Setup. In some cases, Setup may not display these attributes. For more information about how Tableau Server connects and communicates with Active Directory, see [User Management in Deployments with External Identity Stores](https://help.tableau.com/current/server-linux/en-us/users_manage_ad.htm).

Tableau Server requires read access to Active Directory.

You can use simple bind or GSSAPI bind to authenticate Tableau Server with Active Directory. If Tableau Server requires access to domains outside of the domain where you are installing, you will need to create duplicate bind accounts. See [Duplicate bind accounts for domain trust](https://help.tableau.com/current/server-linux/en-us/runas_domain.htm#Duplicat).

We recommend configuring an encrypted channel for LDAP. See [Configure Encrypted Channel to LDAP External Identity Store](https://help.tableau.com/current/server-linux/en-us/config_encrypt_ldap.htm).

**LDAP simple bind**

![Identity Store window with a message indicating that you can't change the identity store after initializing.](/tableau/current/en-us/server-linux/en-us/Img/tsm-ui-setup-id-store-ad-linux.png)

If you are using simple bind to authenticate with Active Directory, enter a domain account and password.

**LDAP GSSAPI bind**

![Identity Store window with a message indicating that you can't change the identity store after initializing.](/tableau/current/en-us/server-linux/en-us/Img/tsm-ui-setup-id-store-ad-linux-gssapi.png)

To bind with GSSAPI you can bind with credentials or with a keytab file. If you are using a keytab file, we recommend creating a keytab specifically for the Tableau Server service. See [Understanding Keytab Requirements](https://help.tableau.com/current/server-linux/en-us/kerberos_keytab.htm).

### Gateway port

The default port for web access to Tableau Server (via HTTP) is port 80. If the installation program determines that port 80 is in use when you first install Tableau Server, an alternate port (for example 8000) is used and shown in the Port number box.

You may need to change the port for other networking needs, for example, if you have a hardware firewall or proxy in front of the Tableau Server host, this might make running a back-end system on port 80 undesirable.

![The default gateway port number is 80.](/tableau/current/en-us/server-linux/en-us/Img/config_setup_gw.png)

### Product usage data

By default, Tableau Server shares usage data with Tableau that helps us better understand how you use our products, improve your overall experience, and build highly intelligent features that make Tableau even more powerful.

Clear this option if you do not want usage data sent to Tableau.

![Option to disable ability to send usage data to Tableau.](/tableau/current/en-us/server-linux/en-us/Img/config_setup_prod_usage.png)

You can also change this setting after installation, on the TSM Maintenance tab in the TSM Web UI, or using the TSM CLI. For more information, see [Server Usage Data](https://help.tableau.com/current/server-linux/en-us/usage_data_server.htm).

### Sample workbook installation

By default, Tableau Server will install sample workbooks in the Default site when you initialize the server.

![Config setup box with option to include sample workbooks.](/tableau/current/en-us/server-linux/en-us/Img/config_setup_samples.png)

Alternatively, you can publish samples after installation by using the [publishsamples](https://help.tableau.com/current/server-linux/en-us/tabcmd_cmd.htm#publishsamples) tabcmd command.

### Initializing install

After you have configured the options on this page, click Initialize.

The initialization process can take a while. When initialization is complete the following page is displayed:

![Initialization complete success dialog.](/tableau/current/en-us/server-linux/en-us/Img/config_setup_initialize_complete.png)

First, configure identity store, gateway settings, and sample workbook installation. Then apply the changes, optionally verify your LDAP connection, and then initialize Tableau Server

### Configure identity store settings

You must configure the identity store settings for the Tableau Server computer.

**Important**: After you have configured and applied settings for the identity store, it cannot be changed.

Use the json template in [identityStore Entity](https://help.tableau.com/current/server-linux/en-us/entity_identity_store.htm) to create a json file. After you have filled in the options with the appropriate values, you can then pass the json file with this command:

`tsm settings import -f path-to-file.json`.

### Configure gateway settings (optional)

Depending on your network requirements, you may need to configure the gateway settings for the Tableau Server computer. For example, if you are enabling SSL or configuring access to Tableau Server with a reverse proxy, you may need to configure gateway settings. See [gatewaySettings Entity](https://help.tableau.com/current/server-linux/en-us/entity_gateway.htm) for more information.

Use the json template in [gatewaySettings Entity](https://help.tableau.com/current/server-linux/en-us/entity_gateway.htm) to create a json file. After you have filled in the options with the appropriate values, you can then pass the json file with this command:

`tsm settings import -f path-to-json-file.json`.

### Configure product usage data (optional)

By default, Tableau Server shares usage data with Tableau to help us better understand how you use our products. This allows us to improve your overall experience and build highly intelligent features that make Tableau even more powerful.

Tableau collects only behavioral and usage data, never any of your confidential database values, and your usage data will never be shared or sold; its sole purpose is to improve your Tableau experience.

If you do not want to share product usage data, use the json template in [shareProductUsageDataSettings Entity](https://help.tableau.com/current/server-linux/en-us/entity_usage.htm) to create a json file, and specify a value of `false`. Then pass the json file with this command:

`tsm settings import -f path-to-json-file.json`.

You can also change this setting after installation, on the TSM Maintenance tab or using the TSM CLI. For more information, see [Server Usage Data](https://help.tableau.com/current/server-linux/en-us/usage_data_server.htm).

### Configure sample workbook installation (optional)

By default, Tableau Server will install sample workbooks in the Default site when you initialize the server.

If you do not want to install sample workbooks during installation, run the following command:

`tsm configuration set -k install.component.samples -v false`

You can publish samples after installation by using the [publishsamples](https://help.tableau.com/current/server-linux/en-us/tabcmd_cmd.htm#publishsamples) tabcmd command.

### Apply pending configuration changes

Now that you've created and set initial configuration, you must apply them. When you apply configuration changes, tsm will verify the settings you've set before committing them.

To apply configuration changes to Tableau Server, run this command:

`tsm pending-changes apply`

If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server-linux/en-us/cli_pending-changes.htm#pending-changes-apply).

Once this command has completed, TSM processes are running, and Tableau Server is configured but is not running.

### Verify LDAP configuration (Optional)

If your identity store uses LDAP, then we recommend verifying LDAP connectivity before proceeding.

To do so, run the following commands before you initialize the server:

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

User and group names must be valid names that exist in the LDAP server that you are connecting to. If your LDAP connection is set up correctly, then the user or group attributes will be returned to the shell. If your connection is not set up correctly, then an error will be returned.

### Initialize and start Tableau Server

- To initialize and start Tableau Server, use the `--start-server` option:
    
    `tsm initialize --start-server --request-timeout 1800`
    
    This saves time by starting the server running after initialization.
- If you are going to reconfigure Tableau Server after initialization, leave the `--start-server` option off:
    
    `tsm initialize --request-timeout 1800`
    
    This stops the server after initialization.

Start Tableau Server. If you did not use the `--start-server` option during initialization and are finished configuring Tableau Server, use this command to start the server:

`tsm start --request-timeout 900`

**Note:** If you experience timeouts when installing or configuring Tableau Server, you may need to specify a longer timeout. For more information, see [Install fails due to timeouts](https://help.tableau.com/current/server-linux/en-us/troubleshoot_linux.htm#InstallTimeout).

## Next Step

After initialization is complete, create the Tableau Server administrator user account. See [Add an Administrator Account](https://help.tableau.com/current/server-linux/en-us/startup.htm).

## Other articles in this section