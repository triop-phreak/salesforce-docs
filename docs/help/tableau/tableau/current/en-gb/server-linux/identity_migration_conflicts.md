---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e90adb7005e976dbd74747146b9413486556013db7b0542b64d195ce4274665
title: Resolve Identity Migration Conflicts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/identity_migration_conflicts.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/identity_migration_conflicts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5083efcc801514f2e2f0061ce809f1b1e17ebcbae05ca5a7bfda4c56aba5989b
description: Resolve identity conflicts that block the Tableau Server identity migration.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Resolve Identity Migration Conflicts

During the identity migration, Tableau Server might encounter certain user identities that can’t be migrated to use the Identity Service. When user identities can’t be migrated, they become identity conflicts that require you, the administrator, to manually resolve them.

To ensure that user identities are migrated correctly, you must resolve or address all identity conflicts before the identity migration can complete, using the dedicated Identity Migration page.

## Step 1: Resolve identity conflicts

You can resolve identity conflicts in a few ways depending on the conflict type. Regardless of the conflict type, all user identities must be resolved or addressed before you can proceed to [Step 2](#step2) below and before the identity migration process can complete.

When identity conflicts occur, the identity migration will group the conflicts into types. These types help narrow down the reason why the migration is unable to migrate the user identity automatically.

There are a few reasons why identity conflicts can occur. For example, you might see an identity conflict when the migration has identified a Tableau Server user that matches more than one user identity in the external identity store.

When identity conflicts are identified, you can address them using one of the following options:

- **Retry Migration** - This option moves the selected user identities back into the queue to be migrated again. After the migration jobs have run again, it’s possible that the identity conflicts will resolve on their own, the original identity conflicts will occur again or new identity conflicts will occur.
- **Acknowledge** - This option moves the selected user identities to the Acknowledged tab. When you acknowledge user identities, you understand that 1) those users don’t have matching user identities in an identity store and will therefore not be migrated, and 2) those users will be unable to sign in to Tableau Server after you enable the Identity Service in [Step 3](#step3) below.
- **Reevaluate** - When conflicts have already been acknowledged, from the Acknowledged tab, this option moves the selected user identities back to their conflict state. This option gives you the chance to see the original conflict, resolve the conflict or acknowledge the identity conflict again.

### Quick reference: Identity conflicts

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Conflict type</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Applies to configuration</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;font-weight: bold;">Conflict reason</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;font-weight: bold;">Action</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">All failures</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">All</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">This tab captures all identity conflicts categorised in the No matches, Ambiguous, Duplicate, Not local and Unknown tabs.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Retry Migration or Acknowledge</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No matches</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The user identities have no matching users in the external identity store.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Retry Migration or Acknowledge</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ambiguous</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD, LDAP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">For the specified user identities, there is more than one possible match in the external identity store.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Retry Migration, Acknowledge or select one of the suggested user identities</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duplicate</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Two user identities were created using one AD&nbsp;account. This is an artefact of legacy functionality that is not supported in the Identity Service.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Retry Migration or Acknowledge</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Not local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Local</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">User identities that are associated with an identity store that is not local. This conflict occurs because manual changes were made that are not supported.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Retry Migration or Acknowledge</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Unknown</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">All</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">This conflict might indicate an internal Tableau Server error or an identity conflict caused by a reason not listed in this table.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Retry Migration or Acknowledge</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Acknowledged</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">All</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">This tab captures all user identities that will not be migrated. Those users will not be able to sign in to Tableau Server after Tableau Server is configured to use the Identity Service.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Retry Migration or Acknowledge</td></tr></tbody></table>

To resolve a conflict, follow the steps below.

1. Sign in to Tableau Server as an administrator.
2. From the left navigation pane, select Users (or All Sites > Users for a multi-site Tableau Server) and then click the Identity Migration page.

1. Select one or more user identities in the All Failures tab or in one of the conflict-specific tabs.
2. From the Actions drop-down menu, click Retry Migration or Acknowledge.
    
    If you select “Retry Migration”, the user identities might generate different conflict types. In this case, address the conflicts as needed until the All failures tab displays "0" like in the image below.
    
    ![Identity migration summary showing zero failures.](/tableau/current/en-gb/server-linux/en-gb/Img/id_mig_failures_acknowledge.png)
    
    **Note:** User identities that are acknowledged are ignored in Active Directory (AD) and LDAP group syncs moving forward. If users associated with these users’ identities require access to Tableau Server at a later time, see [Troubleshoot Issues with the Identity Migration](https://help.tableau.com/current/server-linux/en-gb/identity_migration_troubleshoot.htm#acknowledged) for more information.

## Step 2: Complete the identity migration

To complete the identity migration, in addition to all identity conflicts being resolved or addressed, all migration jobs have to run before you can enable the Identity Service for Tableau Server.

1. Do _one_ of the following:
    
    - To run the identity migration jobs now, next to the Migration Overview heading, click on the Edit Schedule drop-down arrow, and then select Run Now.
        
        ![Dropdown menu for editing the migration schedule with options to disable or run now.](/tableau/current/en-gb/server-linux/en-gb/Img/id_mig_overview_runnow.png)
    - Alternatively, you can wait for the migration to run during the next scheduled time.
2. From the Identity Migration page, validate that the Migration Overview displays 100% complete.
    
    ![Identity migration progress bar indicating 100% completion.](/tableau/current/en-gb/server-linux/en-gb/Img/id_mig_complete.png)

## Step 3: Configure Tableau Server to use the Identity Service

After the identity migration is complete, configure Tableau Server to use the Identity Service to ensure a more secure and immutable identity structure for the user provisioning and authentication process.

1. Open a command prompt as an administrator on the initial node (where TSM is installed) in the cluster.
2. Run the following commands depending on the version of Tableau Server version you are running:
    
    - For Tableau Server versions 2022.1.8 (and later), 2022.3.10 (and later), 2023.1.6 (and later) and later:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - For Tableau Server versions 2022.1-2022.1.7, 2022.3-2022.3.9 or 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Note:** After running one of the commands above, the dedicated Identity Migration page is removed and no longer accessible. The page is accessible only when `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` is `true` or `tsm authentication legacy-identity-mode` is enabled.

After Tableau Server is configured to use the Identity Service, when users sign in to Tableau Server, Tableau Server searches for their user identities using their identifiers in the configured identity store. From the identifiers, the universal unique identifiers (UUID) are returned and used to match existing Tableau Server user identities. This process then generates sessions for the users and completes the authentication workflow.

## Step 4: Ensure identity pools is enabled

1. Run the following commands:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Note:** Running these commands causes Tableau Server to restart.