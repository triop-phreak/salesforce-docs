---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a87990b334acad52e4a6422a228b28ba4029c3c288641bd718f07c6351066756
title: Tableau Server External Repository
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server_external_repo.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server_external_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8e33e7b9c906f22a00ff1537df14a4919dd6dd2087ad718825b711f4e94d150
description: Overview of the Tableau Server External Repository on a PostgreSQL database.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Tableau Server External Repository

The Tableau Server Repository is a PostgreSQL database that stores data about all user interactions, extract refreshes, and more.

The repository can be installed as locally on the same nodes as the Tableau Server or installed externally:

- **Local repository:**  The PostgreSQL Database is installed and deployed locally, meaning it is deployed along with Tableau Server.
- **External repository:**  The PostgreSQL Database is deployed externally.  The external repository can be installed on Amazon RDS, Azure Database, Google Cloud, or as a stand-alone installation.

For more information about what Tableau Server Repository is in general, see:

- [About the Tableau Server Data Dictionary](https://help.tableau.com/current/server-linux/en-us/data_dictionary.htm)
- [Collect Data with the Tableau Server Repository](https://help.tableau.com/current/server-linux/en-us/perf_collect_server_repo.htm)

The supported hosts for the external repository are:

- Amazon RDS - Beginning in version 2019.3
- Azure Database - Beginning in version 2020.4
- Stand-alone PostgreSQL Instance - Beginning in version 2021.2
- Google Cloud SQL for PostgreSQL Instance - Beginning in version 2021.4

This topic is an overview of the Tableau Server external repository.

## External Repository Considerations

Both Amazon RDS and Azure Database offer better scalability, reliability, high availability and security built-in for PostgreSQL. By integrating more closely with these cloud offerings, you will be able to take advantage of these additional benefits.

If you are setting up a stand-alone PostgreSQL instance, you must set up and manage high availability and scale as needed.

**Important:** Do not directly modify the repository. Doing so can break Tableau Server. Any customer modifications of the repository will make your installation unsupportable by Tableau.

### Cloud Platform

When using a cloud platform to host your external repository, you have the option of running PostgreSQL instances on hosted infrastructure and managing them yourself or choosing the fully managed service option.

- **Self-managed:** Setting up and managing PostgreSQL instances on hosted infrastructure yourself. For example, if you are using AWS as your cloud platform, you can use EC2 instances to run, manage and maintain PostgreSQL instances.
- **Fully managed:** Select a fully managed service. For example, if you are using AWS as your cloud platform, you can use the RDS option to host your external repository.

One of the key considerations when making a choice between self-managed and fully managed is that in a self-managed option you have the most control but with it comes the responsibility of maintaining the VMs and many database administrative tasks. A fully managed option offers ease of setup, configuration management, and maintenance.

Here is a more comprehensive list of things to consider when choosing between the two:

- Setup and maintenance requirements.
- High availability and disaster recovery options
- Performance, Scalability, and Monitoring capabilities
- Security maintenance
- Operational costs, service costs, personnel costs.

Here is an example of how the two options can be compared for Azure on the Microsoft site: [Choose the right PostgreSQL server option in Azure](https://docs.microsoft.com/en-us/azure/postgresql/overview-postgres-choose-server-options),

## Requirements

- Your Tableau Server must be using the following versions:
    
    - 2019.3 or later to use with AWS
    - 2020.4 or later to use with Azure.
        
        For the right version of PostgreSQL to use, see [Azure Database for PostgreSQL Flexible Server .](https://azure.microsoft.com/en-us/updates/azure-database-for-postgresql-flexible-server-now-in-preview/)
    - 2021.2 or later to use with stand-alone PostgreSQL instance. (Can be used for on-premises, Azure VM, or AWS EC2 installations).
    - 2021.4 or later to use with Google Cloud for both PostgreSQL Instance or a stand-alone PostgreSQL on Google Cloud VM.
- Your Tableau Server must have the Advanced Management keys activated.
- Depending on where you are planning to host the External Repository, you will need to be familiar with one of the following:
    
    - Amazon RDS Database setup and management.
    - Azure Database setup and management.
    - PostgreSQL database setup and management as a standalone installation.
    - Google Cloud PostgreSQL instance setup and management

## Versioning

You must be running the correct version of PostgreSQLfor standalone Tableau Server repository. The following table shows Tableau Server version compatibility.

**Note:** The maximum compatibility version for any Tableau Server version is the minimum major version or any minor update to that. For example, if the PostgreSQL minimum compatible version is 17.7, the maximum compatible version is 17.x where <x> is equal to or higher than 7.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Tableau Server versions</th>
                            <th>PostgreSQL&nbsp;minimum compatible versions</th>
                        </tr>
                        <tr>
                            <td>
                                <p>2022.3.0 - 2022.3.7</p>
                                <p>2023.1.0 - 2023.1.4</p>
                            </td>
                            <td>13.7</td>
                        </tr>
                        <tr>
                            <td>
                        2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td>
                            <td>13.11</td>
                        </tr>
                        <tr>
                            <td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td>
                            <td>13.14</td>
                        </tr>
                        <tr>
                            <td>2024.0 - 2024.2.8</td>
                            <td>15.6</td>
                        </tr>
                        <tr>
                            <td>
                        2024.2.9 - 2024.2.13
                        <p>2025.1.0 - 2025.1.6</p></td>
                            <td>15.10</td>
                        </tr>
                        <tr>
                            <td>
                        
                        2024.2.14 - 2024.2.16                         <p>2025.1.7 - 2025.1.9                        </p></td>
                            <td>15.13</td>
                        </tr>
                        <tr>
                            <td>
                                <p>2024.2.17</p>
                                <p>2025.1.10</p>
                                <p>2025.3 - 2025.3.5</p>
                            </td>
                            <td>15.14</td>
                        </tr>
                        <tr>
                            <td>2025.3.6</td>
                            <td>15.16</td>
                        </tr>
                        <tr>
                            <td>
                                <p>2026.2.x - 2026.3.x</p>
                            </td>
                            <td>17.7</td>
                        </tr>
                    </tbody>
                </table>

## Topology

**The diagram below is a summarized version of the Tableau Server topology with External Repository.**

![A diagram that shows the architecture of a Tableau server deployment.](/tableau/current/en-us/server-linux/en-us/Img/tableau-server-external-repository-topology-summary.png)

**The diagram below is a detailed version of the Tableau Server topology with External Repository and shows all the processes installed on each node.**

![A diagram that shows the architecture of a Tableau server deployment.](/tableau/current/en-us/server-linux/en-us/Img/tableau-server-external-repository-topology-detailed.png)

## Managing the External Repository

### License Management

To enable this feature you must first activate Advanced Management on Tableau Server. For more information, see [About Tableau Advanced Management on Tableau Server](https://help.tableau.com/current/server-linux/en-us/itm_intro.htm). If you don’t have Advanced Management or if the license is expired, you will see the following behavior:

- If you try to configure Tableau Server to use external repository during installation, you will see an error message, but you will be able to continue the installation and Tableau Server Repository will be installed locally.  For single server installations, the repository is installed on the same machine as Tableau Server.  For multi-node installations, the repository is installed on one of the nodes of your Tableau Server cluster.
- If you are already using an external Tableau Server Repository on your Tableau Server installation, and the Advanced Management license expires, the server will fail on restart.  If you no longer have Advanced Management capabilities, but have a valid Tableau Server license, you will still be able to create a backup.  You can also migrate the external repository to local repository which does not require Advanced Management to get your server up and running again.  For more information on how to migrate from external repository to local repository, see [Re-Configure Tableau Server Repository](https://help.tableau.com/current/server-linux/en-us/server_external_repo_reconfigure.htm).

### Supported Migration Scenarios

- Moving your repository from local to external.
- Moving your repository from external to local.

### Backup and Restore

If you have only External Repository configured:

The backup and restore process remains is the same for both local and external repository and as described in the [Back up Tableau Server Data](https://help.tableau.com/current/server-linux/en-us/db_backup.htm)  topic.

- The backup and restore commands work in the same manner for both local and external repository.  Backup in the case where Tableau Server uses external repository requires more disk space for backup, so you should keep that in mind when configuring your disk space.
- The default and other supported locations for storing the backup file are the same whether it the repository is local or external.

The following exceptions apply to Tableau Servers using external repository:

- Any custom user accounts that are created in the external Tableau Server repository will be included in the restore, but the passwords for the custom user accounts will not be.  The passwords will have to be reconfigured after restore is complete. Custom user accounts are PostgreSQL database user accounts, used by SQL or other database client software to connect to the PostgreSQL database.
    
    **Note:** These custom accounts will be disabled as a security measure, but this can be reconfigured.
- Configuration and topology should not be included in the backup.  For more information on how to export configuration and topology settings, see [Perform a Full Backup and Restore of Tableau Server](https://help.tableau.com/current/server-linux/en-us/backup_restore.htm).

**If you have both External Repository and External File Store configured:**

You have a couple of options if you have both External Repository and External File Store configured for your Tableau Server. These options allow you to take advantage of the snapshot backup capabilities of the cloud platforms you might be using to host the External Repository and File Store. For more information, and detailed step by step instructions, see [Backup and Restore with External File Store](https://help.tableau.com/current/server-linux/en-us/server_external_filestore_storage_backup_restore.htm).

### SSL Connections

You have the option to require or not require TLS/SSL connections from Tableau Server to the External Repository.

If you do not need to use encrypted connections, you must configure the External Repository to allow unencrypted connections, and use the -`-no-ssl` option when you configure the External Repository for Tableau Server. For more information, see [tsm topology external-services repository enable](https://help.tableau.com/current/server-linux/en-us/cli_topology_tsm.htm#TSMExternalRepoEnable).

If you want to enable or disable SSL at a later time, post installation, use the [tsm security repository-ssl enable](https://help.tableau.com/current/server-linux/en-us/cli_security_tsm.htm#postres-ssl-enable) or [tsm security repository-ssl disable](https://help.tableau.com/current/server-linux/en-us/cli_security_tsm.htm#sm%20security%20repository-ssl%20disable). This option is available starting in 2021.4.

#### Updating the SSL Certificate

If as part of a planned expiration of the SSL certificate of the RDS or Azure Database, Google Cloud PostgreSQL instance, or a stand-alone PostgreSQL instance, you need to update the instance with the new certificate file, you will also need to update Tableau Server settings to use the new certificate file. You can do this by downloading the latest file and running the _tsm topology external-services repository replace-host_ command and providing the new certificate file.

## High Availability Considerations

Tableau Server does not manage or setup high availability for the external repository.

- **AWS:** Amazon RDS offers features that can be used to provide high availability and manage failover. For more information, see [Amazon RDS High Availability](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html).
- **Azure:** Azure offers features that can be used to provide high availability and manage failover. For more information, see [Azure Database High Availability](https://docs.microsoft.com/en-us/azure/postgresql/concepts-hyperscale-high-availability).
- **Google Cloud:** Google Cloud offers features that can be used to provide high availability and manage failover. For more information, see [Google Cloud High Availability](https://cloud.google.com/sql/docs/postgres/high-availability).
- **Stand-alone PostgreSQL instance:** PostgreSQL offers several features that can be used to provide high availability and manage failover. For more information, see [PostgreSQL High Availability](https://www.postgresql.org/docs/current/high-availability.html).

## Upgrade considerations

This applies only if you are using the External Repository configuration with Tableau Server.

If you are using an External Repository, you may need to take additional steps when upgrading:

- **No version change**—If there is no version change in PostgreSQL, there are no special actions required.
- **Minor version change**—If there is a minor version change in PostgreSQL, you need to upgrade your external repository before upgrading Tableau Server. In most cases there are in-place methods for doing so. The method you use depends on the location of your repository and is beyond the scope of this documentation.
- **Major version change**—If there is a major version change in PostgreSQL, you need to follow the steps described in [Upgrade Tableau Server with External Repository for a New Major Version of PostgreSQL](https://help.tableau.com/current/server-linux/en-us/server_external_repo_upgrade_postgres.htm).
    
    Steps include:
    
    1. Creating a new instance of PostgreSQL DB. For more information, see:
        - [Create a PostgreSQL DB Instance on AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_RDS.htm)
        - [Create a Azure Database PostgreSQL Instance on Azure](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_Azure.htm)
        - [Create a Cloud SQL for PostgreSQL insatnce on Google Cloud](https://cloud.google.com/sql/docs/postgres/create-instance)
        - [Create a PostgreSQL Database as a Stand-alone Installation](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_standalone.htm)
    2. Creating a configuration file and download the SSl certificate file for the new instance that you created in Step 1.
    
    During upgrade, you will need to point Tableau Server to the new instance using the configuration file. The upgrade process will migrate the content from your current external repository to your new instance. For more details, see [Upgrade Tableau Server with External Repository for a New Major Version of PostgreSQL](https://help.tableau.com/current/server-linux/en-us/server_external_repo_upgrade_postgres.htm).

## Monitoring the Status of the Repository

TSM status page will show the Tableau Server external service as an additional node for your Tableau Server installation.

![Tableau Server processes and their statuses.](/tableau/current/en-us/server-linux/en-us/Img/server_external_repo_tsm_status.png)

The topology tab indicates whether there are Tableau Server external services configured:

![A configuration page in Tableau Server with a list of external services.](/tableau/current/en-us/server-linux/en-us/Img/server_external_repo_topology.png)

## Getting Logs

Tableau Server logs will not include logs from the external repository. Use the following ways to get the logs specific to your instance:

- **AWS:** For information on setting up logging for your Amazon RDS PostgreSQL instance, see [PostgreSQL Database Log Files](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.Concepts.PostgreSQL.html).
- **Azure:** For information on setting up logging for your Azure Database for PostgreSQL instance see [Logs in Azure Database for PostgreSQL.](https://docs.microsoft.com/en-us/azure/postgresql/concepts-server-logs)
- **Google Cloud:** For information on how to view and query logs for your PostgreSQL instance, see [Cloud SQL logging](https://cloud.google.com/sql/docs/postgres/logging).
- **Stand alone PostgreSQL Instance:** For information on setting up logging for your stand alone PostgreSQL instance, see [Error Reporting and Logging](https://www.postgresql.org/docs/12/runtime-config-logging.html).

## Next Steps

- You can use one of the following to create a PostgreSQL database instance:
    
    - [Create a PostgreSQL DB Instance on AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_RDS.htm)
    - [Create a Azure Database PostgreSQL Instance on Azure](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_Azure.htm)
    - [Create a PostgreSQL Instance on Google Cloud](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_gcp.htm)
    - [Create a PostgreSQL Database as a Stand-alone Installation](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_standalone.htm)
- [Install Tableau Server with External PostgreSQL Repository](https://help.tableau.com/current/server-linux/en-us/server_external_repo_new_install.htm)
- [Re-Configure Tableau Server Repository](https://help.tableau.com/current/server-linux/en-us/server_external_repo_reconfigure.htm)
    
    - Migrate from local to external
    - Migrate from external to local

## Other articles in this section