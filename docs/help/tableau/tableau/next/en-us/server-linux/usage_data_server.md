---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4727a8719019c81de580827a118223a2f46b15303ad5d74854ae85c01d45e99e
title: Server Usage Data
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/usage_data_server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/usage_data_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d00a80427ff883208284a0ede7f0b3a6fc6752ae7b00f3c5c184df933530bd3
description: Control whether Tableau Server usage data is sent to Tableau.
---
[Skip to main content](#main-content)

# Server Usage Data

The Tableau Server administrator can control whether or not usage data from Tableau Server is sent to Tableau. By default this option is enabled, and can be disabled at initial install, or after installing Tableau Server, using the TSM Web UI or command line. For details about this usage data, see [Tableau Product Usage Data](http://tableau.com/derived-data).

In addition to product usage data, Tableau products send Basic Product Data to Tableau. This data is sent whether or not you have disabled the sending of product usage data. You can disable the sending of Basic Product Data separately. For details, see [Basic Product Data](https://help.tableau.com/v0.0/server-linux/en-us/usage_data_basic_product_data.htm).

## Disable Usage Data Sharing

You can disable the sharing of usage data when you install Tableau Server, or at any time after installation.

### Disabling the sharing of usage data at install

To disable the sharing of usage data with Tableau when you are installing Tableau Server, clear the option during the initial configuration of server. For details, see [Product usage data](https://help.tableau.com/v0.0/server-linux/en-us/config_general.htm#product_data).

### Disabling the sharing of usage data after install

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850. For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/v0.0/server-linux/en-us/sign_in_tsm.htm).
2. Click the Maintenance tab.
3. Under Other Maintenance Tasks, in Server Usage Data, clear Send usage data to improve Tableau features:
    
    ![Product Usage Data message asking for permission to collect information about your feature usage.](/tableau/next/en-us/server-linux/en-us/Img/tsm-ui-server-usage.png)
4. When you are finished, click Pending Changes, and then click Apply Changes and Restart.

If you do not want to share product usage data, disable the option using this tsm configuration command:

tsm configuration set -k shareproductusagedata.enabled -v false

tsm pending-changes apply

If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/en-us/cli_pending-changes.htm#pending-changes-apply).

## Other articles in this section