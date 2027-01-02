---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 405435334d1c076056e235d8931f0e133e86fc15e1b06d9f0d6a04347659080f
title: About the Identity Migration
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/identity_migration.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/identity_migration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66e26b5179852d11d660907d7af052d3ab3a95ff3f426696a2accf7ec088fc8c
description: Run the identity migration to move Tableau Server to use the Identity Service.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# About the Identity Migration

Beginning in version 2022.1, Tableau Server stores and manages identity information using the Identity Service. Identity migration is a prerequisite for configuring and using [identity pools](https://help.tableau.com/current/server-linux/en-us/identity_pools.htm).

> [!WARNING]
> 
> **Important:** If you don't plan to use the identity pools capability, we recommend that you don't run the identity migration. Running the identity migration without plans to use identity pools won't provide benefits to your Tableau Server deployment.

For existing deployments, if upgrading Tableau Server to version 2022.1 (or later) and restoring a backup of Tableau 2021.4 (or earlier), you can start the identity migration after Tableau Server upgrade completes to populate the new Identity Service. The identity migration populates supplemental Identity Service tables for all Tableau Server users, which are then used to authenticate users through the Identity Service. The migration runs in the background and won’t interrupt or interfere with your users' use of Tableau Server.

As an administrator, you can monitor and manage the migration, including changing when the migration runs or resolving any potential migration conflicts, through a dedicated **Identity Migration** page available from Tableau Server’s Users page. This page is available for the duration of the migration process.

## Summary of steps for existing deployments

For new and existing deployments, you must configure Tableau Server to use the Identity Service after the migration completes to take advantage of the identity structure improvements and configure identity pools.

> [Step 1: Before you begin](#step1)
> 
> [Step 2: Enable new schema and sign-in capability](#step2)
> 
> [Step 3: Start the identity migration](#step3)
> 
> [Step 4: Complete the identity migration](#step4)
> 
> [Step 5: Configure Tableau Server to use the Identity Service](#step5)
> 
> [Step 6: Enable identity pools](#step6)

### Key terms

- **Identity Service** - a service in Tableau Server 2022.1 (and later) that is responsible for the administration of user identities, including authentication and provisioning. The service uses an identity schema where user identities are represented by Identity Service tables and the legacy "system\_users" table.
- **Identity pools** - an identity management tool that uses provisioning and authentication information to enable user access to Tableau Server. Identity pools enable a more centralized and flexible identity management workflow built on the Identity Service for the storage and management of user identities in Tableau Server.
- **Legacy identity store mode** - a limited identity schema used by Tableau Server 2021.4 (and earlier), where user identities are only represented by the legacy "system\_users" table.
- **Identity migration** - the auditing process that evaluates existing Tableau Server user identities, queries the upstream external identity stores for additional identity information (as appropriate), and imports that additional identity information to the Identity Service.
- **External identity store** - an identity store type external and upstream to Tableau Server where all identity information is stored and managed by an external directory service (Active Directory (AD) or LDAP). If configured, Tableau Server synchronizes to the external directory so that a copy of the identity information exists in Tableau Server.
- **Local identity store** - an identity store type provided by Tableau Server. If configured, Tableau Server stores and manages identity information in the Tableau Server repository without any configured external directory for this information.
- **System user** - a Tableau Server user. A user corresponds to a sign-in record ("system\_users") in both the Identity Service (through the "system\_users\_identities" table) and legacy identity store mode. A "system\_users" record can potentially have multiple user identities associated with it and enabled to sign in to multiple sites. The link between a "system\_users" record and sites is defined in the "users" table.

### Purpose of the identity migration

When you create a Tableau Server backup, identity information is saved in the identity schema used by the version of Tableau Server the backup was created for. The migration is necessary to populate identity information from the identity schema used in the backup to the identity schema used by the Identity Service.

**Identity schema of Tableau Server 2021.4 and earlier**

![A diagram of an application service with two boxes labeled "system\_users" and "domains."](/tableau/current/en-us/server-linux/en-us/Img/id_mig_tables_legacy.png)

The identity schema used by the legacy identity store mode consists of two tables, "system\_users" and "domains."

**Identity schema of Tableau Server 2022.1 and later**

![A diagram that illustrates the database tables for the identity service.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_tables.png)

The identity schema used by the Identity Service includes the legacy "system\_users" tables and supplemental Identity Service tables (\*\_identity\_stores and \*identities) that capture more identity information. The additional tables help reduce issues that can be caused by upstream changes in the external identity stores.

### What happens during the identity migration

When information about user identities are migrated, identity information stored in the legacy "system\_users" table are supplemented with the Identity Service tables.

The type of Identity Service tables that the identity information is supplemented with depends on which identity store type Tableau Server is configured for: local, Active Directory (AD), or Lightweight Directory Access Protocol (LDAP).

- For **AD** identity store types, Identity Service tables only inherit unambiguous attributes or attributes that are not stored in the same database record.
    
    For example, sAMAccountNAme and userPrincipalName (UPN) can be stored in the same name record of a legacy "systems\_users" table, which can occur as a result of a complex series of rules. In most cases, the migration is able to correctly interpret and successfully migrate the user identity. However, if the migration produces ambiguous results, you must either manually acknowledge the ambiguity or manually resolve the conflict using the dedicated Identity Migration page. For more information, see [Resolve Identity Migration Conflicts](https://help.tableau.com/current/server-linux/en-us/identity_migration_conflicts.htm).
- For **LDAP** identity store types, like AD identity store types, Identity Service tables only inherit unambiguous attributes. In most cases, the migration is able to correctly interpret and successfully migrate the user identity. However, if the migration produces ambiguous results, you must either manually acknowledge the ambiguity or manually resolve the conflict using the dedicated Identity Migration page. For more information, see [Resolve Identity Migration Conflicts](https://help.tableau.com/current/server-linux/en-us/identity_migration_conflicts.htm).
- For **Local** identity store types, Identity Service tables inherit the user and domain fields directly. This means, no additional information or manual resolution is required from you. When Tableau Server is configured for this type of identity store, migration of users identities happens after the Tableau Server backup restore process.

## Perform the identity migration

### Step 1: Before you begin

Before you begin, identify your Tableau Server version and upgrade method (if applicable) below to determine next steps in the identity migration.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrading From</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrading To</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">Upgrade Method</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">Next Steps</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/a</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions:
2022.1.0 (and later), 2022.3.0 (and later), 2023.1 (and later), and later 
</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">New installation</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Go to <a href="#step2">Step 2</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions: 2022.1-2022.1.7, 2022.3-2022.3.9, or 2023.1-2023.1.5</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions: 2022.1.8 (and later), 2022.3.10 (and later), 2023.1.6 (and later), and later</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/a</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Have you enabled the new schema for sign in (i.e., <code>wgserver.authentication.legacy_identity_mode.enabled -v false</code>)?</p>
                                <ul>
                                    <li>
                                        <p>If no, go to <a href="#step2">Step 2</a>.</p>
                                    </li>
                                    <li>
                                        <p>If yes, go to <a href="#step6">Step 6</a>.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions:&nbsp;2021.4.x or earlier</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Server versions: 2022.1.8 (and later), 2022.3.10 (and later), 2023.1.6 (and later),  and later</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/a</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Go to <a href="#step2">Step 2</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server versions: 2021.4.x or earlier</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Tableau Server versions: 2022.1.0-2022.1.7, 2022.3.0-2022.3.9, or 2023.1.0-2023.1.5</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">If you’re performing a <b>Blue/Green upgrade</b> or <b>manually upgrading</b> Tableau Server by 1) installing Tableau Server on a new machine and then 2) <b>backing up and restoring Tableau Server using the <a href="https://help.tableau.com/current/server-linux/en-us/cli_maintenance_tsm.htm#tsm">tsm maintenance (backup and restore)</a> commands</b>, you’re required to take some additional steps to initiate the migration.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Go to <a href="https://help.tableau.com/current/server-linux/en-us/identity_migration_troubleshoot.htm" class="xref">Troubleshoot Issues with the Identity Migration</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">If you’re doing an <b>“in-place” single-server or multi-node upgrade</b> of Tableau Server using the method described here, there are no additional steps required from you to initiate the migration. The migration  initiates after Tableau Server upgrade to version 2022.1 (or later) is complete. </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Go to <a href="#step2">Step 2</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">If you’re <b>manually upgrading</b> Tableau Server by 1) installing Tableau Server on a new machine and then 2) <b>exporting and importing configuration and topology information using <a href="https://help.tableau.com/current/server-linux/en-us/cli_settings_tsm.htm">tsm settings (export and import)</a> commands</b>, there are also no additional steps required from you to initiate the migration. The migration initiates after the import process completes on the new Tableau Server machine. </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Go to <a href="#step2">Step 2</a>.</td>
                        </tr>
                    </tbody>
                </table>

### Step 2: Enable new schema and sign-in capability

Before starting the identity migration, the new identity schema must be enabled by the tsm command [features.NewIdentityMode](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm#identity_mode_new); and to continue allowing sign-in to Tableau Server while the identity migration process takes place by the [wgserver.authentication.legacy\_identity\_mode.enabled](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm#legacy_identity_mode) or [tsm authentication legacy-identity-mode <commands>](https://help.tableau.com/current/server-linux/en-us/cli_authentication_tsm.htm#tsm_identity_mig_legacy) tsm commands.

1. Open a command prompt as admin on the initial node (where TSM is installed) in the cluster.
2. Run the following command:
    
    ```
    tsm configuration set -k features.NewIdentityMode -v true
    ```
3. Run the following commands depending on the version of Tableau Server you're running:
    
    - For Tableau Server versions 2022.1.8 (and later), 2022.3.10 (and later), 2023.1.6 (and later), and later:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v true
        tsm pending-changes apply
        ```
    - For Tableau Server versions 2022.1.0-2022.1.7, 2022.3-2022.3.9, or 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode enable
        tsm pending-changes apply
        ```
    
    **Note:** Running these commands causes Tableau Server to restart.

### Step 3: Start the identity migration

**Note:** If you’ve upgraded to Tableau Server versions 2022.1-2022.1.7, 2022.3-2022.3.9, or 2023.1-2023.1.5, the identity migration starts by default and you can skip to [Step 4: Complete the identity migration](#step4) below.

To start the identity migration, you must enable the identity migration capability by using the tsm command [features.IdentityMigrationBackgroundJob](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm#identity_migration).

1. Run the following command:
    
    ```
    tsm configuration set -k features.IdentityMigrationBackgroundJob -v true
    ```

After the identity migration begins, you’ll see a notification in Tableau Server that links you to the Identity Migration page. The Identity Migration page is where you can monitor the status of the identity migration and identity conflicts that need to be resolved.

### Step 4: Complete the identity migration

**Note**: Skip this step for new installations.

To complete the identity migration, all identity conflicts must be resolved or acknowledged before you can enable the Identity Service for Tableau Server.

1. Sign in to Tableau Server as an administrator.
2. From the left navigation pane, select Users (or All Sites > Users for a multi-site Tableau Server) and then click the Identity Migration page to verify the migration has started.
    
    You can monitor and manage its progress using the dedicated Identity Migration page available from Tableau Server’s Users page. For more information, see [Manage the Identity Migration](https://help.tableau.com/current/server-linux/en-us/identity_migration_manage.htm).
3. Resolve or acknowledge all identity conflicts as described in [Resolve Identity Migration Conflicts](https://help.tableau.com/current/server-linux/en-us/identity_migration_conflicts.htm) so that All failures tab displays "0" like in the image below.
    
    ![Identity migration summary showing zero failures.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_failures_acknowledge.png)
4. Do _one_ of the following:
    
    - To run the identity migration job now, next to the Migration Overview heading, click the Edit Schedule drop-down arrow, and then select Run Now.
        
        ![Dropdown menu for editing the migration schedule with options to disable or run now.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_overview_runnow.png)
    - Alternatively, you can wait for the migration job to run during the next scheduled time.
5. After the migration completes, from the Identity Migration page, validate that the Migration Overview shows 100% complete.
    
    ![Identity migration progress bar indicating 100% completion.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_complete.png)

### Step 5: Configure Tableau Server to use the Identity Service

After the identity migration is complete, configure Tableau Server to use the Identity Service.

1. Open a command prompt as an administrator on the initial node (where TSM is installed) in the cluster.
2. Run the following commands depending on the version of Tableau Server version you are running:
    
    - For Tableau Server versions 2022.1.8 (and later), 2022.3.10 (and later), 2023.1.6 (and later), and later:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - For Tableau Server versions 2022.1-2022.1.7, 2022.3-2022.3.9, or 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **Note:** After running one of the commands above, the dedicated Identity Migration page is removed and no longer accessible. The page is accessible only when `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` is `true` or `tsm authentication legacy-identity-mode` is enabled.

After Tableau Server is configured to use the Identity Service, when users sign in to Tableau Server, Tableau Server searches for their user identities using their identifiers in the configured identity store. From the identifiers, the universal unique identifiers (UUID) are returned and used to match existing Tableau Server user identities. This process then generates sessions for the users and completes the authentication workflow.

### Step 6: Enable identity pools

When you’ve completed the identity migration and enabled the Identity Service, enable the identity pools capability in preparation for configuring [identity pools](https://help.tableau.com/current/server-linux/en-us/identity_migration_manage.htm).

1. Run the following commands:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Note:** Running these commands causes Tableau Server to restart.

## Other articles in this section