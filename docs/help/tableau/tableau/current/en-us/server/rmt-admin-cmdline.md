---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c677d71d14f4f3dec16bdf92826bbc368e7b6c6d63e6f5745684ded822bff6d
title: rmtadmin Command Line Utility
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/rmt-admin-cmdline.md
canonical_url: https://help.tableau.com/current/server/en-us/rmt-admin-cmdline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68fb95420aeebd04df615c07fa24873679df8bfa83ca98ba0db721da4770b872
description: Reference for the rmtadmin command line utility in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# rmtadmin Command Line Utility

Resource Monitoring Tool includes a command line interface, `rmtadmin.cmd`, located in the installation folder. The default installation folder is:

- RMT Server `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\Master`
- Agent: `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent`

**Note:** You must run the command prompt as an Administrator for these commands to run successfully.

> `rmtadmin` is included in both the **RMT Server** and **Agent** installations. Some commands may vary based on whether you are using the RMT Server or Agent `rmtadmin` command line utility. E.g., the `users` command only works from the _RMT Server_. The `ziplogs` command is available everywhere but only includes the log files from the application the command is run on.

Here are the commands that can be used with the `rmtadmin` command line:

**Note:** The `rmtadmin` commands use both positional parameters and options.  
The positional parameters should be specified using only the values. You don't need to specify the actual keyword. The option keyword and the value should be specified using an equal sign.  
Example:  
`rmtadmin <command> <positional parameter value> --<option keyword>**=**<value>`

- [rmtadmin add-user](#rmtadmin_add-user)
- [rmtadmin agents](#rmtadmin_agents)
- [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file)
- [rmtadmin cleanup](#rmtadmin-cleanup)
- [rmtadmin create-admin-user](#rmtadmin-create-admin-user)
- [rmtadmin create-env](#rmtadmin-create-env)
- [rmtadmin delete-env](#rmtadmin-delete-env)
- [](#rmtadmin-data-access)[rmtadmin data-access](#rmtadmin-data-access)
- [rmtadmin delete-env-data](#rmtadmin_delete_env_data)
- [rmtadmin delete-server](#rmtadmin-delete-server)
- [rmtadmin delete-server-data](#rmtadmin-delete-server-data)
- [rmtadmin delete-user](#rmtadmin_delete-user)
- [rmtadmin deregister-agent](#rmtadmin-deregister-agent)
- [rmtadmin environments](#rmtadmin-environments)
- [rmtadmin get](#rmtadmin_get)
- [rmtadmin get-user](#rmtadmin_get-user)
- [rmtadmin help](#rmtadmin_help)
- [](#rmtadmin_master_setup)[rmtadmin master-setup](#rmtadmin_master_setup)
- [rmtadmin passwd](#rmtadmin_passwd)
- [rmtadmin query](#rmtadmin_query)
- [rmtadmin register](#rmtadmin_register)
- [rmtadmin restart](#rmt_restart)
- [rmtadmin rotate-mq-certificate](#rmtadmin_rotate_mq_cert-agent)
- [rmtadmin rotate-mq-certificates](#rmtadmin_rotate_mq_certs)
- [rmtadmin servers](#rmtadmin-servers)
- [rmtadmin service-setup](#rmtadmin-service-setup)
- [rmtadmin set](#rmtadmin_set)
- [rmtadmin start](#rmtadmin_start)
- [rmtadmin stop](#rmtadmin_stop)
- [rmtadmin status](#rmtadmin_status)
- [rmtadmin test-env](#rmtadmin_test_env)
- [rmtadmin update-baseline](#rmtadmin-update-baseline)
- [rmtadmin update-env](#rmtadmin-update-env)
- [rmtadmin users](#rmtadmin_users)
- [rmtadmin version](#rmtadmin_version)
- [rmtadmin ziplogs](#rmtadmin_ziplogs)

In an effort to align with our company values of Equality, we have changed non-inclusive terminology where possible. Because changing terms in certain places can cause a breaking change, we maintain the existing terminology. So, you may continue to see the terms in CLI commands and options, installation folders, configuration files, and other instances. For more information, see [About Tableau Help](https://help.tableau.com/current/tableau/en-us/about-tableau-help.htm).

## rmtadmin add-user

**Note:** Added in version 2024.2.

Creates a user account with the given user name if one does not exist.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin add-user [options][global option]`

### Options

\--username

The username for the new user account to be added.

\--auth-mode

The Authentication mode for the new user account. The value can be `Local` or `Delegated`.

\--password

The password for the user account. Only required if the auth-mode is `Local`.

\--password-file

The path to the file containing the password for the user account. You can use this if you do not want to type in the password directly and have the password stored in a file that can be accessed. Only required if the auth-mode is Local.

Roles

\--download-log-bundles

Optional. Grants the user the privilege to download log bundles.

\--download-tds-files

Optional. Grants the user the privilege to download TDS files.

\--generate-chargeback-report

Optional. Grants the user the privilege to generate chargeback report.

\--environment-management

Optional. Grants the user the privilege to manage environment.

\--user-management

Optional. Grants the user the privilege to manage users.

\--webhook-management

Optional. Grants the user the privilege to manage webhook.

**Example:**

rmtadmin add-user --username=<username> --password=<password> --auth-mode=<Local|Delegated> --download-log-bundles=\[T|F\] --download-tds-files=\[T|F\] --generate-chargeback-report=\[T|F\] --environment-management=\[T|F\] --user-management=\[T|F\] --webhook-management=\[T|F\]

**Note**: Local Authentication mode is disabled if the `DisableLocalAuthentication` configuration key is set to true.

## rmtadmin agents

**Note:** Added in version 2021.2

Lists all the registered Agents on Tableau Server nodes for all environments.

This is useful to see where the Resource Monitoring Tool Agent is installed on Tableau Server.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin agents [options][global option]`

### Options

\--env

Optional: Use this option to see the list of Agents for the specific environment. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

\--keys

Optional: includes the agent key in the output.

**Example:**`rmtadmin agents --env=<myenvironmentidentifier> --keys`

## rmtadmin bootstrap-file

**Note:** Added in version 2021.2

Creates and saves the bootstrap file used to register Agents on Tableau Server nodes.

Bootstrap file will be created and saved to the specified absolute path or relative path. Relative paths are resolved to the current working directory.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin bootstrap-file [options][global option]`

### Options

\--env

Required. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.  
The Agent on a Tableau Server node can only registered to one environment at a time.

\--filename

Optional. The absolute or relative path including the file name. The relative paths are resolved to the current working directory. If not specified, the default output filename is used.

\--force

Optional. Overwrites the existing file with the same name.

**Example:**`rmtadmin bootstrap-file --env=<myenvironmentidentifier>`

## rmtadmin cleanup

**Note:** Added in version 2021.2

Deletes the log files that are older than a certain number of days. By default it deletes log files older than 31 days.

**This command on both RMT Server and Agent.**

**Note:** If the Resource Monitoring Tool processes are running, the active log files will not be cleaned up by the command. If you want to be sure that all files are deleted, you will need to stop RMT using the [rmtadmin\_stop](#rmtadmin_stop) command and then run cleanup using the following command, `rmtadmin cleanup --log-files-retention=0`, and then restart the processes using the [rmtadmin\_start](#rmtadmin_start) command.

### Synopsis

`rmtadmin cleanup [option][global option]`

### Option

\--log-files-retention

Optional. Deletes the log files older than the specified number of days.

**Example:**`rmtadmin cleanup --log-files-retention=<number of days>`

## rmtadmin create-admin-user

**Version:** Added in version 2022.1

Creates an initial admin user if no other users exist.

**Note:** Beginning in version 2023.1 you can create multiple admin users.

**This command on only RMT Server.**

### Synopsis

`rmtadmin create-admin-user [options][global option]`

### Options

\--username

Optional. The username for the admin user account. Defaults to "admin" if not specified.

\--password

Required. The password for the admin user account.

\--password-file

Optional. The path to the file containing the password for the admin user account. You can use this if you do not want to type in the password directly and have the password stored in a file that can be accessed.

**Example:**`rmtadmin create-admin-user --username<admin user name> --password <password for the admin user account>`

## rmtadmin create-env

**Note:** Added in version 2021.2

Creates a new environment.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin create-env [options][global option]`

### Options

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 115px;">
                        <col>
                        <col>
                        <col style="width: 234px;">
                        </colgroup><thead>
                            <tr>
                                <th>Option</th>
                                <th>Required?</th>
                                <th>Default</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>--name</td>
                                <td>Yes</td>
                                <td>n/a</td>
                                <td>	The name of the environment. </td>
                            </tr>
                            <tr>
                                <td>--gateway-url</td>
                                <td>
                                    <p>Yes</p>
                                    <p>&nbsp;</p>
                                </td>
                                <td>n/a</td>
                                <td>
                                    <p>URL used to access the Tableau Server gateway.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--version	</td>
                                <td>Yes</td>
                                <td>n/a</td>
                                <td> Tableau Server version that this environment will be monitoring. </td>
                            </tr>
                            <tr>
                                <td>--non-interactive	
</td>
                                <td>
                                    <p>No</p>
                                    <p>	
</p>
                                </td>
                                <td>Interactive prompts are enabled by default.</td>
                                <td>Disables all interactive prompts. 
</td>
                            </tr>
                            <tr>
                                <td>--no-test</td>
                                <td>
                                    <p>No</p>
                                    <p>	</p>
                                </td>
                                <td>API and Repository connection testing is enabled by default.</td>
                                <td>Disables testing API and repository connections. </td>
                            </tr>
                            <tr>
                                <td>--api-username	</td>
                                <td>No</td>
                                <td>Null</td>
                                <td>User name of the account used to connect to Tableau Server APIs. The user account should be a Tableau Server administrator with access to all Tableau Server sites. </td>
                            </tr>
                            <tr>
                                <td>--api-password</td>
                                <td>
                                    <p>No </p>
                                    <p>(If you specify the Tableau API&nbsp;user name, you will either provide the password, or specify the file path and file that has the password)</p>
                                </td>
                                <td>
                                    <p>Null</p>
                                </td>
                                <td>
                                    <p>Password of the Tableau Server API&nbsp;user account used to connect to Tableau Server APIs. </p>
                                </td>
                            </tr>
                            <tr>
                                <td>--api-password-file		</td>
                                <td>No </td>
                                <td>Null</td>
                                <td>The path to the file and the name of the file containing the password of the Tableau Server API&nbsp;user account.</td>
                            </tr>
                            <tr>
                                <td>--repository-server	</td>
                                <td>Yes</td>
                                <td>
                                    <p>Null</p>
                                </td>
                                <td>This is the server name for the PostgreSQL database that in installed with Tableau Server.</td>
                            </tr>
                            <tr>
                                <td>--repository-database</td>
                                <td>Yes</td>
                                <td>Null</td>
                                <td>This is the name of the PostgreSQL database that is installed with Tableau Server.</td>
                            </tr>
                            <tr>
                                <td>--repository-port	</td>
                                <td>Yes</td>
                                <td>Null</td>
                                <td>The port number of the Tableau Server Repository database. </td>
                            </tr>
                            <tr>
                                <td>--repository-username		</td>
                                <td>Yes</td>
                                <td>Null</td>
                                <td>
                                    <p>Username used to connect to PostgreSQL database installed with the Tableau Server Repository.</p>
                                    <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accesses the Tableau Server Repository database directly for performance reasons. For this to work, access to the repository must be enabled, with a password set for the <b>readonly</b>&nbsp;database user. For details, see <a href="https://help.tableau.com/current/server/en-us/perf_collect_server_repo.htm#Get" class="xref">Enable access to the Tableau Server repository</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--repository-password		</td>
                                <td>Yes</td>
                                <td>Null</td>
                                <td>
                                    <p>Password for the user account used to connect to the PostgreSQL database that is installed with the Tableau Server .</p>
                                    <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accesses the Tableau Server Repository database directly for performance reasons. For this to work, access to the repository must be enabled, with a password set for the <b>readonly</b>&nbsp;database user. For details, see <a href="https://help.tableau.com/current/server/en-us/perf_collect_server_repo.htm#Get" class="xref">Enable access to the Tableau Server repository</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--repository-password-file</td>
                                <td>No, but required if you are not providing the password in command prompt or in a script directly.</td>
                                <td>Null </td>
                                <td>The path including the file name where the password for the user account used to connect to the PostgreSQL database that is installed with Tableau Server. </td>
                            </tr>
                            <tr>
                                <td>--repository-ssl-mode</td>
                                <td>
                                    <p>No</p>
                                </td>
                                <td>Prefer</td>
                                <td>
                                    <p>Tableau Server Repository SSL&nbsp;Mode:</p>
                                    <p><b>Prefer</b> SSL or <b>Require</b> SSL to configure SSL connections to Tableau Repository. </p>
                                    <p><b>Disable</b> to never use SSL to make Tableau Server Repository connections. </p>
                                </td>
                            </tr>
                            <tr>
                                <td>--repository-ssl-thumbprint	
</td>
                                <td>
                                    <p>No	</p>
                                </td>
                                <td>Null</td>
                                <td>When configuring Tableau Server PostgreSQL to allow direct connections, Tableau Server creates a certificate and keys. You can choose to either supply the thumbprint for the certificate that was generated by Tableau Server, or copy the <b>server.crt</b> file to the Resource Monitoring Tool Server machine. If you choose to copy the certificate file, you don't have to supply the thumbprint. For more information, see <a href="https://help.tableau.com/current/server/en-us/ssl_config_direct_cx.htm" class="xref">Configure Postgres SSL to Allow Direct Connections from Clients</a>.</td>
                            </tr>
                        </tbody>
                    </table>

**Example:**`rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account> --gateway-url <Tableau Server Gateway URL> --version <Tableau Server version>`

## rmtadmin data-access

**Note:** Added in version 2022.3

Enables or disables access to PostgreSQL database. Note: Access to PostgreSQL database is required starting in version 2022.3 for Resource Monitoring Toolto successfully gather all monitoring data from Tableau Server.

**This command only works on the RMT Server**

**Note:** The PostgreSQL database must be restarted for this configuration to take effect.

### Synopsis

`rmtadmin data-access [positional parameter][options] [global option]`

### Positional Parameter

mode

Required. The mode that should be used for remote data access to PostgreSQL database. The values should be one of: _None_, _ReadOnly_, _Admin_. When set to _None_, the data access is disabled. ReadOnly, and Admin specify which user account to use to access the database..

### Options

\--

**Example:**

`rmtadmin data-access ReadOnly`

`rmtadmin restart --db`

## rmtadmin delete-env

**Note:** Added in version 2021.2

Deletes a specific environment and all data that has been collected for that environment. It also removes the connection and topology information about the Tableau Server that the environment is monitoring and deregisters all the Resource Monitoring Tool Agents.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin delete-env [positional parameter][options] [global option]`

### Positional Parameter

env

Required. This is the system generated identifier. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

### Options

\--confirm

Optional. Confirm that you want to delete the environment. If you do not provide this option, you will be prompted to confirm.

\--skip-agent-disconnect

Optional. Skips disconnecting the Agent and continues with deregistering the Agent. Use this option if you think the Agent is inaccessible - For example, if the Tableau Server node has been removed or if the Agent has been uninstalled on that node.

**Example:**`rmtadmin delete-env <myenvironmentidentifier>`

## rmtadmin delete-env-data

Permanently deletes all Tableau Server related data collected for a specific environment. Environment configuration, Tableau Server information, and Agent registration will not be removed.

This is useful for clearing all the existing data in an environment without removing the environment itself. After deleting the existing data, new data sent by the Agents will continue to be processed.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin delete-env-data [positional parameter][option][global option]`

### Positional Parameter

env

The identifier of the environment for which the data should be deleted. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

### Option

\--confirm

Optional. Confirm that you want to delete the environment data. If you do not provide this option, you will be prompted to confirm.

**Example:**`rmtadmin delete-env-data <myenvironmentidentifier>`

## rmtadmin delete-server

**Note:** Added in version 2021.2

Deletes the configuration information of the Tableau Server node from the environment, deregisters the Agent on that node, and deletes all monitoring data collected specific to that node.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin delete-server [options][global option]`

### Options

\--env

Required. The identifier of the environment that the Tableau Server node is connected to. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

\--hostname

Required to delete information about on or more connected to the environment and if **\--all** is not specified.

This is the machine name of the Tableau Server node. Use commas to separate multiple values if specifying more than one host name.

\--all

Optional, but required if **\--hostname** is not specified.

Deletes the information for all the Tableau Server nodes connected to the environment.

\--skip-agent-disconnect

Optional. Skips disconnecting the Agent and continues with deregistering the Agent. Use this option if the Agent is inaccessible- For example, if the node has been removed from Tableau Server or if the Agent has been uninstalled on that node.

\--confirm

Confirm that you want to delete all the information about the Tableau Server node. If you do not provide this option, you will be prompted to confirm.

**Example:**`rmtadmin delete-server --hostname=<machine name of the Tableau Server node>`

## rmtadmin delete-server-data

**Note:** Added in version 2021.2

Deletes the data collected from one or more Tableau Server nodes. Data removed only pertains to the nodes that are specified. If you specify _all_, then all the data collected from all the nodes will be deleted. Environment configuration, Tableau Server information, and Agent registrations will not be deleted.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin delete-server-data [options][global option]`

### Options

\--env

Required. The identifier of the environment that the Tableau Server node is connected to. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

\--hostname

Required to delete information about on or more connected to the environment and if **\--all** is not specified.

This is the machine name of the Tableau Server node. Use commas to separate multiple values if specifying more than one host name.

\--all

Optional, but required if **\--hostname** is not specified.

Deletes the monitoring data for all the Tableau Server nodes connected to the environment.

\--confirm

Confirm that you want to delete all the monitoring data from the Tableau Server nodes. If you do not provide this option, you will be prompted to confirm.

**Example:**`rmtadmin delete-server-data --env=<myenvironmentidentifier> --all`

## rmtadmin delete-user

**Note:** Added in version 2024.2.

Deletes the user account with the given username if one exists.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin delete-user [options][global option]`

### Options

\--username

The username for the user account to be deleted

**Example:**

rmtadmin delete-user --username=<username> 

## rmtadmin deregister

**Note:** Added in version 2021.2

Deregisters the Agent from the environment. Monitoring data from this node will no longer be collected. Existing data will remain and not be deleted.

**This command only works when run on the RMT Agent. Run this on the Agent you want to deregister.**

### Synopsis

`rmtadmin deregister [options]`

### Options

\--confirm

Optional. Confirm that you want to deregister the Agent. This bypasses the confirmation prompt.

\--ignore-master-errors

Optional. Ignores any errors that occur while communicating with the RTM Server during this process.

**Example:**`rmtadmin deregister --confirm`

## rmtadmin deregister-agent

**Note:** Added in version 2021.2

Deregisters the specified Agent from the environment. Monitoring data from this node will no longer be collected. Existing data will remain and not be deleted.

**This command only works when run on the RMT Server.**

### Synopsis

`rmtadmin deregister-agent [options][global option]`

### Options

\--env

Required if **\--key** is not specified.

This is identifier of the environment where the Agent is currently registered. This is the system generated identifier. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

\--key

Optional if **\--env** is specified.

This is the Agent key. Use commas to separate multiple values. You can get the key values by running the [rmtadmin agents](#rmtadmin_agents) command.

\--hostname

Optional. Machine name of the Tableau Server node where the Agent is installed. Use commas to separate multiple values.

\--all

Optional. Use this option to deregister Agents on all the nodes.

\--ignore-agent-errors

Optional. Ignores any errors that occur if unable to connect with the Agents during this process.

\--skip-agent-disconnect

Optional. Skips disconnecting the Agent and continues with jderegistering the Agent. Use this option if you think the Agent is inaccessible - For example, if the node has been removed from Tableau Server or if the Agent has been uninstalled on that node.

\--confirm

Optional. Confirm that you want to deregister the Agents. If you do not provide this option, you will be prompted to confirm.

**Example:**`rmtadmin deregister-agent --env=<myenvironmentidentifier> --all`

## rmtadmin environments

**Note:** Added in version 2021.2

Lists all the environments on the Resource Monitoring Tool Server.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin environments [global option]`

## rmtadmin get

Gets the value of a specified configuration key.

This command can be used both on the RMT Server and Agent.

### Synopsis

`rmtadmin get <config.key> [global option]`

### Positional Parameter

key

Name of the configuration key.

**Example:** `rmtadmin get db:database`

### Supported configuration keys

<table>
                        <colgroup><col>
                        <col>
                        <col>
                        <col>
                        <col>
                        </colgroup><thead>
                            <tr class="header">
                                <th>Key</th>
                                <th>Data Type</th>
                                <th>Applies To</th>
                                <th>DEFAULT</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="even">
                                <td><code>auth:disableLocalAuthentication</code>
                                </td>
                                <td>Boolean</td>
                                <td>RMT Server</td>
                                <td>FALSE</td>
                                <td>If TRUE, creating user with authentication mode as local is not permitted. &nbsp;Added in version 2024.2</td>
                            </tr>
                            <tr class="even">
                                <td><code>auth:disableUserManagementUI</code>
                                </td>
                                <td>Boolean</td>
                                <td>RMT Server</td>
                                <td>FALSE</td>
                                <td>If set to TRUE, user management from UI is not permitted. &nbsp;Added in version 2024.2</td>
                            </tr>
                            <tr class="even">
                                <td><code>db:cleanup:batchSize</code>
                                    <p>&nbsp;</p>
                                </td>
                                <td>Interger</td>
                                <td>RMT Server</td>
                                <td>100000</td>
                                <td>The maximum number of rows deleted per batch during PostgreSQL clean up operations. Added in version 2025.3.4</td>
                            </tr>
                            <tr class="even">
                                <td><code>db:database</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server</td>
                                <td>tabrmtdb</td>
                                <td>Name of the PostgreSQL database that RMT uses.</td>
                            </tr>
                            <tr class="even">
                                <td><code>db:readOnlyUsername</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server</td>
                                <td>readonly</td>
                                <td>Username of a PostgreSQL user account which has only read-only access to the RMT data. </td>
                            </tr>
                            <tr class="even">
                                <td><code>db:readOnlyPassword</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server</td>
                                <td>Generated by the installer program.</td>
                                <td>Password of the   PostgreSQL read-only user.</td>
                            </tr>
                            <tr class="even">
                                <td><code>monitoring:antiDomainLockoutEnabled</code>
                                </td>
                                <td>Boolean</td>
                                <td>RMT Server</td>
                                <td>TRUE</td>
                                <td>When set to TRUE (the default), the anti domain lockout feature is enabled. Added in version 2025.1.1. This feature allows you to configure RMT to stop attempting to sign in before the domain is locked. </td>
                            </tr>
                            <tr class="even">
                                <td><code>monitoring:antiDomainLockoutTimeSeconds</code>
                                </td>
                                <td>Integer</td>
                                <td>RMT Server</td>
                                <td>600</td>
                                <td>The time duration for which all the attempts to Tableau server will be throttled before attempting the connection again. Added in version 2025.1.1.</td>
                            </tr>
                            <tr class="even">
                                <td><code>monitoring:antiDomainMaxFailedLoginAttempts</code>
                                </td>
                                <td>Integer</td>
                                <td>RMT Server</td>
                                <td>3</td>
                                <td>The threshold of consecutive unsuccessful login attempts to Tableau Server for anti domain lockout to be activated. Added in version 2025.1.1.</td>
                            </tr>
                            <tr class="even">
                                <td><code>mq:tls:certificateHostName</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server and Agent</td>
                                <td>n/a</td>
                                <td>Host name in the certificate to use when connecting to RabbitMQ via TLS.</td>
                            </tr>
                            <tr class="even">
                                <td><code>mq:tls:enabled</code>
                                </td>
                                <td>Boolean</td>
                                <td>RMT Server and Agent</td>
                                <td>FALSE</td>
                                <td>Enable/disable TLS connection to RabbitMQ.</td>
                            </tr>
                            <tr class="even">
                                <td><code>mq:port</code>
                                </td>
                                <td>Integer</td>
                                <td>RMT Server and Agent</td>
                                <td>5672</td>
                                <td>RabbitMQ host port number.</td>
                            </tr>
                            <tr class="even">
                                <td><code>mq:virtualHost</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server and Agent</td>
                                <td>tabrmt</td>
                                <td>Connection to the RMT Server or Agent. For Agent, you can modify this setting by registering the Agent with a bootstrap file. For the RMT&nbsp;Server, the value is managed by the installer.</td>
                            </tr>
                            <tr class="even">
                                <td><code>server:web:responseheader</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server</td>
                                <td>&nbsp;</td>
                                <td>
                            View a specific custom response header.
                            <p>For more information see <a href="https://help.tableau.com/current/server/en-us/rmt-response-headers.htm" class="xref">Tableau Resource Monitoring Tool (RMT) Response Headers</a>.</p></td>
                            </tr>
                            <tr class="even">
                                <td><code>server:web:responseheaders</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server</td>
                                <td>&nbsp;</td>
                                <td>
                            View all custom response headers.
                            <p>For more information see <a href="https://help.tableau.com/current/server/en-us/rmt-response-headers.htm" class="xref">Tableau Resource Monitoring Tool (RMT) Response Headers</a>.</p></td>
                            </tr>
                            <tr class="even">
                                <td><code>server.web.run</code>
                                </td>
                                <td>Boolean</td>
                                <td>Agent</td>
                                <td>TRUE</td>
                                <td>Enable or disable the Agent's web interface.</td>
                            </tr>
                        </tbody>
                    </table>

Use the [set](#heading--set) command to change the current configuration value.

## rmtadmin get-user

**Note:** Added in version 2024.2.

Lists the user account details for the given username if the user account exists. Details include username, authentication mode, and role privileges.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin get-user [options][global option]`

### Options

\--username

The username for the user account.

**Example:**

rmtadmin get-user --username=<username> 

## rmtadmin help

Shows general help about the command line interface and the available commands.

**This command can be used both on the RMT Server and Agent.**

### Synopsis

`rmtadmin help`

Show help and usage information for a specific command:

**This command can be used both on the RMT Server and Agent.**

`rmtadmin help [command]`

## rmtadmin master-setup

Configures the RMT Server with specified options. Used both during install and post installation configurations.

### Synopsis

`rmtadmin master-setup [options][global option]`

The configuration options are listed below:

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 115px;">
                        <col>
                        <col>
                        <col style="width: 234px;">
                        </colgroup><thead>
                            <tr>
                                <th>Option</th>
                                <th>Required?</th>
                                <th>Default</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>--admin-password	
</td>
                                <td>
                                    <p>Yes
(Required for initial installation only)</p>
                                    <p>Password can be supplied in the command line or provide a file with the password to use. If neither is provided, you will be prompted for the password.	
</p>
                                </td>
                                <td>n/a</td>
                                <td>
The password for the administrator user. 
</td>
                            </tr>
                            <tr>
                                <td>--admin-password-file	</td>
                                <td>
                                    <p>Yes
(Required for initial installation only)</p>
                                    <p>Password can be supplied in the command line or provide a file with the password to use. If neither is provided, you will be prompted for the password.	</p>
                                </td>
                                <td>	n/a	</td>
                                <td>The password for the administrator user.
</td>
                            </tr>
                            <tr>
                                <td>--admin-username	</td>
                                <td>No	</td>
                                <td>	admin	</td>
                                <td>	The username for the administrator user.</td>
                            </tr>
                            <tr>
                                <td>
                            --skip-admin-creation
                            <p><strong>Added:</strong>&nbsp;version 2020.4.0</p><p><strong>Retired:</strong>&nbsp;version 2022.3.0</p></td>
                                <td>
                                    <p>No</p>
                                    <p>This option must be and only used when you making configuration updates post installation.</p>
                                    <p>In versions where this option is valid (2020.4.0 - 2022.2.x), if not used during post installation configuration updates, the command will fail and no updates will be made. </p>
                                    <p>In versions 2022.3.0 and later, the command will create the admin where necessary.</p>
                                </td>
                                <td>False</td>
                                <td>
                                    <p>Skip creating the administrator user and password. </p>
                                </td>
                            </tr>
                            <tr>
                                <td>--http-port	</td>
                                <td>No	</td>
                                <td>80	</td>
                                <td>&nbsp;</td>
                            </tr>
                            <tr>
                                <td>--require-https		</td>
                                <td>No</td>
                                <td>False</td>
                                <td>Redirect http traffic to HTTPS.</td>
                            </tr>
                            <tr>
                                <td>--https-certificate-mode	</td>
                                <td>No</td>
                                <td>
                                    <p>	'Default'	</p>
                                    <p>Available options:</p>
                                    <ul>
                                        <li>Default</li>
                                        <li>Store (Windows only)</li>
                                        <li>Local</li>
                                    </ul>
                                </td>
                                <td>
                                    <p>The type of certificate search to perform for the HTTPS certificate.</p>
                                    <p><b>Default:</b> This mode uses the default self-signed certificate supplied by the installer.</p>
                                    <p><b>Store:</b> This allows you to enter the thumbprint of a certificate in the Windows certificate store.</p>
                                    <p><b>Local:</b> Allows you to specify a file-based certificate in the <b>config</b> folder.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--https-certificate-store-thumbprint			</td>
                                <td>No</td>
                                <td>Null</td>
                                <td>The HTTPS certificate hash/thumbprint to search for in 'store' certificate mode.</td>
                            </tr>
                            <tr>
                                <td>--https-certificate-local-name		</td>
                                <td>No</td>
                                <td>
                                    <p>Null</p>
                                    <p>Note: If not specified, the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> is installed with a self-signed certificate and will use that certificate for HTTPS communications. </p>
                                </td>
                                <td>The name of the HTTPS certificate file.</td>
                            </tr>
                            <tr>
                                <td>--https-certificate-local-password		</td>
                                <td>No</td>
                                <td>Null</td>
                                <td>The password to use for the HTTPS certificate.</td>
                            </tr>
                            <tr>
                                <td>--https-certificate-local-password-file		</td>
                                <td>No</td>
                                <td>Null	</td>
                                <td>The path to the file containing the password to use for the HTTPS certificate.</td>
                            </tr>
                            <tr>
                                <td>--confirm	</td>
                                <td>No	</td>
                                <td>Prompt for confirmation.</td>
                                <td>	Confirms the restart of the RMT&nbsp;Server.</td>
                            </tr>
                            <tr>
                                <td>--host	</td>
                                <td>
                                    <p>No	</p>
                                    <p class="note"><b>Note</b>: We don't recommended changing this value.</p>
                                </td>
                                <td>Current configuration value or machine name.	</td>
                                <td>The preferred URL for accessing the Resource Monitoring Tool server. The server will listen to all the IPs regardless of the host name.</td>
                            </tr>
                            <tr>
                                <td>--db-config=external</td>
                                <td>No</td>
                                <td>None.<br>This is only used when the repository is configured external to RMT&nbsp;Server. </td>
                                <td>Use this to configure RMT&nbsp;Server to use an external repository. You do not need to specify this if you want the PostgreSQL database to be installed locally.  </td>
                            </tr>
                            <tr>
                                <td>--db-server
 
</td>
                                <td>No	</td>
                                <td>Current configuration value or installer default.	</td>
                                <td>
                                    <p>This is the server name for the PostgreSQL database that in installed with the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                    <p>If you are using an external repository hosted on AWS RDS, this should be the RDS instance name. </p>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <p>--db-ssl-mode</p>
                                    <p>Version:&nbsp;Added in version 2023.1.0</p>
                                </td>
                                <td>No	</td>
                                <td><code>Prefer</code>	</td>
                                <td>
                                    <p>This determines the SSL/TLS encryption for the connection to the PostgreSQL database that in installed with the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                    <p>Options are <code>Prefer </code>(the default), <code>VerifyCA</code>, and <code>VerifyFull</code>. For details, see the <a href="https://www.npgsql.org/doc/security.html?tabs=tabid-1#encryption-ssltls" target="_blank">Npgsql documentation</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--db-port		</td>
                                <td>No	</td>
                                <td>Current configuration value or installer default.</td>
                                <td>Port number for the database server.</td>
                            </tr>
                            <tr>
                                <td>--db-username		</td>
                                <td>No	</td>
                                <td>Current configuration value or installer default.</td>
                                <td>
                                    <p>Username used to connect to PostgreSQL database installed with the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                    <p>If you are using an external repository hosted on AWS RDS, this should be "postgres".</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--db-password		</td>
                                <td>No	</td>
                                <td>Current configuration value or installer default.</td>
                                <td>
                                    <p>Password for the user account used to connect to the PostgreSQL database that is installed with the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                    <p>If you are using an external repository hosted on AWS RDS, this is the user password you created when creating the RDS instance. </p>
                                </td>
                            </tr>
                            <tr>
                                <td>--mq-config=external</td>
                                <td>No</td>
                                <td>None <br>This option in only specified when the messaging service is hosted external to RMT Server.</td>
                                <td>This options configures RMT Server to use an external Rabbit MQ messaging service. </td>
                            </tr>
                            <tr>
                                <td>--mq-server	</td>
                                <td>No</td>
                                <td>	Current configuration value or installer default.	</td>
                                <td>The name of the message queue server.</td>
                            </tr>
                            <tr>
                                <td>--mq-port	
</td>
                                <td>No	</td>
                                <td>Current configuration value or installer default.	</td>
                                <td>The message queue port.
</td>
                            </tr>
                            <tr>
                                <td>--mq-vhost	</td>
                                <td>No	</td>
                                <td>Current configuration value or installer default.	</td>
                                <td>The message queue virtual host.</td>
                            </tr>
                            <tr>
                                <td>--mq-username	</td>
                                <td>No	</td>
                                <td>Current configuration value or installer default.	</td>
                                <td>The user name used to connect to the message queue.</td>
                            </tr>
                            <tr>
                                <td>--mq-password	</td>
                                <td>No	</td>
                                <td>Current configuration value or installer default.	</td>
                                <td>The password for the user account used connect to the message queue.</td>
                            </tr>
                            <tr>
                                <td>--mq-enable-tls	</td>
                                <td>No	</td>
                                <td>Current configuration value or <b>false</b>.	</td>
                                <td>Requires TLS connection to connect to the message queue.</td>
                            </tr>
                            <tr>
                                <td>--mq-tls-certificate-host	</td>
                                <td>No	</td>
                                <td>Current configuration value or <b>null</b>.</td>
                                <td>	The canonical name of the message queue server.  This must match the name on the certificate.</td>
                            </tr>
                            <tr>
                                <td>--password-salt	</td>
                                <td>No	</td>
                                <td>Random	</td>
                                <td>
                                    <p>A global salt to use to hash the password.</p>
                                    <p>This applies to the local user accounts created in the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--password-min-length	</td>
                                <td>No	</td>
                                <td>Current configuration value or <b>10</b>.	</td>
                                <td>
                                    <p>The minimum length for the password.</p>
                                    <p>This applies to the local user accounts created in the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--password-min-numeric	 </td>
                                <td>No	</td>
                                <td>Current configuration value or <b>1</b>.	</td>
                                <td>
                                    <p>The minimum required numeric characters in the password. </p>
                                    <p>This applies to the local user accounts created in the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--password-min-special 	</td>
                                <td>No	</td>
                                <td>Current configuration value or <b>1</b>.	</td>
                                <td>
                                    <p>The minimum required special characters in the password.</p>
                                    <p>This applies to the local user accounts created in the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--password-min-latin	</td>
                                <td>No	</td>
                                <td>Current configuration value or <b>5</b>.	</td>
                                <td>
                                    <p>The minimum required latin characters in the password.</p>
                                    <p>This applies to the local user accounts created in the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--password-require-mixed-case	</td>
                                <td>No	</td>
                                <td>Current configuration value or <b>true</b>.	</td>
                                <td>
                                    <p>Requires mixed case characters in passwords.</p>
                                    <p>This applies to the local user accounts created in the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--auth-timeout-minutes</td>
                                <td>No</td>
                                <td>Current configuration value or <b>240</b>.</td>
                                <td>The number of minutes before the user authentication expires for the session.</td>
                            </tr>
                            <tr>
                                <td>--auth-sliding-expiration</td>
                                <td>No</td>
                                <td>Current configuration or <b>true</b>.</td>
                                <td>Whether or not to reset the authentication timeout period with user activity. </td>
                            </tr>
                        </tbody>
                    </table>

**Examples:**

**To specify the admin password:** `rmtadmin master-setup --admin-password=<password> --skip-admin-creation`

**To update the port post install:** `rmtadmin master-setup --http-port=8000 --skip-admin-creation`

## rmtadmin passwd

Resets the password for a specific Resource Monitoring Tool user account.

This command works only on the RMT Server.

### Synopsis

`rmtadmin passwd [positional parameter][global option]`

### Positional Parameter

username

Name of the user that you want to change the password for.

**Example:** `rmtadmin passwd <username>`

## rmtadmin query

Executes a raw SQL query against the Resource Monitoring Tool database and saves the results to an output file.

**This command works only on the RMT Server.**

### Synopsis

`rmtadmin query [positional parameter][options] [global option]`

### Positional Parameter

sql

SQL command text to run. You can provide multiple SQL commands. To use a file with the SQL commands, use **@** as a prefix to the name of the file.

### Options

\--outfile=VALUE

Name of the zip file you want to output the query results. Default is _queryresults.zip_

\--force

Overwrites the existing file.

\--timeout=VALUE

timeout for the query. Specify this in seconds

\--commit

Commits any changes made by the SQL command to the database. By default, the SQL command is run as a transaction, but is rolled back at completion.

**Example:** `rmtadmin query <SQLCommand> --outfile=<path and the output file name>`

## rmtadmin register

**Note:** Added in version 2020.2

Registers the Agent using a bootstrap file. The bootstrap file can be downloaded using the [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file) command.

This command is can only be used on the Agent and should be run on the machine where you want to install the Agent.

### Synopsis

`rmtadmin register [options][positional parameter] [global option]`

### Positional Parameter

bootstrap

The file path including the name of the bootstrap file.

### Options

\--username

Required. Name of the admin user created during the RMT Server installation.

\--password

Required. Password for the user account.

\--password-file

Path including the file name that contains the password information. Password can be supplied in the command line or a file that contains the password. If neither is provided, you will be prompted for the password.

\--server-name

Name of the node where Agent is being installed. It defaults to the machine name if no name is specified.

\--server-description

Custom description for the Server.

**Example:** `rmtadmin register <bootstrap file name and path> --server-name=<server name>`

## rmtadmin restart

Restarts the Resource Monitoring Tool applications. When run from the machine where RMT Server is installed, it restarts the RMT Server application. When run on a node where the Agent is installed, it restarts just the Agent application on that particular node.

This command can be run from both the RMT Server and Agent.

**Note:** The RMT Server does not support remote agent restarts. The `--agent` option only works locally on an agent node. If you have multiple agents, you must run `rmtadmin restart --agent` (or `rmtadmin restart`) directly on each agent host machine.

### Synopsis

`rmtadmin restart [options] [global option]`

### Options

If no option is specified, the command acts as though `-all` is used:

**RMT Server:**

\--all

Restarts all services.

Restarts the RMT Server.

\--mq

Restarts the message queue service.

\--db

Restarts the database service.

**Agent:**

\--agent

Restarts the Agent service running on the machine.

**Example:** `rmtadmin restart --db`

## rmtadmin rotate-mq-certificate

Rotates the Agent message queue client certificate on the agent machine. Run this command after running `rmtadmin rotate-mq-certificate` on the Server machine.

This command must be run from the RMT Agent.

### Synopsis

`rmtadmin rotate-mq-certificate [options] [positional parameter]`

### Positional Parameter

bootstrap

The file path including the name of the bootstrap file.

### Options

\--username

Required. The username for the master server.

\--password

Required. Password for the master server user account.

\--password-file

Path including the file name that contains the master server password information. Password can be supplied in the command line or a file that contains the password. If neither is provided, you will be prompted for the password.

\--confirm-restart

Confirms service restart and bypasses confirmation prompt.

## rmtadmin rotate-mq-certificates

Rotates message queue server and client certificates on the Server machine.

This command must be run from the RMT Server.

### Synopsis

`rmtadmin rotate-mq-certificates [options]`

### Options

\--confirm-restart

Confirms service restart and bypasses confirmation prompt.

## rmtadmin servers

**Note:** Added in version 2021.2

Lists all the Tableau Server nodes across all environments or a specific environment.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin servers [positional parameter][global option]`

### Positional Parameter

env

Optional. Specify the identifier of the environment to get a list of Tableau Server nodes registered in that environment. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

## rmtadmin service-setup

**Note:** Added in version 2021.4. Used to install, or update the user credential for Resource Monitoring Tool services including RMT Server, Agent, Rabbit MQ, and PostgreSQL database. This is useful to update service information post-install.

**This command works on both RMT Server and Agent installed on Windows.**

### Synopsis

`rmtadmin service-setup [positional parameter][options][global option]`

### Positional Parameter

At least one of the following values must be specified:

all

Updates all available services. Can be run on both RMT and Agent. When run on a Tableau Server node, updates the Agent on that node.

master

Updates the RMT Server.

agent

Updates the Agent. Can only be run on the Agent (Tableau Server node).

db

Updates the database service. Can only be run on RMT Server.

mq

Updates the message queue service. Can only be run on RMT Server.

### Options

\--confirm

Optional. Confirm that you want to make updates. Can be run on both RMT and Agent. When run on a Tableau Server node, updates the Agent on that node.

\--user-type

Required for RMT Server and Agent. The type of account that is used to run RMT Server or Agent. Allowed values are:

- Virtual account (RMT Server only)
- network-service
- local-system
- local-service
- username (user name of local or domain user account)

\--username

Specifies the username of the account. Required if using a local or domain user account.

\--password

Specifies the password for the account. Required if using a local or domain user account.

\--password-file

Optional. The path to the location of the file, including the file name where the password information is stored.

\--append-permissions

Optional. Appends new permissions. Use this if you do not want to overwrite the existing permissions.

## rmtadmin set

Sets the value of a specified configuration key.

**This command works both on the RMT Server and Agent.**

### Synopsis

`rmtadmin set [positional parameter] [global option]`

### Positional Parameters

key

The configuration key you want to change the value for.

value

\--master

The new value you want to use.

**Example:** `rmtadmin set mq:port <port number>` where mq:port is the key and the <port number> is the value.

### Supported configuration keys

<table>
                        <colgroup><col>
                        <col>
                        <col>
                        <col>
                        <col>
                        </colgroup><thead>
                            <tr class="header">
                                <th>Key</th>
                                <th>Data Type</th>
                                <th>Applies To</th>
                                <th>DEFAULT</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="even">
                                <td><code>auth:disableLocalAuthentication</code>
                                </td>
                                <td>Boolean</td>
                                <td>RMT Server</td>
                                <td>FALSE</td>
                                <td>On setting this to true, creating user with authentication mode as local is not permitted. &nbsp;Added in version 2024.2</td>
                            </tr>
                            <tr class="even">
                                <td><code>auth:disableUserManagementUI</code>
                                </td>
                                <td>Boolean</td>
                                <td>RMT Server</td>
                                <td>FALSE</td>
                                <td>On setting this to true, user management from UI is not permitted. &nbsp;Added in version 2024.2</td>
                            </tr>
                            <tr class="even">
                                <td><code>db:cleanup:batchSize</code>
                                    <p>&nbsp;</p>
                                </td>
                                <td>Interger</td>
                                <td>RMT Server</td>
                                <td>100000</td>
                                <td>The maximum number of rows deleted per batch during PostgreSQL delete clean up operations. Increase this to speed up database cleanup if you have a very large installation with hundreds of thousands or millions of stale rows in your database. Added in version 2025.3.4.</td>
                            </tr>
                            <tr class="even">
                                <td><code>monitoring:antiDomainLockoutEnabled</code>
                                </td>
                                <td>Boolean</td>
                                <td>RMT Server</td>
                                <td>TRUE</td>
                                <td>When set to TRUE (the default), the anti domain lockout feature is enabled. Added in version 2025.1.1.</td>
                            </tr>
                            <tr class="even">
                                <td><code>monitoring:antiDomainLockoutTimeSeconds</code>
                                </td>
                                <td>Integer</td>
                                <td>RMT Server</td>
                                <td>600</td>
                                <td>The time duration for which all the attempts to Tableau server will be throttled before attempting the connection again. Added in version 2025.1.1.</td>
                            </tr>
                            <tr class="even">
                                <td><code>monitoring:antiDomainMaxFailedLoginAttempts</code>
                                </td>
                                <td>Integer</td>
                                <td>RMT Server</td>
                                <td>3</td>
                                <td>The threshold of consecutive unsuccessful login attempts to Tableau Server for anti domain lockout to be activated. Added in version 2025.1.1.</td>
                            </tr>
                            <tr class="even">
                                <td><code>mq:tls:certificateHostName</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server and Agent</td>
                                <td>n/a</td>
                                <td>Host name in the certificate to use when connecting to RabbitMQ via TLS</td>
                            </tr>
                            <tr class="even">
                                <td><code>mq:tls:enabled</code>
                                </td>
                                <td>Boolean</td>
                                <td>RMT Server and Agent</td>
                                <td>FALSE</td>
                                <td>Enable/disable TLS connection to RabbitMQ</td>
                            </tr>
                            <tr class="even">
                                <td><code>mq:port</code>
                                </td>
                                <td>Integer</td>
                                <td>RMT Server and Agent</td>
                                <td>5672</td>
                                <td>RabbitMQ host port number.</td>
                            </tr>
                            <tr class="even">
                                <td><code>server:web:responseheader</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server</td>
                                <td>&nbsp;</td>
                                <td>
                            Set the value of a specific custom response header.
                            <p>For more information see <a href="https://help.tableau.com/current/server/en-us/rmt-response-headers.htm" class="xref">Tableau Resource Monitoring Tool (RMT) Response Headers</a>.</p></td>
                            </tr>
                            <tr class="even">
                                <td><code>server:web:responseheaders</code>
                                </td>
                                <td>String</td>
                                <td>RMT Server</td>
                                <td>&nbsp;</td>
                                <td>
                            Set the values of multiple custom response headers.
                            <p>For more information see <a href="https://help.tableau.com/current/server/en-us/rmt-response-headers.htm" class="xref">Tableau Resource Monitoring Tool (RMT) Response Headers</a>.</p></td>
                            </tr>
                            <tr class="even">
                                <td><code>server.web.run</code>
                                </td>
                                <td>Boolean</td>
                                <td>Agent</td>
                                <td>TRUE</td>
                                <td>Enable or disable the Agent’s web interface.</td>
                            </tr>
                        </tbody>
                    </table>

### Options

\--backup

Creates a backup of the configuration file before making changes.

Use the [get](#heading--get) command to view the current configuration value.

## rmtadmin start

Starts the Resource Monitoring Tool services. When this is run on the RMT Server, it will start the RMT Server only. When run on an Agent, it will start the Agent on the machine you are running the command from.

This command works both on the RMT Server and Agent

### Synopsis

`rmtadmin start [options] [global option]`

### Options

At least one option must be specified:

**RMT Server:**

\--all

Starts all services.

\--master

Starts the RMT Server.

\--mq

Starts the message queue service.

\--db

Starts the database service.

**Agent:**

\--agent

Starts the Agent service running on the machine.

**Example:** `rmtadmin start --all`

## rmtadmin status

Checks the status of the application and running services on the machine you are running this command on. For RMT Server, the status report confirms that the RMT Server is connected to the database and message queue. For Agents, the status report confirms that the agent is connected to the RMT Server.

**This command can be run both on the RMT Server and the Agent.**

This command returns the following:

- Application status (running or not)
- License status
- MQ connection
- Queue details
- Memory used
- Disk space used
- Tableau server version on machine
- Process topology of Tableau Server that is stored in Agent config file.

Beginning with version 2024.2.0, when run on the RMT Server, the command returns:

- Disk space usage warning if messaging tables in the local database are using more space than the warning threshold (4 GB). For more information, see [Troubleshoot Messaging Tables Disk Usage Warnings](https://help.tableau.com/current/server/en-us/rmt-troubleshoot-messaging-table-disk-usage-warning.htm)

### Synopsis

`rmtadmin status [global option]`

## rmtadmin stop

Stops the Resource Monitoring Tool services. When this command is run on the RMT Server, it will only stop the RMT Server. When run on a machine where Agent is installed, it will only stop the Agent on that machine.

**This command can be run both on the RMT Server and the Agent.**

### Synopsis

`rmtadmin stop [options] [global option]`

### Options

At least one option must be specified:

**RMT Server:**

\--all

Stops all services.

\--master

Stops the RMT Server.

\--mq

Stops the message queue service.

\--db

Stops the database service.

**Agent:**

\--agent

Stops the Agent service running on the machine.

**Example:** `rmtadmin stop --db`

## rmtadmin test-env

**Note:** Added in version 2021.2

Tests the various connection points between Resource Monitoring Tool and Tableau Server. This includes testing Tableau Server Repository connection, Tableau Server API connections, and Advanced Management capabilities.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin test-env [positional parameter][global option]`

### Positional Parameter

\--env

Optional. The identifier of the environment that the Resource Monitoring Tool is monitoringThis is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

\--force

Optional. Use this option to update the baseline immediately even if enough data is not available. By default the command will wait for 50 successful loads to calculate the baseline

## rmtadmin update-baseline

**Note:** Added in version 2021.4

Updates the baseline for all view loads. Baseline is the 95th percentile of 50 successful initial load times for a view.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin update-baseline [options][global option]`

### Options

env

Required. This is the system generated identifier. You can find this by going to **Admin** > **Environments** **\>** **Edit Environment**. On this page, in the **Environment Details** section, you will see the identifier for the environment.

## rmtadmin update-env

**Note:** Added in version 2021.2

Updates the environment settings.

**This command only works on the RMT Server.**

### Synopsis

`rmtadmin update-env [options][global option]`

### Options

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 115px;">
                        <col>
                        <col style="width: 234px;">
                        </colgroup><thead>
                            <tr>
                                <th>Option</th>
                                <th>Required?</th>
                                <th>Description</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>--non-interactive	
</td>
                                <td>
                                    <p>No</p>
                                    <p>	
</p>
                                </td>
                                <td>Disables all interactive prompts. 
</td>
                            </tr>
                            <tr>
                                <td>--no-test</td>
                                <td>
                                    <p>No</p>
                                    <p>	</p>
                                </td>
                                <td>Disables testing API and repository connections. </td>
                            </tr>
                            <tr>
                                <td>--name</td>
                                <td>Yes</td>
                                <td>	The name of the environment. </td>
                            </tr>
                            <tr>
                                <td>--id</td>
                                <td>No</td>
                                <td>Identifier of the environment used in web interface URLs. <p>This is the system generated identifier.  You can find this by going to <b>Admin</b> &gt; <b>Environments</b> <b>&gt; </b><b>Edit Environment</b>. On this page, in the <b>Environment Details</b> section, you will see the identifier for the environment.  </p></td>
                            </tr>
                            <tr>
                                <td>--gateway-url</td>
                                <td>
                                    <p>No</p>
                                    <p>&nbsp;</p>
                                </td>
                                <td>
                                    <p>URL used to access the Tableau Server gateway.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--version	</td>
                                <td>No	</td>
                                <td> Tableau Server version that this environment will be monitoring. </td>
                            </tr>
                            <tr>
                                <td>--api-username	</td>
                                <td>No</td>
                                <td>User name of the account used to connect to Tableau Server APIs. The user account should be a Tableau Server administrator with access to all Tableau Server sites. </td>
                            </tr>
                            <tr>
                                <td>--api-password</td>
                                <td>No</td>
                                <td>
                                    <p>Password of the Tableau Server API&nbsp;user account used to connect to Tableau Server APIs. </p>
                                </td>
                            </tr>
                            <tr>
                                <td>--api-password-file		</td>
                                <td>No</td>
                                <td>The path to the file containing the password of the Tableau Server API&nbsp;user account.</td>
                            </tr>
                            <tr>
                                <td>--repository-server	</td>
                                <td>No</td>
                                <td>This is the server name for the PostgreSQL database that in installed with the <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td>
                            </tr>
                            <tr>
                                <td>--repository-port	</td>
                                <td>No</td>
                                <td>The port number of the Tableau Server Repository database. </td>
                            </tr>
                            <tr>
                                <td>--repository-username		</td>
                                <td>No	</td>
                                <td>
                                    <p>Username used to connect to PostgreSQL database installed with the Tableau Server Repository.</p>
                                    <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accesses the Tableau Server Repository database directly for performance reasons. For this to work, access to the repository must be enabled, with a password set for the <b>readonly</b>&nbsp;database user. For details, see <a href="https://help.tableau.com/current/server/en-us/perf_collect_server_repo.htm#Get" class="xref">Enable access to the Tableau Server repository</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--repository-password		</td>
                                <td>No	</td>
                                <td>
                                    <p>Password for the user account used to connect to the PostgreSQL database that is installed with the Tableau Server .</p>
                                    <p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accesses the Tableau Server Repository database directly for performance reasons. For this to work, access to the repository must be enabled, with a password set for the <b>readonly</b>&nbsp;database user. For details, see <a href="https://help.tableau.com/current/server/en-us/perf_collect_server_repo.htm#Get" class="xref">Enable access to the Tableau Server repository</a>.</p>
                                </td>
                            </tr>
                            <tr>
                                <td>--repository-password</td>
                                <td>No</td>
                                <td>The path including the file name where the password for the user account used to connect to the PostgreSQL database that is installed with Tableau Server. </td>
                            </tr>
                            <tr>
                                <td>--repository-ssl-mode</td>
                                <td>
                                    <p>No</p>
                                </td>
                                <td>
                                    <p>Tableau Server Repository SSL&nbsp;Mode:</p>
                                    <p><b>Prefer</b> SSL or <b>Require</b> SSL to configure SSL connections to Tableau Repository. </p>
                                    <p><b>Disable</b> to never use SSL to make Tableau Server Repository connections. </p>
                                </td>
                            </tr>
                            <tr>
                                <td>--repository-ssl-thumbprint	
</td>
                                <td>
                                    <p>No	</p>
                                </td>
                                <td>When configuring Tableau Server PostgreSQL to allow direct connections, Tableau Server creates a certificate and keys. You can choose to either supply the thumbprint for the certificate that was generated by Tableau Server, or copy the <b>server.crt</b> file to the Resource Monitoring Tool Server machine. If you choose to copy the certificate file, you don't have to supply the thumbprint. For more information, see <a href="https://help.tableau.com/current/server/en-us/ssl_config_direct_cx.htm" class="xref">Configure Postgres SSL to Allow Direct Connections from Clients</a>.</td>
                            </tr>
                        </tbody>
                    </table>

**Example:**`rmtadmin update-env --name=<new name>`

## rmtadmin users

Shows a list of the Resource Monitoring Tool user accounts.

This command works only on the RMT Server.

### Synopsis

`rmtadmin users`

## rmtadmin version

Shows the current version information for the RMT Server when run on the RMT Sever machine. It shows the current version information of the Agent installed on the machine that you are running the command from.

**This command can be run both on the RMT Server and the Agent.**

### Synopsis

`rmtadmin version`

## rmtadmin ziplogs

Creates a ZIP archive file containing the Resource Monitoring Tool log files.

**This command works both on the RMT Server and Agent but only includes the log files from the application the command is run on.**

### Synopsis

`rmtadmin ziplogs [positional parameter] [option] [global option]`

### Positional Parameter

filename

Name of the output zip file. Defaults to log.zip if no name is provided.

### Option

\--force

Overwrites the existing file.

**Example:** `rmtadmin ziplogs <zip file name> --force`

## Global Option

\--help

Shows the help for the command.