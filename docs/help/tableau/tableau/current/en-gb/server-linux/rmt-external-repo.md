---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfc47bec027f873ce78bbee3c216f53968f76721485ade1b8b81de4195ef73ae
title: External Repository for Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/rmt-external-repo.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/rmt-external-repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4dd01389f4049884d378e8a4bccbd374930ae99a92e3a08f260d2c1bc1e21d32
description: Configure an external PostgreSQL repository for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# External Repository for Tableau Resource Monitoring Tool

The Tableau Resource Monitoring Tool uses a PostgreSQL database as its repository to gather and store Tableau Server monitoring data that is used to provide performance and usage information. This database is separate from the Tableau Server database.

Before the 2022.3 release, this PostgreSQL repository was automatically installed with the RMT Server on the same machine as the RMT Server, and this was the only option available. Starting in version 2022.3, you can reconfigure RMT Server to use an externally hosted PostgreSQL database instead of the locally installed database. When RMT Server is configured to use an externally hosted PostgreSQL database, we refer to it as the external repository.

The supported platform for hosting the external repository is an AWS RDS instance. Hosting the repository database externally allows you to manage the availability, backups and disaster recovery of the repository component of the RMT Server.

With the addition of this option to configure an external repository, RMT Server can be configured in the following ways:

- **Continue to use the locally installed repository:** This means that the PostgreSQL database that is automatically installed with RMT Server on the same machine will be used as the repository for RMT Server, and no further changes are made to this configuration.
- **Configure RMT Server to use an external repository:** This means that the PostgreSQL database that RMT uses is hosted external to RMT Server. This requires making some configuration changes post installation. Currently only AWS RDS instances are supported as the hosting platform for PostgreSQL database.

In order to set up and manage the external repository, you should have a good understanding of the AWS RDS platform and PostgreSQL database. We recommend that you use the [documentation on the AWS site](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html) for platform-related instructions.

You will also need to know how to configure and manage the external repository configuration for Resource Monitoring Tool. This topic will provide you with that information in the sections below.

## New installation of Resource Monitoring Tool

The instructions detailed in this section apply to a new installation of Resource Monitoring Tool. If you have an existing deployment of RMT and want to move to an external repository configuration, see the [Existing Resource Monitoring Tool installation](#Migratin) section of this topic.

When you install RMT Server, it automatically installs the repository database on the same machine as the RMT Server. The process to configure the external repository is a post-installation configuration where you will reconfigure RMT Server to use an externally hosted PostgreSQL database.

Use the following steps to install Resource Monitoring Tool and reconfigure RMT Server to use an external repository:

1. **Create the external repository:** Create an RDS instance to host the external repository with the following recommendations.
    
    - **Minimum recommended PostgreSQL instance specifications:**
        
        - db.m6g.2xlarge (8 vcpu, 32 GiB RAM)
        - SSD Storage with 500 GB disk space
    - **Instance configuration values:**
        - Max. Worker Processes: Total Logical Processors
        - Max. Workers per Gather: Min. (Total Logical Processors / 2, 4)
        - Max. Parallel Workers: Total Logical Processors
        - Max. Parallel Maintenance Workers: Min. (Total Logical Processors / 2, 4)
        - Shared Buffers: Total Memory / 4
        - Effective Cache Size: 75% of Total Memory
        - Maintenance Work Memory: Total Memory / 16 Linux, Max. 2 GB – 1 MB in Windows
        - Wal Buffers: Derived from Shared Buffers, likely around 16 MB
        - Work Memory: Derived from Shared Buffers and Max. Workers per Gather
    
    To learn how to create and connect to a PostgreSQL DB instance on AWS, see [this page on AWS documentation site](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.PostgreSQL.html).
2. **Install RMT:** Follow the instructions [Install the RMT Server Using Command Line](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-master-install-cli.htm) to install RMT Server, but **skip the steps for creating an environment. You will do that later after configuring RMT Server to use the external repository**. **Note that this will initially install a local PostgreSQL database.**
3. **Test the connection to the external repository:** Test the connection to the new database using psql, a PostgreSQL administrative tool that is installed with the RMT Server;
    
    - Navigate to the 'bin' folder of the locally installed PostgreSQL installation directory.
        
        `/var/opt/tableau/tabrmt/prerequisites/postgresql<version number>/bin`
    - Run the following command to test the connection. Substitute your own value below for **aws\_rds\_servername** and provide the PostgreSQL password you created in AWS when prompted.
        
        `psql -h <aws_rds_servername> -p 5432 -d postgres -U postgres`
        
        If you receive an error at this point and cannot connect successfully, review the parameter values in the command against the values from the AWS RDS console.
    - Once the connection has been successfully established, you can close the psql session with the following command:
        
        `\q`
4. Run `rmtadmin master-setup` **to configure RMT Server to use the external repository**. Use the following command examples and edit the command to reflect your Resource Monitoring Tool installation path, AWS RDS instance name, port number and the RDS PostgreSQL admin user password:
    
    - Navigate to the Resource Monitoring Tool RMT Server installation directory:
        
        `sudo /var/opt/tableau/tabrmt/master`
    - Run the command to configure external repository:
        
        `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`
5. Now **create an environment** and download the bootstrap file:
    
    - Run the following command to create an environment:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
    - Download the bootstrap file to register Agents:
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
        
        The steps are described in full detail here: [Install the RMT Server Using Command Line](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-master-install-cli.htm).
6. Follow the instructions [Install the Agent Using Command Line](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-agent-install-cli.htm) to Install and register Agents on Tableau Server Nodes.

## Existing Resource Monitoring Tool installation

In this release, to configure external repo, you will essentially have to start with a new installation of Tableau Resource Monitoring Tool using the steps described in the [above section](#New).

## Upgrade best practices

Here are the general steps you need to follow if you want to upgrade Tableau Resource Monitoring Tool and migrate to an external repository at the same time:

**Migration with environment recreation:**

1. [Upgrade RMT Server and all Agents](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-upgrade.htm) to 2022.3 or later.
2. Steps 2–4 are very similar to the steps you would take to do a new installation – see [New installation of Resource Monitoring Tool](#New) above. This mainly involves:
    - Creating an AWS PostgreSQL DB instance.
    - Configure RMT Server to use the external repository.
    - Recreate environments and re-register all the Agents.
3. Reconfiguring any custom configurations.

**Note:** You will lose historical data and also need to reconfigure any custom configurations.

### Upgrading when the new version of RMT requires a major version PostgreSQL upgrade

When there is a change in the PostgreSQL major version requirement for Resource Monitoring Tool, it is a best practice to upgrade the external repository PostgreSQL version first before you upgrade Resource Monitoring Tool. More details are provided below. To see if you should upgrade your external repository PostgreSQL version, see the [product compatibility table](#product-compat).

Use the following steps to upgrade RMT and the RDS instance when a PostgreSQL major version upgrade is required

1. Make a backup of your RDS instance. You will need this in case you need to roll back the upgrade. For more information, see [Backing up and restoring an Amazon RDS DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm) topic on the AWS site.
2. Make a copy of the configuration file in the Resource Monitoring Tool directory. The configuration file is located at:
    
    `/var/opt/tableau/tabrmt/master/config.json`
3. Upgrade the RDS instance to the new version of PostgreSQL. For more information, see [Upgrading the PostgreSQL DB engine for Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.html) topic on the AWS site.
4. Upgrade RMT Server. If the upgrade including the database migration is completed successfully, proceed to the next step. If the upgrade fails, see the instructions in this section on how to recover and roll back the upgrade.
5. Upgrade all the Agents on Tableau Server nodes to the new RMT version. For more information, see [Upgrading Resource Monitoring Tool](https://help.tableau.com/current/server-linux/en-gb/rmt-admin-upgrade.htm).

#### Recovering from a failed upgrade

1. Uninstall the upgraded RMT Server.
2. Restore the AWS RDS instance to the version previous to the upgrade. For more information, see the [Backing up and restoring an Amazon RDS DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm) topic on the AWS site.
3. Replace the config file that you backed up prior to the upgrade in the following location. You may have to create this folder as it might have been deleted during uninstallation:
    
    `/var/opt/tableau/tabrmt/master/config.json`
4. Install RMT Server, which installs a local repository.
5. Configure RMT Server to use the external repository:
    
    `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`

### RMT and PostgreSQL version compatibility

This table lists RMT version 2022.3 and later only, because the external repository is only available from version 2022.3 and later.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>RMT Version</td><td>PostgreSQL Version shipped with RMT</td><td>Supported PostgreSQL Version for external repository</td></tr><tr><td>2022.3 – 2024.2</td><td>13.7</td><td>13.7</td></tr><tr><td>2025.0 - 2025.3.2</td><td>15.6</td><td>15.6</td></tr><tr><td>2025.3.3 - 2026.x</td><td>15.14</td><td>15.14</td></tr></tbody></table>

## Who can do this

To install Resource Monitoring Tool, you must have all the following:

- User account with full sudo access.
- Tableau Server Administrator site role.
- Resource Monitoring Tool Administrator account.