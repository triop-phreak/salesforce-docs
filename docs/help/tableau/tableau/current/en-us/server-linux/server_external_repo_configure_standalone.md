---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13ea4e579e77ee0d7737626aef91757da8043a3704c907bdfcfa881b5730e152
title: Create a PostgreSQL Database as a Stand-alone Installation
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server_external_repo_configure_standalone.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server_external_repo_configure_standalone.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 689181d8cd0e6ecd70fa4878fd29431b9b094c14071ab0af4e716b1fbce24105
description: Create a stand-alone PostgreSQL database for the Tableau Server external repository.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Create a PostgreSQL Database as a Stand-alone Installation

Beginning in version 2021.2, you can host the Tableau Server repository separately as a stand alone installation. This is different from using a managed cloud service such as AWS RDS, or Azure Database. This configuration can be done on-premises, on AWS EC2, or on an Azure VM. Such an installation of the Tableau Server Repository will be to referred to as stand-alone External Repository.

**Important:** Beginning with version 2026.3, Tableau Server installs services that require the pgvector extension in the PostgreSQL (repository) database. This is already installed as of Tableau Server version 2026.2, but if you are using an external repository, you may need to install and configure the pgvector extension separately. For details, see [About Tableau Server and the pgvector extension in PostgreSQL](https://help.tableau.com/current/server-linux/en-us/server_repository_pgvector.htm).

To see a full list of hosts that you can use for the your external repository, see [Tableau Server External Repository](https://help.tableau.com/current/server-linux/en-us/server_external_repo.htm).

This topic provides guidance on the requirements and configurations that are necessary for Tableau Server to connect to a PostgreSQL installation and use it as the Tableau Server External Repository. This topic does not provide you with the detailed instructions on how to install PostgreSQL We recommend that you follow the [documentation on the PostgreSQL site](https://www.postgresql.org/docs/) for this information.

## Requirements and Recommendations

- **Hardware Recommendations:** CPU and storage depend on your requirements. For smaller installations, you should have at least 50 GB of disk storage, and a quad processor (or 4 virtual cores) system with 32 gig of RAM. Review the guidance in [this topic](https://help.tableau.com/current/server-linux/en-us/requ_diskspace.htm#backup-and-restore-processes) to calculate the disk space requirements for backup and restore. The general recommendation is to start with more hardware resources and scale back after monitoring.
- **Networking:** The PostgreSQL database instance must be reachable from all nodes in the Tableau Server cluster. One of the ways you can do this is by making the PostgreSQL database instance a member of a security group that has the necessary permissions to be accessed by all the nodes in the Tableau Server cluster.
- **Version Compatibility:** The version of PostgreSQL should match the version of the Tableau Server Repository when installed locally. For more information about compatibility, see [Product Compatibility](https://help.tableau.com/current/server-linux/en-us/server_external_repo_upgrade_postgres.htm#postgres-ts-compat).
- **Security:** Secure connections between Tableau Server and the External Repository using SSL is **not** required, but recommended.
    
    If you do not want to set up secure connections between Tableau Server and External Repository, you should configure the stand-alone PostgreSQL Database to allow unencrypted connections.

## Create a stand-alone PostgreSQL Database Instance

### Step 1: Install and initialize PostgreSQL

1. Use the [PostgreSQL documentation](https://www.postgresql.org/docs/) to install PostgreSQL database instance to serve as the External Repository for Tableau Server. You may want to set up a PostgreSQL database cluster to meet any high availability requirements you may have.
2. Install the contrib package that includes the uuid-ossp extension. This module is used to generate the UUIDS that Tableau Server uses for keys in the database.
3. Initialize the PostgreSQL instance.

### Step 2: Configure your PostgreSQL Instance

You will be using two configuration files to configure your PostgreSQL instance:

- `pg_hba` : This is the configuration file for host-based authentication.
- `postgresql.conf`: This is the general server configuration file.

By default these files are located here:

`/var/lib/pgsql/12/data` (This may be different depending on the distribution)

#### Super User Settings

Choose a user name that meets your requirements. We recommend using **postgres** as the Administrator user name. If you choose to use a different user name, make sure that the user name does not start with **pg**. The user name also cannot be **rails**, **tblwgadmin**, **tableau**, **readonly**, or **tbladminviews**.

> [!IMPORTANT]
> 
> **This is a requirement for the external repository to work properly with Tableau Server.**

#### Network and Security

Make sure that the database instance can be reached by all the Tableau Server nodes. This most often involves creating a security group that allows access from the nodes.

#### Database Options

The port can be anything, but we recommend leaving it as the default `5432`.

#### Update Parameters

From the Tableau Server perspective, most of the parameters values for the instance can be set to defaults. You can modify the parameter values if you have specific performance or logging requirements, but we strongly recommend that the following parameters be set to default values and not be changed:

- `standard_conforming_strings`
- `escape_string_warning`

We also recommend the value for the `work_mem` be set to at least `16384` to help avoid performance issues.

#### Configure remote connections

Use the following steps to make updates to the configuration files:

1. By default, the configuration in the `postgresql.conf` is configured to only listen to local connections. Enable remote connections by making the following changes in the connections and authentication section of the `postgresql.conf` file:
    
    Add this line to allow remote connections:
    
    `listen_addresses = '*'`
2. Restart the PostgreSQL instance.

### Configure SSL

Secure connections between Tableau Server and the External Repository is **not** required, but recommended.

To configure encrypted connections between Tableau Server and the External Repository, follow the guidance and the detailed steps described below:

When configuring Tableau Server to use the stand-alone PostgreSQL database instance, you will need to provide a trusted root certificate authority (CA) which is used to verify the connection to the server. Ideally, the stand-alone PostgreSQL instance's server certificate should specify a resolvable hostname so Tableau Server can use sslmode, **verify-full**. This mode verifies that the PostgreSQL server's certificate was signed by a trusted CA and that the hostname in the PostgresSQL Server's certificate matches the hostname used to connect to the PostgreSQL instance. However, if that is not possible, sslmode, **verify-ca** will just verify that the Postgres server's certificate was signed by a trusted CA.

The following procedure provides the general steps to generating a root CA certificate on the PostgreSQL Server. For more detailed information, read the [SSL documentation](https://www.postgresql.org/docs/12/ssl-tcp.html) on the PostgreSQL website (The link points to version 12):

1. Generate signing root certificate authority (CA) key.
2. Create the root CA certificate.
3. Create the certificate and related key (for example - `server.csr` and `server.key`) for the PostgreSQL Server. The subject name for the certificate must match the DNS name of the PostgreSQL Server. The subject name is set with the -subj option with the format "`/CN=<private DNS name>`".
4. Sign the new certificate with the CA certificate that you created in step 2.
5. Copy the crt and key files to the data directory (`/pgsql/<version>/data`).
6. The `pg_hba.conf` file controls the connections to the database. Add the following line to allow remote connections. For example:
    
    `host all all 10.0.0.0/8 md5`
7. To enable SSL add or update the `postgresql.conf` file with:
    
    `ssl = on`
    
    To restrict connections to only SSL only, use _hostssl_ instead of _host_.

## High Availability and Disaster Recovery

Tableau Server does not manage or setup high availability for the external repository. PostgreSQL database supports several solutions for these purposes including replication and log-shipping. For more information, see the [high availability documentation](https://www.postgresql.org/docs/current/high-availability.html) on the PostgreSQL website.

In the event of a disaster, if you need to setup a new PostgreSQL instance, make sure to follow these steps to configure Tableau Server to use the new instance.

1. **Create a new JSON settings file** containing connection information for the new RDS instance. For more information on creating a JSON settings file, see **Step 1** in [Install Tableau Server with External PostgreSQL Repository](https://help.tableau.com/current/server-linux/en-us/server_external_repo_new_install.htm).
2. **Use the** `tsm topology external-services repository replace-host` **command** to point your Tableau Server to the new PostgreSQL instance.
    
    For more information on the `tsm topology external-services repository replace-host` command, see [tsm topology](https://help.tableau.com/current/server-linux/en-us/cli_topology_tsm.htm).

## Who can do this

Only Tableau Server Administrators can configure Tableau Server to use the external repository. If you are using AWS EC2 or Azure VM to set up a stand-alone External Repository, you need to have accounts to access these platforms.