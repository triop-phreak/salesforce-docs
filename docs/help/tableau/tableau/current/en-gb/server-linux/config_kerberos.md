---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc2ff1dbf48965a0d5eb02e2e2df231657ea7d52ca41178f32e169b44b9e61a9
title: Configure Kerberos
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/config_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/config_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1015b37fdd6fa50fadf795553c2b2411ae8f10327f0bda3c3c7dd9883faa529c
description: Configure Tableau Server for Kerberos to provide single sign-on across your organization.
---
[Skip to main content](#main-content)

# Configure Kerberos

You can configure Tableau Server to use Kerberos. This allows you to provide a single sign-on (SSO) experience across all the applications in your organisation. Before you configure Tableau Server for Kerberos make sure your environment meets the [Kerberos Requirements](https://help.tableau.com/current/server-linux/en-gb/kerberos_requ.htm).

**Note:** Kerberos constrained delegation for SSO to Tableau Server is not supported. (Constrained delegation for data sources is supported.) For more information, see Single-Sign On (SSO) in [Kerberos Requirements](https://help.tableau.com/current/server-linux/en-gb/kerberos_requ.htm).

To configure Kerberos, you must first enable Kerberos, and then specify a keytab file for user authentication. The keytab file you specify must be configured with the service provider name for the Tableau Server for user authentication. If you are using Kerberos authentication for data sources, those credentials should be included in the single keytab file that you will specify during Kerberos configuration on Tableau Server.

As part of your disaster recovery plan, we recommend keeping a backup of the keytab file in a safe location off of the Tableau Server. The keytab file that you add to Tableau Server will be stored and distributed to other nodes by the Client File Service. However, the file is not stored in a recoverable format. See [Tableau Server Client File Service](https://help.tableau.com/current/server-linux/en-gb/server_process_cfs.htm).

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850. For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server-linux/en-gb/sign_in_tsm.htm).
2. Click User Identity & Access on the Configuration tab and then click Authentication Method.
3. Under Authentication Method, select Kerberos in the drop-down menu.
4. Under Kerberos, select Enable Kerberos for single sign-on (SSO).
5. To copy the keytab file to the server, click Select File, and then browse to the file on your computer.
    
    ![Configure Kerberos screenshot](/tableau/current/en-gb/server-linux/en-gb/Img/tsm-ui-kerberos.png)
6. Click Save Pending Changes after you've entered your configuration information.
7. Click Pending Changes at the top of the page:
    
    ![Tableau Server Manager toolbar indicating that there are pending changes.](/tableau/current/en-gb/server-linux/en-gb/Img/tsm-ui-pending-changes-btn.png)
8. Click Apply Changes and Restart.

1. Copy the keytab file to the computer running Tableau Server and run the following command to set permissions on the file:
    
    `chmod 644 "/path/keytab_file"`
    
    If you are running Tableau Server on in a distributed cluster deployment, then you will need to manually distribute the keytab file to each node and then set the permissions. Copy the keytab file to the same directory on each node in the cluster. After you have copied the keytab file to each node and set permissions on the file, then run the following TSM commands on one node. The configuration will propagate to each node.
2. Type the following command to specify the location and name of the keytab file:
    
    `tsm authentication kerberos configure --keytab-file <path-to-keytab_file>`
3. Type the following command to enable Kerberos:
    
    `tsm authentication kerberos enable`
4. Run `tsm pending-changes apply` to apply changes.
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server-linux/en-gb/cli_pending-changes.htm#pending-changes-apply).

## Confirm your SSO configuration

Once Tableau Server has restarted, test your Kerberos configuration from a web browser on a different computer by typing the Tableau Server name in the URL window:

![A blank web browser window displays "http://tableau\_server" in the address bar.](/tableau/current/en-gb/server-linux/en-gb/Img/saml_browser.png)

You should be automatically authenticated to Tableau Server.