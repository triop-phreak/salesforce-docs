---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd10239c50111c1ab8e60eade732276b51ff02404e9c564fc3b5925cc7822903
title: tabcmd Commands
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/tabcmd_cmd.md
canonical_url: https://help.tableau.com/current/online/en-gb/tabcmd_cmd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 482911cd21da58e317407da32ee7bc9a54bef4289d130f04fcb71ec8ac6984dd
description: Reference for tabcmd commands and their options.
---
[Skip to main content](#main-content)

# tabcmd Commands

**Important:** Between August 2024 and March 2025, Tableau Cloud sites were migrated to Salesforce's [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1). As a result of the migration, tabcmd 1.0 is no longer supported. Plan your migration to tabcmd 2.0 as soon as possible to ensure you will not be impacted. This retirement does not impact Tableau Server.

**Note:** In most cases, you must use tabcmd command-line utility 2.0 (tabcmd 2.0) with Tableau Cloud. Tabcmd 2.0 is available at [Tableau tabcmd](https://tableau.github.io/tabcmd). This new version allows you to: run tabcmd commands on MacOS and Linux, authenticate using personal access tokens (PATs), and allows you to be multi-factor authentication (MFA) compliant. Version 2.0 is built on public endpoints available in the Python-based Tableau Server Client (TSC).

You can use the following commands with the tabcmd command line tool in Tableau Cloud:

[login](#id5fba51c9-5608-4520-8ceb-2caf4846a2be)

[logout](#id8f512aec-57a4-4ed4-94c4-86e91ea9cc9c)

[get _url_](#id7e0a0627-ad89-4135-a1c2-85b1d8472568)

[addusers](#id1999d76f-638e-47d4-86ac-fe8e206ed364) (to group)

[creategroup](#idbfa546df-2be7-444f-8bb8-07978b127783)

[deletegroup](#id0d009916-bee3-4ef0-a6ac-22188c0e7f30)

[export](#id7cb8d032-a4ff-43da-9990-15bdfe64bcd0)

[createproject](#id5a3316ed-45bb-4da4-b557-58492b2d4ac8)

[deleteproject](#idfdf59712-84ed-4590-9471-541d316917a6)

[publish](#iddf805b62-18ff-4497-9245-adc6905b2084)

[createextracts](#id5a3316ed-45bb-4da4-b557-1111112d4ac8)

[refreshextracts](#id4cdb3410-1c41-4dad-b1d2-306542ac9b32)

[deleteextracts](#id5a3316ed-45bb-4da4-b557-2222222d4ac8)

[delete _workbook-name_ or _datasource-name_](#idfdf59712-84ed-4590-9471-541d316917a6)

[createsiteusers](#idd1b7729f-dd20-475a-96f6-17fcd2577894)

[deletesiteusers](#deletesiteusers)

[removeusers](#id5cc30cba-44b8-48b0-93d6-5707938d157a)

[version](#id825f5d18-529c-408a-b876-57693195bbdd)

## addusers _group-name_

Adds users to the specified group.

**Example**

`tabcmd addusers "Development" --users "users.csv"`

### Options

`--users`

Add the users in the given `.csv` file to the specified group. The file should be a simple list with one user name per line. User names aren't case sensitive. The users should already be created on Tableau Cloud.

For more information, see [CSV Import File Guidelines](https://help.tableau.com/current/online/en-gb/csvguidelines.htm).

`--[no-]complete`

When set to `complete` this option requires that all rows be valid for any change to succeed. If not specified, `--complete` is used.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createextracts

Creates extracts for a published workbook or data source.

### Options

`-d`, `--datasource`

The name of the target data source for extract creation.

`--embedded-datasources`

A space-separated list of embedded data source names within the target workbook. Enclose data source names with double quotes if they contain spaces. Only available when creating extracts for a workbook.

`--encrypt`

Create encrypted extract.

`--include-all`

Include all embedded data sources within target workbook. Only available when creating extracts for workbook.

`--parent-project-path`

Path of the project that is the parent of the project that contains the target resource. Must specify the project name with --project.

`--project`

The name of the project that contains the target resource. Only necessary if --workbook or --datasource is specified. If unspecified, the default project 'Default' is used.

`-u`, `-url`

The canonical name for the resource as it appears in the URL.

`-w`, `-workbook`

The name of the target workbook for extract creation.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## creategroup _group-name_

Creates a group. Use `addusers` to add users after the group has been created.

**Example**

`tabcmd creategroup "Development"`

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createproject _project-name_

Creates a project.

**Example**

`tabcmd createproject -n "Quarterly_Reports" -d "Workbooks showing quarterly sales reports."`

### Options

`-n`, `--name`

Specifies the name of the project that you want to create.

`--parent-project-path`

Specifies the name of the parent project for the nested project as specified with the `-n` option. For example, to specify a project called "Nested" that exists in a "Main" project, use the following syntax: `--parent-project-path "Main" -n "Nested"`.

`-d`, `--description`

Specifies a description for the project.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createsiteusers _filename.csv_

Adds users to a site, based on information supplied in a comma-separated values (CSV) file. If the user isn't already created on the server, the command creates the user before adding that user to the site.

The CSV file must contain one or more user names and can also include (for each user) a password, full name, licence type, administrator level, publisher (yes/no) and email address. For information about the format of the CSV file, see [CSV Import File Guidelines](https://help.tableau.com/current/online/en-gb/csvguidelines.htm).

As an alternative to including administrator level and publisher permissions in the CSV file, you can pass access level information by including the `--role` option and specifying the site role you want to assign users listed in the CSV file.

By default, users are added to the site that you're logged in to. To add users to a different site, include the global `--site` option and specify that site. (You must have permissions to create users on the site you specify.)

**Example**

`tabcmd createsiteusers "users.csv" --role "Explorer"`

### Options

`--admin-type`

Deprecated. Use the `--role` option instead.

`--auth-type`

Sets the authentication type (`TableauID` or `SAML`) for all users in the `.csv` file. If unspecified, the default is `TableauID`.

**Note:** To use SAML authentication, the site itself must be SAML-enabled as well. For information, see [Enable SAML Authentication on a Site or TCM](https://help.tableau.com/current/online/en-gb/saml_config_site.htm).

`--[no-]complete`

Deprecated. Default error behaviour: if there are more than 3 errors within a ten-row span, then the command will fail.

`--no-publisher`

Deprecated. Use the `--role` option instead.

`--nowait`

Don't wait for asynchronous jobs to complete.

`--publisher`

Deprecated. Use the `--role` option instead.

`--role`

Specifies a site role for all users in the `.csv` file. When you want to assign site roles using the --role option, create a separate CSV file for each site role.

Valid values are: `ServerAdministrator`, `SiteAdministratorCreator`, `SiteAdministratorExplorer`, `SiteAdministrator`, `Creator`, `ExplorerCanPublish`, `Publisher`, `Explorer`, `Interactor`, `Viewer`, and `Unlicensed`.

The default is `Unlicensed` for new users and unchanged for existing users. Users are added as unlicensed also if you have a user-based server installation, and if the `createsiteusers` command creates a new user, but you have already reached the limit on the number of licences for your users.

**Note:** On a multi-site Tableau Server, if you want to assign the `ServerAdministrator` site role using the `--role` option, use the [`createusers`](#createusers) command instead of `createsiteusers`.

`--silent-progress`

Don't display progress messages for the command.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## delete _workbook-name_ or _datasource-name_

Deletes the specified workbook or data source from the server.

This command takes the name of the workbook or data source as it is on the server, not the file name when it was published.

**Example**

`tabcmd delete "Sales_Analysis"`

### Options

`-r`, `--project`

The name of the project containing the workbook or data source you want to delete. If not specified, the “Default” project is assumed.

`--parent-project-path`

Specifies the name of the parent project for the nested project as specified with the `-r` option. For example, to specify a project called "Nested" that exists in a "Main" project, use the following syntax: `--parent-project-path "Main" -r "Nested"`.

`--workbook`

The name of the workbook you want to delete.

`--datasource`

The name of the data source you want to delete.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteextracts

Deletes extracts for a published workbook or data source.

### Options

`-d`, `--datasource`

The name of the target data source for extract deletion.

`--embedded-datasources`

A space-separated list of embedded data source names within the target workbook. Enclose data source names with double quotes if they contain spaces. Only available when deleting extracts for a workbook.

`--encrypt`

Create encrypted extract.

`--include-all`

Include all embedded data sources within target workbook.

`--parent-project-path`

Path of the project that is the parent of the project that contains the target resource. Must specify the project name with --project.

`--project`

The name of the project that contains the target resource. Only necessary if --workbook or --datasource is specified. If unspecified, the default project 'Default' is used.

`-u`, `-url`

The canonical name for the resource as it appears in the URL.

`-w`, `-workbook`

The name of the target workbook for extract deletion.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletegroup _group-name_

Deletes the specified group from the server.

**Example**

`tabcmd deletegroup "Development"`

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteproject _project-name_

Deletes the specified project from the server.

Using `tabcmd`, you can specify only a top-level project in a project hierarchy. To automate tasks you want to perform on a project within a parent project, use the equivalent Tableau [REST API](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_ref.htm%23API_Reference "Opens REST API reference in new browser tab") call.

**Example**

`tabcmd deleteproject "Designs"`

### Option

`--parent-project-path`

Specifies the name of the parent project for the nested project as specified with the command. For example, to specify a project called "Designs" that exists in a "Main" project, use the following syntax: `--parent-project-path "Main" "Designs"`.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletesiteusers _filename.csv_

Removes users from from the site that you're logged in to. The users to be removed are specified in a file that contains a simple list with one user name, per line. (No additional information is required beyond the user name.)

By default, if the server has only one site, or if the user belongs to only one site, the user is also removed from the server. On a Tableau Server Enterprise installation, if the server contains multiple sites, users who are assigned the site role of **Server Administrator** are removed from the site but aren't removed from the server.

If the user owns content, the user's role is change to **Unlicensed**, but the user isn't removed from the server or the site. The content is still owned by that user. To remove the user completely, you must change the owner of the content and then try removing the user again.

**Example**

`tabcmd deletesiteusers "users.csv"`

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## export

Exports a view or workbook from Tableau Cloud and saves it to a file. This command can also export just the data used for a view. View data is exported at the summary level. To export detail-level data, you must use the Tableau Server UI. For details, see [Download Views and Workbooks](https://help.tableau.com/current/pro/desktop/en-gb/export.htm).

Note the following when you use this command:

- **Permissions**: To export, you must have the Export Image permission. By default, this permission is Allowed or Inherited for all roles, although permissions can be set per workbook or view.
- **Exporting data**: To export just the data for a view, use the `--csv` option. This exports the summary data used in a view to a .csv file.
- **Specifying the view, workbook, or data to export**:
    
    - Use part of the URL to identify what to export, specifically the `"workbook/view"` string as it appears in the URL for the workbook or view. Don't use the “friendly name”, and exclude the `:iid=_<n>_` session ID at the end of the URL.
        
        For example, the Tableau sample view _Order Details_ in the _Superstore_ workbook has a URL similar to this: `<server_name>/#/views/Superstore/OrderDetails?:iid=2`
        
        To export the _Order Details_ view, use the string `Superstore/OrderDetails`.
        
        Do _not_ use `Superstore/Order Details`, or `Superstore/OrderDetails?:iid=2`.
    - If the server is running multiple sites and the view or workbook is on a site other than Default, Use `-t <site_id>`.
    - To export a workbook, get the URL string by opening a view in the workbook, and include the view in the string you use.
        
        In the above example, to export the _Superstore_ workbook, use the string `Superstore/OrderDetails`.
    - To export a workbook, it must have been published with Show Sheets as Tabs selected in the Tableau Desktop Publish dialog box.
        
        **Note:** The Tableau workbook that contains the [admin views](https://help.tableau.com/current/online/en-gb/adminview.htm) can't be exported.
    - To filter the data you download, add a parameter filter using this format:
        
        ?<filter\_name>=value
        
        or, if filtering on a parameter and that parameter has a display name that matches the name of a measure or dimension:
        
        `?Parameters.<filter_name>=value`
- The saved file's format: Your format options depend on what's being exported. A workbook can only be exported as a PDF using the `--fullpdf` argument. A view can be exported as a PDF (`--pdf`) or a PNG (`--png`).
- **The saved file's name and location** (optional): If you don't provide a name, it will be derived from the view or workbook name. If you don't provide a location, the file will be saved to your current working directory. Otherwise, you can specify a full path or one that's relative to your current working directory.
    
    **Note**: You must include a file name extension such as `.csv` or `.pdf`. The command doesn't automatically add an extension to the file name that you provide.
- **Dashboard web page objects not included in PDF exports**: A dashboard can optionally include a web page object. If you're performing an export to PDF of a dashboard that includes a web page object, the web page object won't be included in the PDF.
- **Non-ASCII and non-standard ASCII characters and PDF exports**: If you're exporting a view or workbook with a name that includes a character outside the ASCII character set, or a non-standard ASCII character set, you need to URL encode (percent-encode) the character.
    
    For example if your command includes the city `Zürich`, you will need to URL encode it as `Z%C3%BCrich`:
    
    `tabcmd export "/Cities/Sheet1?locationCity=Z%C3%BCrich" -fullpdf`

**Clearing the Cache to Use Real-Time Data**

You can choose to add the URL parameter `?:refresh=yes` to force a fresh data query instead of pulling the results from the cache. If you're using tabcmd with your own scripting and the `refresh` URL parameter is being used a great deal, this can have a negative impact on performance. It is recommended that you use `refresh` only when real-time data is required – for example, on a single dashboard instead of on an entire workbook.

**Examples**

_Views_

`tabcmd export "Q1Sales/Sales_Report" --csv -f "Weekly-Report.csv"`

`tabcmd export -t Sales "Sales/Sales_Analysis" --pdf -f "C:\Tableau_Workbooks\Weekly-Reports.pdf"`

`tabcmd export "Finance/InvestmentGrowth" --png`

`tabcmd export "Finance/InvestmentGrowth?:refresh=yes" --png`

_Workbooks_

`tabcmd export "Q1Sales/Sales_Report" --fullpdf`

`tabcmd export "Sales/Sales_Analysis" --fullpdf --pagesize tabloid -f "C:\Tableau_Workbooks\Weekly-Reports.pdf"`

### Options

`-f`, `--filename`

Saves the file with the given filename and extension.

`--csv`

View only. Export the view data (summary data) in `.csv` format.

`--pdf`

View only. Export as a PDF.

`--png`

View only. Export as an image in `.png` format.

`--fullpdf`

Workbook only. Export as a PDF. The workbook must have been published with Show Sheets as Tabs enabled.

`--pagelayout`

Sets the page orientation (`landscape` or `portrait`) of the exported PDF. If not specified, its Tableau Desktop setting will be used.

`--pagesize`

Sets the page size of the exported PDF as one of the following: `unspecified`, `letter`, `legal`, `note folio`, `tabloid`, `ledger`, `statement`, `executive`, `a3`, `a4`, `a5`, `b4`, `b5`, or `quarto`. Default is `letter`.

`--width`

Sets the width in pixels. Default is 800 px.

`--height`

Sets the height in pixels. Default is 600 px.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## get _url_

Gets the resource from Tableau Cloud that is represented by the specified (partial) URL. The result is returned as a file.

Note the following when you use this command:

- **Permissions**: To get a file, you must have the Download/Web Save As permission. By default, this permission is allowed or inherited for all roles, although permissions can be set per workbook or view.
- **Specifying a view or workbook to get**: You specify a view to get using the `"/views/<workbookname>/<viewname>.<extension>"` string, and specify a workbook to get using the `"/workbooks/<workbookname>.<extension>"` string. Replace `<workbookname>` and `<viewname>` with the names of the workbook and view as they appear in the URL when you open the view in a browser and replace <extension> with the type of file you want to save. Don't use the session ID at the end of the URL (`?:iid=<n>`) or the "friendly" name of the workbook or view.
    
    For example, when you open a view _Regional Totals_ in a workbook named _Metrics Summary_, the URL will look similar to this:
    
    `/views/MetricsSummary_1/RegionalTotals?:iid=1`
    
    Use the string `/views/MetricsSummary_1/RegionalTotals.<extension>` to get the view.
    
    Use the string `/workbooks/MetricsSummary_1.<extension>` to get the workbook.
    
    When downloading workbooks and views from Tableau Cloud, the content of the .twb or .twbx file is stored in plain text. All data, including filter values that may give semantic clues to the data, will be readable by anyone who opens the file.
- **File extension**: The URL must include a file extension. The extension determines what is returned. A view can be returned in PDF, PNG, or CSV (summary data only) format. A Tableau workbook is returned as a TWB if it connects to a published data source or uses a live connection, or a TWBX if it connects to a data extract.
    
    **Note**: If you're downloading a view to a PDF or PNG file, and if you include a `--filename` parameter that includes the .pdf or .png extension, you don't have to include a .pdf or .png extension in the URL.
- **The saved file's name and location** (optional): The name you use for `--filename` should include the file extension. If you don't provide a name and file extension, both will be derived from the URL string. If you don't provide a location, the file is saved to your current working directory. Otherwise, you can specify a full path or one that's relative to your current working directory.
- **PNG size** (optional): If the saved file is a PNG, you can specify the size, in pixels, in the URL.

**Clearing the cache to use real-time data**

You can choose to add the URL parameter `?:refresh=yes` to force a fresh data query instead of pulling the results from the cache. If you're using tabcmd with your own scripting, using the `refresh` parameter a great deal can have a negative impact on performance. It is recommended that you use `refresh` only when real-time data is required – for example, on a single dashboard instead of on an entire workbook.

**Examples**

_Views_

`tabcmd get "/views/Sales_Analysis/Sales_Report.png" --filename "Weekly-Report.png"`

`tabcmd get "/views/Finance/InvestmentGrowth.pdf" -f "Q1Growth.pdf"`

`tabcmd get "/views/Finance/InvestmentGrowth" -f "Q1Growth.pdf"`

`tabcmd get "/views/Finance/InvestmentGrowth.csv"`

`tabcmd get "/views/Finance/InvestmentGrowth.png?:size=640,480" -f growth.png`

`tabcmd get "/views/Finance/InvestmentGrowth.png?:refresh=yes" -f growth.png`

_Workbooks_

`tabcmd get "/workbooks/Sales_Analysis.twb" -f "C:\Tableau_Workbooks\Weekly-Reports.twb"`

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## login

**Important:** tabcmd 1.0 does not support multi-factor authentication (MFA). To use tabcmd with Tableau Cloud, use [Tableau tabcmd 2.0](https://tableau.github.io/tabcmd) (new window). For more information about Tableau Cloud and MFA, see [Multi-Factor Authentication and Tableau Cloud](https://help.tableau.com/current/online/en-gb/to_security_mfa.htm).

Logs in a Tableau Cloud user.

Use the `--server`, `--site`, `--username`, `--password` global options to create a session.

**Note**: When you use the **tabcmd login** command, you can't use SAML single sign-on (SSO), even if your site is configured to use SAML. To log in, you must pass the user name and password of a user who has been created in your site. You will have the permissions of the Tableau Cloud user that you're signed in as.

If you want to log in using the same information you've already used to create a session, just specify the `--password` option. The server and user name stored in the cookie will be used.

If the server is using a port other than 80 (the default), you will need to specify the port.

You need the `--site` (`-t`) option only if the server is running multiple sites and you're logging in to a site other than the Default site. If you don't provide a password you will be prompted for one. If the `--no-prompt` option is specified and no password is provided, the command will fail.

Once you have logged in, the session will continue until it expires on the server or the `logout` command is run.

**Example**

Log in to the Tableau Cloud site with the specified site ID:

`tabcmd login -s https://prod-useast-b.online.tableau.com -t siteID -u user@email.com -p password`

### Options

`-s`, `--server`

If you're running the command from a Tableau Server computer that’s on your network, you can use `http://localhost`. Otherwise, specify the computer's URL, such as `http://bigbox.myco.com` or `http://bigbox`.

If the server is using SSL, you will need to specify `https://` in the computer's URL.

For Tableau Cloud, specify the full URL including the pod that your site is deployed to. For example: `https://prod-useast-b.online.tableau.com`.

`-t`, `--site`

Include this option if the server has multiple sites, and you're logging in to a site other than the default site.

The site ID is used in the URL to uniquely identify the site. For example, a site named West Coast Sales might have a site ID of west-coast-sales.

`-u`, `--username`

The username of the user logging in. For Tableau Cloud, the username is the user's email address.

`-p`, `--password`

Password for the user specified for `--username`. If you don't provide a password you will be prompted for one.

`--password-file`

Allows the password to be stored in the given `filename.txt` file rather than the command line, for increased security.

`-x`, `--proxy`

Use to specify the HTTP proxy server and port (Host:Port) for the tabcmd request.

`--no-prompt`

Don't prompt for a password. If no password is specified, the `login` command will fail.

`--cookie`

Saves the session ID on login. Subsequent commands won't require a login. This value is the default for the command.

`--no-cookie`

Don't save the session ID information after a successful login. Subsequent commands will require a login.

`--timeout SECONDS`

The number of seconds the server should wait before processing the `login` command. Default: 30 seconds.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## logout

Logs out of the server.

**Example**

`tabcmd logout`

## publish _filename.twb(x)_, _filename.tds(x)_, or _filename.hyper_

Publishes the specified workbook (.twb(x)), data source (.tds(x)), or extract (.hyper) to Tableau Cloud.

If you're publishing a workbook, by default, all sheets in the workbook are published without database user names or passwords.

The permissions initially assigned to the workbook or data source are copied from the project that the file is published to. Permissions for the published resource can be changed after the file has been published. 

If the workbook contains user filters, one of the thumbnail options must be specified.

**Note:** Publishing extended or composed data sources using tabcmd isn’t supported at this time. If you publish a composed workbook or data source file with tabcmd, it won’t be properly linked to its parents on the server.

**Example**

`tabcmd publish "analysis_sfdc.hyper" -n "Sales Analysis"   --oauth-username "user-name" --save-oauth`

If the file isn't in the same directory as tabcmd, include the full path to the file.

**Example**

`tabcmd publish "\\computer\volume\Tableau Workbooks\analysis_sfdc.hyper" -n "Sales Analysis" --oauth-username "username" --save-oauth`

### Options

`-n`, `--name`

Name of the workbook or data source on the server. If omitted, the workbook, data source, or data extract will be named after filename.

`-o`, `--overwrite`

Overwrites the workbook, data source, or data extract if it already exists on the server.

`-r`, `--project`

Publishes the workbook, data source, or data extract into the specified project. Publishes to the “Default” project if not specified.

`--parent-project-path`

Specifies the name of the parent project for the nested project as specified with the `-r` option. For example, to specify a project called "Nested" that exists in a "Main" project, use the following syntax: `--parent-project-path "Main" -r "Nested"`.

`--db-username`

Use this option to publish a database user name with the workbook, data source, or data extract.

If you connect to the data through a protected OAuth connection and access token, us the `--oauth-username` option instead.

`--db-password`

Use this option to publish a database password with the workbook, data source, or extract.

`--save-db-password`

Stores the provided database password on the server.

`--oauth-username`

The email address of the user account. Connects the user through a preconfigured OAuth connection, if the user already has a saved access token for the cloud data source specified in `--name`. Access tokens are managed in user preferences.

For existing OAuth connections to the data source, use this option instead of `--db-username` and `--db-password`.

`--save-oauth`

Saves the credential specified by `--oauth-username` as an embedded credential with the published workbook or data source.

Subsequently, when the publisher or server administrator signs in to the server and edits the connection for that workbook or data source, the connection settings will show this OAuth credential as embedded in the content.

If you want to schedule extract refreshes after publishing, you must include this option with `--oauth-username`. This is analogous to using `--save-db-password` with a traditional database connection.

`--thumbnail-username`

If the workbook contains user filters, the thumbnails will be generated based on what the specified user can see. Can't be specified when `--thumbnail-group` option is set.

`--thumbnail-group`

If the workbook contains user filters, the thumbnails will be generated based on what the specified group can see. Can't be specified when `--thumbnail-username`option is set.

`--tabbed`

When a workbook with tabbed views is published, each sheet becomes a tab that viewers can use to navigate through the workbook. Note that this setting will override any sheet-level security.

`--append`

Append the extract file to the existing data source.

`--replace`

Use the extract file to replace the existing data source.

`--disable-uploader`

Disable the incremental file uploader.

`--restart`

Restart the file upload.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## refreshextracts _workbook-name_ or _datasource-name_

Performs a full or incremental refresh of extracts belonging to the specified workbook or data source.

This command takes the name of the workbook or data source as it appears on the server, not the file name when it was published. Only an administrator or the owner of the workbook or data source is allowed to perform this operation.

**Notes:** 

- This method will fail and result in an error if your Server Administrator has disabled the **RunNow** setting for the site. For more information, see [Tableau Server Settings](https://help.tableau.com/current/server/en-gb/maintenance_set.htm).
- You can use tabcmd to refresh supported data sources that are hosted in the cloud. For example, SQL Server, MySQL, PostgreSQL on a cloud platform; Google Analytics; and so on.
- To refresh on-premises data with tabcmd, the data source must be a type that can be configured for Tableau Bridge [Recommended schedules](https://help.tableau.com/current/online/en-gb/to_sync_schedule.htm). For all other data sources that connect to on-premises data, you can use Bridge or the command-line data extract utility. Learn more at [Use Bridge to Keep Data Fresh](https://help.tableau.com/current/online/en-gb/qs_refresh_local_data.htm) and [Automate Extract Refresh Tasks from the Command Line](https://help.tableau.com/current/online/en-gb/to_refresh_extract_commandline.htm).

**Examples**

tabcmd refreshextracts --datasource sales\_ds

tabcmd refreshextracts --project "Sales External" --datasource sales\_ds

tabcmd refreshextracts --project "Sales External" --parent-project-path "Main" --project "Sales External" --datasource sales\_ds

tabcmd refreshextracts --workbook "My Workbook"

tabcmd refreshextracts --url SalesAnalysis

tabcmd refreshextracts --workbook "My Workbook" --addcalculations

tabcmd refreshextracts --datasource sales\_ds --removecalculations

### Options

`--incremental`

Runs the incremental refresh operation.

`--synchronous`

Adds the full refresh operation to the queue used by the Backgrounder process, to be run as soon as a Backgrounder process is available. If a Backgrounder process is available, the operation is run immediately. The refresh operation appears on the Background Tasks report.

During a synchronous refresh, `tabcmd` maintains a live connection to the server while the refresh operation is underway, polling every second until the background job is done.

**Note:** The `--synchronous` option isn't available for data sources refreshed with Tableau Bridge.

`--workbook`

The name of the workbook containing extracts to refresh. If the workbook has spaces in its name, enclose it in quotes.

`--datasource`

The name of the data source containing extracts to refresh.

`--project`

Use with `--workbook` or `--datasource` to identify a workbook or data source in a project other than _Default_. If not specified, the Default project is assumed.

`--parent-project-path`

Specifies the name of the parent project for the nested project as specified with the `--project` option.

For example:

- To specify a project called "Nested" that exists in a "Main" project, use the following syntax:
- \--parent-project-path "Main" --project "Nested"
- To specify a project called "Nested2" that is nested within the "Nested" project:
- \--parent-project-path "Main/Nested" --project "Nested2"

`--url`

The name of the workbook as it appears in the URL. A workbook published as “Sales Analysis” has a URL name of “SalesAnalysis”.

`--addcalculations`

Use with `--workbook` to materialise calculations in the embedded extract of the workbook or `--datasource` to materialise calculations in the extract data source. Adds the operation to the queue used by the Backgrounder process. If a Backgrounder process is available, the operation runs immediately. This operation appears on the [Background Tasks for Extracts](https://help.tableau.com/current/online/en-gb/adminview_backgrnd.htm) administrative view.

`--removecalculations`

Use with `--workbook` or `--datasource` to remove calculations that were previously materialised. Adds the operation to the queue used by the Backgrounder process. If a Backgrounder process is available, the operation runs immediately. This operation appears on the [Background Tasks for Extracts](https://help.tableau.com/current/online/en-gb/adminview_backgrnd.htm) administrative view.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## removeusers _group-name_

Removes users from the specified group.

**Example**

`tabcmd removeusers "Development" --users "users.csv"`

### Options

`--users`

Remove the users in the given `.csv` file from the specified group. The file should be a simple list with one user name per line.

`--[no-]complete`

Requires that all rows be valid for any change to succeed. If not specified `--complete` is used.

Global options

The following options are used by all `tabcmd` commands. The `--server`, `--user` and `--password` options are required at least once to begin a session. An authentication token is stored so subsequent commands can be run without including these options. This token remains valid for five minutes after the last command that used it.

`-h`, `--help`

Displays the help for the command.

**Note:** Some commands listed may not apply when using tabcmd with Tableau Cloud.

`-s`, `--server`

The Tableau Cloud URL, which is required at least once to begin session.

`-u`, `--user`

The Tableau Cloud username, which is required at least once to begin session.

`-p`, `--password`

The Tableau Cloud password, which is required at least once to begin session.

`--password-file`

Allows the password to be stored in the given `.txt` file rather than the command line for increased security.

`-t`, `--site`

Indicates that the command applies to the site specified by the Tableau Cloud site ID, surrounded by single quotes or double quotes. Use this option if the user specified is associated with more than one site. Site ID is case-sensitive when using a cached authentication token. If you do not match the case, you may be prompted for a password, even if the token is still valid.

`--no-prompt`

When specified, the command will not prompt for a password. If no valid password is provided the command will fail.

`--[no-]cookie`

When specified, the session ID is saved on login so subsequent commands will not need to log in. Use the `no-` prefix to not save the session ID. By default, the session is saved.

`--timeout`

Waits the specified number of seconds for the server to complete processing the command. By default, the process will wait until the server responds.

`--`

Specifies the end of options on the command line. You can use `--` to indicate to `tabcmd` that anything that follows `--` should not be interpreted as an option setting and can instead be interpreted as a value for the command. This is useful if you need to specify a value in the command that includes a hyphen. The following example shows how you might use `--` in a `tabcmd` command, where `-430105/Sheet1` is a required value for the `export` command.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

**Tip**: For Tabcmd 1.0 commands available for Tableau Server, see [tabcmd commands](https://help.tableau.com/current/server/en-gb/tabcmd_cmd.htm).