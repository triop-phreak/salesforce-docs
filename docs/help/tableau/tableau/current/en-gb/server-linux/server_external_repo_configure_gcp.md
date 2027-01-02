---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 141ca799e659c5c72ec9e7cf0621073de2d076454de7e23304e72b7ec4c67f86
title: Create a PostgreSQL Instance on Google Cloud
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/server_external_repo_configure_gcp.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/server_external_repo_configure_gcp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0df9c6ec0d950aafe0ec9f57d6e3215d12a754481f0c6147009c7a8387e566cb
description: Create a PostgreSQL instance on Google Cloud for the Tableau Server external repository.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Create a PostgreSQL Instance on Google Cloud

Beginning in version 2021.4, you can host Tableau Server External Repository on the Google Cloud Platform. This topic describes how to create a PostgreSQL instance on Google Cloud to use as your Tableau Server external repository.

To see a full list of hosts that you can use for your external repository, see [Tableau Server External Repository](https://help.tableau.com/current/server-linux/en-gb/server_external_repo.htm).

## Requirements and Recommendations

- At a minimum, use high-memory machine type with 8vCPUs and 32 GB RAM. This is the minimum recommended PostgreSQL instance size to use for Tableau Server external repository, but the exact requirements will vary with your requirements and usage. We recommend high-memory instance type with 16 vCPUs and 128 GB RAM for good performance in most scenarios.
- Secure communication between Tableau Server and the external PostgreSQL DB instance using SSL connections is not required but is recommended.
- The PostgreSQL instance must be reachable by all nodes in the Tableau Server cluster. One of the ways you can do this is by making the PostgreSQL instance a member of a security group that has the necessary permissions to be accessed by all the nodes in the Tableau Server cluster.
- The version of PostgreSQL must should be a supported version. For more information, see [Product Compatibility](https://help.tableau.com/current/server-linux/en-gb/server_external_repo_upgrade_postgres.htm#postgres-ts-compat) for supported version information.
- Tableau auto-generates passwords for internal use by internal database users. These passwords are 32 characters long and consist of lower-case letters and numbers. They cannot be accessed or configured by an admin. Your external PostgreSQL instance may allow you to set a password policy (this will depend on the platform you are using). If you specify a policy that includes character types other than numbers and lower-case letters, this can cause errors while configuring Tableau Server to use the external repository.

## Create a Database PostgreSQL instance on Google Cloud

### Step 1: Create a new PostgreSQL instance

Create a PostgreSQL instance using the directions provided on the Google website, [here](https://cloud.google.com/sql/docs/postgres/create-instance).

We recommend using a high-memory machine type, with 16 vCPUs, and 128 GB RAM.

### Step 2: Configure database flags for your PostgreSQL instance

From the Tableau Server perspective, most of the parameter values for the instance can be set to defaults. You can modify the parameter values if you have specific performance or logging requirements, but we strongly recommend that the following parameters be left to default values and not be changed:

- `standard_conforming_strings`
- `escape_string_warning`

We also recommend the value for the `work_mem` be set to at least 16384 to help avoid performance issues.

For more information on database flags, see [this topic](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/flags&sa=D&source=docs&ust=1635271250753000&usg=AOvVaw1dZNOfdZ1CEnSfup_wasnb) on the Google website.

### Step 3: Get the PostgreSQL DB Instance Endpoint

Once the instance is ready, get the endpoint information that you will use to configure Tableau Server to use this instance for the Tableau Server Repository.

### Step 4: Download the SSL certificate file

Secure communications between Tableau Server and the External Repository using SSL are not required but are recommended.

To set up secure connections between Tableau Server and the External Repository, you must use the certificate file when you configure Tableau Server to use this external repository. For more information, see [Configuring SSL/TLS certificates](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww) on the Google website.

## Configuring High Availability for your PostgreSQL DB

Tableau Server does not manage or set up high availability for the external repository. Google Cloud offers high availability features that can be used to provide high availability. For more information, see [Enable High Availability on an Instance](https://cloud.google.com/sql/docs/postgres/configure-ha) on the Google website.

## Disaster Recovery for your PostgreSQL DB

In the event of a disaster, you may need to set up a new PostgreSQL Database for the PostgreSQL instance. There are other scenarios where you may need to recover from an issue with the database instance. In such scenarios, to configure your Tableau Server to use the new PostgreSQL instance, use the following steps:

1. **Restore the backup to a new PostgreSQL instance.** In the Google Cloud platform, you can choose to either restore to the same instance or create a new instance. For more information, see [Restoring an instance](https://cloud.google.com/sql/docs/postgres/backup-recovery/restoring) on the Google website.  
    
    We recommend you create a new instance and do the following steps to recover.
2. If this is an new instance, **Create a new JSON settings file** containing connection information for the new Azure Database for PostgreSQL instance. For more information on creating a JSON settings file, see **Step 1** in [Install Tableau Server with External PostgreSQL Repository](https://help.tableau.com/current/server-linux/en-gb/server_external_repo_new_install.htm).
3. **Use the** `tsm topology external-services repository replace-host` **command** to point your Tableau Server to the new Azure Database for PostgreSQL instance.
    
    For more information on the `tsm topology external-services repository replace-host` command, see [tsm topology](https://help.tableau.com/current/server-linux/en-gb/cli_topology_tsm.htm).

## Who can do this

Only Tableau Server Administrators can configure Tableau Server to use the external repository. You will also need a Google Cloud account to create the PostgreSQL database instance.

## Next Steps

For new installations: [Install Tableau Server with External PostgreSQL Repository](https://help.tableau.com/current/server-linux/en-gb/server_external_repo_new_install.htm)

If you want to configure your existing Tableau Server to use an external repository, see [Re-Configure Tableau Server Repository](https://help.tableau.com/current/server-linux/en-gb/server_external_repo_reconfigure.htm).