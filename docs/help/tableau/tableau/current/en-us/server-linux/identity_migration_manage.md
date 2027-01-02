---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98afccc90569cc327a01b412020f857f28e977bc644dd25d3fbcb250388cb459
title: Manage the Identity Migration
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/identity_migration_manage.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/identity_migration_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c72eee0dd17e1383e937b977e65556ba71e26950f7abb65af063da89649d2f30
description: Monitor and manage identity migration jobs and settings on Tableau Server.
products:
  - Tableau Server
---
[Skip to main content](#main-content)

# Manage the Identity Migration

As an administrator, you can monitor and manage the identity migration, including changing when the migration jobs run, through the dedicated Identity Migration page available from Tableau Server’s Users page. This page is available for the duration of the migration process.

![Identity migration overview page.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_main.png)

The migration jobs are designed to run in the background without interrupting or interfering with the use of Tableau Server. If needed, however, you can make adjustments that affect how frequently migration jobs run, when the migration jobs run, and how long the migration jobs can run.

Generally, the migration can take anywhere from 3 minutes to 10 days, depending on the size of your Tableau Server deployment and any changes to the default settings you make during the migration. For example, if you have 10,000 users, the migration can take about 30 minutes.

**Note:** While the migration jobs are running, all authentication and user-related capabilities work normally.

## Manage identity migration jobs

You can manage the following aspects of the identity migration.

Resolve identity conflicts

To review the identity conflicts you might encounter during the migration, see [Resolve Identity Migration Conflicts](https://help.tableau.com/current/server-linux/en-us/identity_migration_conflicts.htm).

Change daily migration job schedule

1. Sign in to Tableau Server as an administrator.
2. From the left navigation pane, select Users (or All Sites > Users for a multi-site Tableau Server) and then click the Identity Migration page.

1. Next to the Migration Overview heading, click the Edit Schedule button.
2. In the Edit Schedule dialog box, change when and how frequently jobs can run.
    
    **Note:** You can ignore the Priority and Execution options in this dialog box.
    
    ![Edit Schedule dialog with options for editing the frequency of migrations.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_schedule.png)
3. When finished, click Update.

Initiate a migration job

1. Sign in to Tableau Server as an administrator.
2. From the left navigation pane, select Users (or All Sites > Users for a multi-site Tableau Server) and then click the Identity Migration page.

1. From any tab, select a user or multiple users.
2. From the Actions menu, select Retry Migration or Acknowledge, depending on what you need to do.
    
    ![Identity Migration actions dropdown menu with options to Retry Migration or Acknowledge.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_actions.png)
3. Next to the Migration Overview heading, click the Edit Schedule drop-down arrow.
4. Select Run Now.
    
    ![Dropdown menu for editing the migration schedule with the option to run now highlighted.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_runnow.png)

Pause the identity migration

1. Sign in to Tableau Server as an administrator.
2. From the left navigation pane, select Users (or All Sites > Users for a multi-site Tableau Server) and then click the Identity Migration page.

1. Next to the Migration Overview heading, click the Edit Schedule drop-down arrow.
2. Select Disable.

Restart the identity migration

1. Sign in to Tableau Server as an administrator.
2. From the left navigation pane, select Users (or All Sites > Users for a multi-site Tableau Server) and then click the Identity Migration page.

1. Next to the Migration Overview heading, click the Edit Schedule drop-down arrow.
2. Select Enable.

## Change identity migration settings

To reduce any potential strain the identity migration might have on your Tableau Server, the migration is configured to run with the default settings listed below.

### Migration settings

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Type</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">tsm command</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;text-align: center;">Default</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Procedure</b>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jobs schedule</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N/A</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3:00 AM, daily until complete</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Configurable from the Identity Migration page, see <a href="#schedule" class="xref">Change daily migration job schedule</a> above.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"> User identity requests per second (rate)</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–rate</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Up to 5</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" rowspan="2">
                                <p>If needed, you can use the <code>tsm authentication identity-migration</code> command to change the migration  settings listed above using the steps below.</p>
                                <ol>
                                    <li value="1">Open a command prompt as an admin on the initial node (where TSM is installed) in the cluster.</li>
                                    <li value="2">
                                        <p>Run one or both of the commands described in <a href="https://help.tableau.com/current/server-linux/en-us/cli_authentication_tsm.htm#tsm_identity_mig_config"><code>tsm authentication identity-migration</code></a>.</p>
                                        <p>For example, to change the individual job runtime and rate from their default values, you can run the following command:</p>
                                        <p><code>tsm authentication identity-migration configure --job-run-time 180 --rate 3</code>
                                        </p>
                                    </li>
                                </ol>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Individual job runtime</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>tsm authentication identity-migration configure -–job-run-time</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">120 minutes</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><a name="enable"></a>Enable identity migration</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>tsm configuration set -k features.IdentityMigrationBackgroundJob</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>false</code>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>By enabling the identity migration, Tableau Server can use the Identity Service to store and manage user identity information.</p>
                                <ol>
                                    <li value="1">
                                        <p>Open a command prompt as admin on the initial node (where TSM is installed) in the cluster.</p>
                                    </li>
                                    <li value="2">
                                        <p>Run the command the following command:</p>
                                        <p><code>tsm configuration set -k features.IdentityMigrationBackgroundJob -v true</code>
                                        </p>
                                    </li>
                                </ol>
                                <p><b>Note:</b> The identity migration and the  Identity Service  is a prerequisite for certain capabilities like <a href="https://help.tableau.com/current/server-linux/en-us/identity_pools.htm" target="_blank">identity pools</a>. For more information about the tsm command, see <a href="https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm#identity_migration" class="xref">features.IdentityMigrationBackgroundJob</a>.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Disable identity migration

If you’ve upgraded to Tableau Server versions 2021.4.21, 2022.1.17, 2022.3.9, and 2023.1.5, you might need to disable the identity migration. By disabling the identity migration, Tableau Server cannot use the Identity Service to store and manage user identity information.

1. Open a command prompt as admin on the initial node (where TSM is installed) in the cluster.
2. Run the following command:
    
    `tsm configuration set -k features.IdentityMigrationBackgroundJob -v false`

**Note:** The identity migration and the Identity Service is a prerequisite for certain capabilities like [identity pools](https://help.tableau.com/current/server-linux/en-us/identity_pools.htm).

## Complete the identity migration and configure the Identity Service

After all user conflicts are resolved or addressed and migration jobs run, you must configure Tableau Server to use the Identity Service to complete the identity migration process.

### Step 1: Validate and complete the identity migration

1. Sign in to Tableau Server as an administrator.
2. From the left navigation pane, select Users (or All Sites > Users for a multi-site Tableau Server) and then click the Identity Migration page to verify the migration has started.
    
    You can monitor and manage its progress using the dedicated Identity Migration page available from Tableau Server’s Users page. For more information, see [Manage the Identity Migration](#).
3. Resolve or acknowledge all identity conflicts as described in [Resolve Identity Migration Conflicts](https://help.tableau.com/current/server-linux/en-us/identity_migration_conflicts.htm) so that All failures tab displays "0" like in the image below.
    
    ![Identity migration summary showing zero failures.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_failures_acknowledge.png)
4. Do _one_ of the following:
    
    - To run the identity migration job now, next to the Migration Overview heading, click the Edit Schedule drop-down arrow, and then select Run Now.
        
        ![Dropdown menu for editing the migration schedule with options to disable or run now.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_overview_runnow.png)
    - Alternatively, you can wait for the migration job to run during the next scheduled time.
5. After the migration completes, from the Identity Migration page, validate that the Migration Overview shows 100% complete.
    
    ![Identity migration progress bar indicating 100% completion.](/tableau/current/en-us/server-linux/en-us/Img/id_mig_complete.png)

### Step 2: Configure Tableau Server to use the Identity Service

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

### Step 3: Enable identity pools

1. Run the following commands:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**Note:** Running these commands causes Tableau Server to restart.