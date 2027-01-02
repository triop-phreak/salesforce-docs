---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d34a231ea123a9ef6a07f9354829baf57e607ebffb604bdd013a0df30bc9867e
title: Upgrade Tableau Server with External Repository for a New Major Version of PostgreSQL
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b2e605d13adcb8b4341c97a672cc6a0727d0a7c6cc2adfa620289125589d18f
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Upgrade Tableau Server with External Repository for a New Major Version of PostgreSQL

**Important:** Beginning with version 2026.3, Tableau Server installs services that require the pgvector extension in the PostgreSQL (repository) database. This is already installed as of Tableau Server version 2026.2, but if you are using an external repository, you may need to install and configure the pgvector extension separately. For details, see [About Tableau Server and the pgvector extension in PostgreSQL](https://help.tableau.com/current/server-linux/en-us/server_repository_pgvector.htm).

When there is a change in the PostgreSQL major version requirement for Tableau Server, there are some specific instructions you must follow to ensure that your Tableau Server upgrade is successful. For example, Tableau Server 2020.4 requires that the repository use PostgreSQL version 12. This is a major version change from PostgreSQL version 9.x used in Tableau Server versions earlier than 2020.4. So if you are upgrading from an earlier version of Tableau Server to version 2020.4 or later, you will need to take the steps described in the following sections to complete the upgrade.

This topic also includes the product compatibility between PostgreSQL and Tableau Server.

## Before you upgrade

You cannot do an in-place upgrade to update the PostgreSQL version on your existing PostgreSQL DB instance on Amazon RDS or Azure Database for PostgreSQL DB. Instead, you must create a new instance and point the Tableau Server to the new instance during upgrade. Use the following information to create a new instance and prepare for the upgrade:

1. Create a new instance of PostgreSQL Database instance:
    1. [Create a PostgreSQL DB Instance on AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_RDS.htm)
    2. [Create a Azure Database PostgreSQL Instance on Azure](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_Azure.htm)
    3. [Create a PostgreSQL Instance on Google Cloud](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_gcp.htm)
    4. [Create a PostgreSQL Database as a Stand-alone Installation](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_standalone.htm)
2. SSL connections are **not** required but recommended. If you want to setup SSL connections for communications between Tableau Server and the External Repository, do the following:
    - **Amazon RDS:** See [Using SSL to Encrypt the Connection to a DB Instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    - **Azure Database:** See [Configure TLS connectivity for Azure Database for PostgreSQL](https://docs.microsoft.com/en-us/azure/postgresql/concepts-ssl-connection-security).
    - **Google Cloud Instance:** See [Configuring SSL/TLS certificates](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)
    - **Stand-alone PostgreSQL Instance:** See [Configure SSL](https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_standalone.htm#configure-ssl) .
3. Create a configuration file for the new instance you created in step 1.
    
    Create a json file with the following configuration settings:
    
    {
     "flavor":"<flavor name>",
     "masterUsername":"<admin user name>",
     "masterPassword":"<password>", 
     "host":"<instance host name>",
     "port":5432
    }
    
    - **flavor:** This is the type of external service you are going to use for Tableau Server repository.
        
        - Amazon RDS: use “rds”
        - Azure Database: use "azure"
        - Google Cloud Database: use "gcp"
        - Stand-alone PostgreSQL database: use "generic"
    - **masterUsername:**
        
        - **Amazon RDS:** Use "rails" for the user name. This is the user that you specified when creating the RDS instance.
            
            > [!IMPORTANT]
            > 
            > You must use "rails" as the masterUsername. This is required for the external repository to work with Tableau Server properly.
        - **Azure Database, Google Cloud Instance or Stand-alone PostgreSQL Instance:** Choose a user name that meets your requirements. We recommend using **postgres** as the Administrator user name. If you choose to use a different user name, make sure that the user name does not start with **pg**, or **azure**. The user name also cannot be **rails**, **tblwgadmin**, **tableau**, **readonly**, or **tbladminviews**.
    - **masterPassword:** This is the same password you specified when creating the PostgreSQL database instance.
    - **host:** This is the endpoint of your PostgreSQL database instance.
    - **port:** The database port you specified when creating the PostgreSQL DB instance. Default port for PostgreSQL is 5432.

## Tableau Server Upgrade

**Note:** If you are using Tableau Server External Repository, you must upgrade Tableau server using the command line option.

The following are the high level steps of how to specify the external repository parameters when running the upgrade script.

For a full walk-through of Tableau Server upgrade process, see [Upgrading from earlier versions](https://help.tableau.com/current/server-linux/en-us/sug_plan.htm)

1. On the Tableau Server, open a command prompt as administrator.
    
    **Note:** You must open a new command window because the Setup program updates the path for the new installation.
2. Navigate to the scripts folder for your new installation.
    
    By default:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. Run the upgrade script and specify the configuration file and the SSL certificate:
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## Product Compatibility

The table below lists the version of PostgreSQL that is supported with Tableau Server. Use this table to determine the version of PostgreSQL to install for your External Repository.

  
**Amazon RDS support:** External Repository using Amazon RDS is supported on Tableau Server versions 2019.3 and later.  
**Azure Database support:** External Repository using Azure Database instance is supported on Tableau Server versions 2020.4 and later.

**Google Cloud support:** External Repository using Google Cloud SQL intance is supported on Tableau Server versions 2021.4 and later.  
**Stand alone PostgreSQL instance support:** External Repository using a stand alone installation of PostgreSQL database is supported on Tableau Server versions 2021.2 and later.

Google Cloud Platform support: External Repository using a PostgreSQL instance on Google Cloud Platform is supported on Tableau Server versions 2021.4 and later.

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

Legacy compatibility

The table below includes two columns:

1. PostgreSQL version shipped with Tableau Server, which is the version that is installed with Tableau Server for local Repositories.
2. All PostgreSQL versions supported for External Repository.

**Notes:**  
\- For PostgreSQL versions earlier than version 10, the first two digits indicate the major version, and the minor version is represented by the last digit. For example, in the version 9.4.1, 9.4 indicates the major version and the .1 indicates the minor version.  
\- For PostgreSQL versions 10 or later, the first digit indicates the major version, and the minor version is the represented by the last digit. For example, in the version 11.1, 11 is the major version and .1 is the minor version.  
\- A PostgreSQL version with a major version equal to, and a minor version greater than, the Postgres version shipped with Tableau server is always acceptable for use with the external repository, along with any explicitly allowed older versions.

<table style="width: 100%;" class="simple-table">
                                <colgroup><col>
                                <col>
                                <col>
                                </colgroup><tbody>
                                    <tr style="height: 35px;">
                                        <td>Tableau Server Version</td>
                                        <td>PostgreSQL&nbsp;Version (Shipped with Tableau Server)</td>
                                        <td>Alternate PostgreSQL Versions supported for External Repository</td>
                                    </tr>
                                    <tr>
                                        <td>2019.3 - 2019.3.3</td>
                                        <td>9.6.11</td>
                                        <td>
                                            <p>9.6.x, where x is greater than 11</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>2019.3.4 - 2019.3.10</td>
                                        <td>9.6.15</td>
                                        <td>9.6.x, where x is greater than 15</td>
                                    </tr>
                                    <tr>
                                        <td>2019.3.11 - 2019.3.14</td>
                                        <td>9.6.17</td>
                                        <td>9.6.15, or 9.6.x, where x greater than 17</td>
                                    </tr>
                                    <tr>
                                        <td>2019.4 - 2019.4.1</td>
                                        <td>9.6.14</td>
                                        <td>9.6.x, where x is greater than 14</td>
                                    </tr>
                                    <tr>
                                        <td>2019.4.2 - 2019.4.6</td>
                                        <td>9.6.15</td>
                                        <td>9.6.x, where x is greater than 15</td>
                                    </tr>
                                    <tr>
                                        <td>2019.4.7 - 2019.4.13</td>
                                        <td>9.6.17</td>
                                        <td>9.6.15, or 9.6.x, where x is greater than 17</td>
                                    </tr>
                                    <tr>
                                        <td>2020.1 - 2020.1.6</td>
                                        <td>9.6.15</td>
                                        <td>9.6.x, where x is greater than 15</td>
                                    </tr>
                                    <tr>
                                        <td>2020.1.7 - 2020.3.2</td>
                                        <td>9.6.17</td>
                                        <td>9.6.15, or 9.6.x, where x is greater than 17</td>
                                    </tr>
                                    <tr>
                                        <td>2020.4 - 2021.4</td>
                                        <td>12.8</td>
                                        <td>
                                            <p>12.8, or 12.x, where x is greater than 8</p>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>2022.1 and later</td>
                                        <td>13.3</td>
                                        <td>13.3 or 13.x, where x is greater than 3</td>
                                    </tr>
                                </tbody>
                            </table>

## Who can do this

Tableau Server Administrators can upgrade and configure Tableau Server.