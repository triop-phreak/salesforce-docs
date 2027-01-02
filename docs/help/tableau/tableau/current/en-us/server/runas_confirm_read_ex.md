---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73b354ecb97bb3db15f96740bbee29a422c0973fa4cb34e15b1c2a542616601a
title: Verify Folder Permissions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/en-us/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be4c2e09d9354b19ca68482f4a8b4bd4a278ace692d462aa436a3f8bfe71a085
description: Understand folder permissions required by the Run As service account.
---
[Skip to main content](#main-content)

# Verify Folder Permissions

The account the Tableau Server service runs under is referred to as the Run As service account. The Run As service account needs permission to specific folder resources on the Windows computer.

This topic provides:

- An accounting of the permissions that are required by the Run As service account.
- Information about installing Tableau Server in non-default locations.
- How to reapply permissions on an existing Run As service account using TSM.

This topic refers to the drive where Windows is installed as the _system drive_. The system drive is equivalent to the Windows environmental variable, `%WINDIR%`. The drive where Tableau Server is installed is referred to as the _install drive_.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"> <col style="width: 20%;"> <col style="width: 40%;"> <col style="width: 20%;"></colgroup><tbody><tr><th>Resource</th><th>System or install drive</th><th>File Path</th><th>Permissions required</th></tr><tr><td>folder</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>Read, List folder contents</td></tr><tr><td>executable</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>Read &amp; execute</td></tr><tr><td>Drive root</td><td>install</td><td>root, for example, <code>Local Disk (C:)</code></td><td>Read, List folder contents</td></tr><tr><td>folder</td><td>install</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>Modify</td></tr><tr><td>folder</td><td>install (on system drive)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>Modify</td></tr><tr><td>folder</td><td>install (on non-system drive)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>Modify</td></tr></tbody></table>

When you update the Run As service account in TSM, a background process will configure the folder permissions on the Tableau computer for the Run As service account that you specify.

In this case, where you are installing on the system drive into the default folder (C:\\Program Files\\Tableau), the configuration of folder permissions will be handled by TSM. You do not need to verify or change any folder permissions for this scenario. If you install Tableau Server onto a different drive, you will need to manually configure some permissions.

## Installing in a non-default location

If you are installing Tableau Server in a non-default location on a different drive, then you will need to configure permissions on the installation folder for Run As service account as well as the predefined local accounts: Network Service, Local Service, and System.

The following table describes the permissions that are applied if you install Tableau Server in a non-default location. All of these permissions are set on the installation folder, and are inherited by the subfolders and files in the installation folder. These permissions are configured by the Tableau Setup program and are also reconfigured whenever you upgrade Tableau Server to a new version. Changing permissions on these folders may impair functionality.

For more information about different accounts used by Tableau Server, see [Windows Accounts and Permissions](https://help.tableau.com/current/server/en-us/security_windows_accounts_perms.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"> <col style="width: 50%;"></colgroup><tbody><tr><th>Set permissions for this account:</th><th>Permissions required</th></tr><tr><td>The user account that is used to install and upgrade Tableau Server</td><td>Full control</td></tr><tr><td>The user account that is used to run TSM&nbsp;commands</td><td>Full control</td></tr><tr><td>System account</td><td>Full control</td></tr><tr><td>Run As service account, Network Service, and Local Service</td><td>Read &amp; execute</td></tr></tbody></table>

## Reapplying folder permissions

In some organizations, Group Policy or other system management solutions are used to standardize permissions and accounts on application servers. If your organization runs a such a solution, be sure to configure the system to accommodate the folder permissions required by the Run As service account. If the folder permissions for the Run As service account have been changed, you can use TSM to reapply the permissions. See [Changing an existing domain Run As service account to a different account](https://help.tableau.com/current/server/en-us/runas_acct.htm#Reapplyi).