---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7bcecf2927e159cc174869d8f765aff4e5a2f652338d3275b71343fc579f5fc
title: Verify Registry Permissions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/en-us/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74b10b6527173e07edc5aab03f7899c729efd64bc41d8d4b3a4776a4a9b9e49f
description: Verify and set registry permissions for the Run As service account.
---
[Skip to main content](#main-content)

# Verify Registry Permissions

The account the Tableau Server service runs under needs permission to modify the registry on the local machine.

In a multi-node cluster, the registry permissions are only granted on the tsm node in the cluster.

When you update the Run As service account, TSM will configure the registry permissions on the Tableau computer for the account you specify. It's unlikely that you will need to apply these permissions manually.

Verify that the Run As service account has been granted permissions to the `HKEY_LOCAL_MACHINE\Software\Tableau` registry branch. If the account that you have specified as the Run As service account is a member of the local administrative group or a member of the Domain Admins security group, then the account will not be displayed on the Permissions page.

## Permissions

TSM will grant Read permission and the following Special permissions to these branches:

- Query Value
- Set Value
- Create Subkey
- Enumerate Subkeys
- Notify
- Write DAC
- Write Owner
- Read Control

To view or edit permissions on registry directories:

1. Open the Registry Editor by entering `regedit` in Windows Run, and then clicking **OK**.
2. In Registry Editor, navigate to the directory where you want to view or edit permissions. Right-click the directory, and then click **Permissions...**.
3. In Permissions, on the Security tab, select the Run As service account, and then click **Advanced**.  
    If you are adding your Run As service account, then click **Add** and follow the Windows process for adding a user account to the Security tab. After you have added the account, then select the Run As service account, and then click **Advanced**
4. In Advanced Security Settings. on the Permissions tab, select the Run As service account, and then click **Edit**.
5. On the Permission Entry, under Basic permissions, verify that **Read** and **Special permissions** are selected. Verify that **Only apply these permissions to objects and/or containers within this container** is not selected.
6. To view or edit Special permissions, click **Show advanced permissions**.
7. Under Advanced permissions, verify that the permissions enumerated at the beginning of this topic are selected. Verify that **Only apply these permissions to objects and/or containers within this container** is not selected.
8. If you have set new permissions, then click **OK**through the multiple windows to finish. If you have viewed permissions and not edited anything, then click **Cancel** to close all windows.