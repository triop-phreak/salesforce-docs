---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f790010ce9d00928fe2d331223d86fe1b0d97d83083d1afea8364957cc976c0b
title: "Migration Plans: Permissions and Ownership"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/cmt-plan_users.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/cmt-plan_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc63a0e328cc4acfa70e6e7616f5e80fa7989a7c7d12f90934bca10797e1f072
description: Map user, group, and domain permissions and ownership when migrating content.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Migration Plans: Permissions and Ownership

The Content Migration Tool allows you to replicate workbook and data source permissions to Tableau environments in different network domains or have differences in username or group syntax. You can create user permissions mappings to customize and secure content after it has been published to the destination location. Mappings are applied if Copy Project Permissions, Copy Workbook Permissions, or Copy Data Source Permissions have been selected earlier in the planning phase, along with Apply User Mappings.

For more information, see [Migration Plans: Source Projects](https://help.tableau.com/current/server-linux/en-us/cmt-plan_source_projects.htm), [Migration Plans: Workbooks](https://help.tableau.com/current/server-linux/en-us/cmt-plan_workbooks.htm), and [Migration Plans: Published Data Sources](https://help.tableau.com/current/server-linux/en-us/cmt-plan_datasources.htm).

## Mapping limitations

- Content Migration Tool will stop the migration process if it fails to find the mapped user or group in the destination location. Subsequent user or group permissions mappings are not checked after the first failure, and the plan must be run again.
- Content Migration Tool cannot replicate permissions if the source content has permissions for multiple users and groups with identical names. This only occurs when there are duplicate user or group names sourced from separate domains.

## Step 1: Add mapping

To add user permissions mapping, click Add Mapping and select whether to change the name of a domain, user, group or to import mappings from a comma-separated values (CSV) file. If Content Migration Tool is unable to match a permission in the destination location, the source content will not be migrated.

![User mapping addition interface with options for domain, user, and group mapping.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-user-add.png)

### Domain Mapping

Domain permissions mapping applies to all users and groups in the destination location. If you are unsure about the source or destination domain, you can check the user and group pages on your Tableau site. If local user provisioning has been selected, the domain must be specified as `local`.

![Domain mapping interface showing source and destination domain fields.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-user-domain-mapping.png)

### User Mapping

User permissions mapping automatically populates a list of users from the source and destination locations using the syntax `domain\user`. You cannot enter and save the names of users that don't exist.

**Note:** When migrating between projects on the same site, the destination location and list of users will be the same. You can use mappings to update content ownership from `User_A` to `User_B` on the site.

![User mapping addition interface with options for domain, user, and group mapping.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-user-mapping.png)

### Group Mapping

Group permissions mapping automatically populates a list of users from the source and destination locations using the syntax `domain\group`. You cannot enter and save the names of groups that don't exist.

![Edit mapping interface showing source and destination group mapping options.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-group-mapping.png)

## Import mappings from a CSV file

Starting in version 2021.4, you can import a CSV file containing domain, user, and group mappings to quickly prepare your data for migration. Importing mappings can reduce the manual steps required to run a migration plan by allowing you to create and edit your mappings in bulk outside of Content Migration Tool. To import mappings, select Import from File from the Add Mapping menu.

### CSV file format requirements

When you create a CSV file to import mappings, make sure that the file meets the following requirements:

- The file does not include column headings. Tableau assumes that every line represents a mapping.
- The file contains three comma-separated values per row: mapping type, source domain/user/group, and destination domain/user/group.
- Include the domain for user names and groups if the server uses Active Directory authentication or "local" if a local identity store is used.

You must specify "domain," "user," or "group" for mapping type, as shown in the following table. The source and destination columns provide example syntax for Active Directory and a local identity store. Actual values in the CSV file will vary depending on your organization.

<table style="width: 100%;" class="simple-table"><colgroup><col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Mapping Type</td><td style="font-weight: bold;">Source</td><td style="font-weight: bold;">Destination</td></tr><tr><td>domain</td><td><code>&lt;domain&gt;</code></td><td><code>&lt;domain&gt;</code></td></tr><tr><td>user</td><td><code>&lt;domain&gt;</code>\<code>&lt;user name&gt;</code><br>local\<code>&lt;user name&gt;</code></td><td><code>&lt;domain&gt;</code>\<code>&lt;user name&gt;</code><br>local\<code>&lt;user name</code>&gt;</td></tr><tr><td>group</td><td><code>&lt;domain&gt;</code>\<code>&lt;group name&gt;</code><br>local\<code>&lt;group name&gt;</code></td><td><code>&lt;domain&gt;</code>\<code>&lt;group name&gt;</code><br>local\<code>&lt;group name&gt;</code></td></tr></tbody></table>

### Import user permissions mappings

To import user permissions mappings in the Content Migration Tool:

1. Click Add Mapping and select Import from File.
2. In the dialogue window, click Export CSV to export a .csv file containing all users and groups from the source site. Edit the resulting file in a text editor to add mappings for the destination site.
    
    If you already have a mapping file, skip to step 3.
    
    **Note:** The exported CSV file doesn't include domains from the source site. Domains must be added manually to the CSV to create domain mappings.
3. Click Import Mappings and select the mapping file you want to import.

Content Migration Tool will validate the mappings for errors when importing the file. If errors are detected, you must fix each error in the CSV file and then import it again.

### CSV import example

The following example shows a CSV file that contains multiple mapping types.

user,local\\hwilson,companyx.lan\\henry.wilson
user,local\\jjohnson,companyx.lan\\janna.johnson
user,local\\mkim,companyx.lan\\michele.kim
user,local\\fsuzuki,companyx.lan\\fred.suzuki
user,local\\awang,companyx.lan\\alan.wang
user,local\\snguyen,companyx.lan\\susan.nguyen
user,local\\lrodriguez,companyx.lan\\laura.rodriguez
user,local\\agarcia,companyx.lan\\ashley.garcia
group,local\\All Users,companyx.lan\\All Users
group,local\\Finance Team,companyx.lan\\Finance Group
domain,dev.mycompany,prod.mycompany

A preview window is displayed while importing the CSV that shows mappings removed, added or updated, unchanged, and ignored. Review that the mapping changes are correct and click Accept.

![User mapping addition interface with options for domain, user, and group mapping.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-user-import-preview.png)

Once the mappings are imported successfully, you can edit, delete, or change the mapping order as described in Step 2.

## Step 2: Change mapping order

After a permissions mapping is created, you can change the order using the Up or Down options to determine when it will be handled during the migration. When a domain, user, or group is handled in a permissions mapping, any subsequent permissions mappings for the source domain, user, or group will be ignored.

In the example below, permissions for `User_A` are mapped to `User_B`. Content Migration Tool will ignore the second permissions mapping because `User_A` has already been handled.

![User mapping interface with options to edit, delete, and reorder mappings.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-user-order_example.png)

In the example below, the first permissions mapping associates the domain for all users to `prod`. Content Migration Tool will ignore the second permissions mapping because the domain for `User_A` has already been handled.

![User and domain mapping interface with options for editing and reordering.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-user-override_example.png)

## Step 3: Continue to next step

When you are ready, click Next to continue to the [Migration Plans: Migration Scripts](https://help.tableau.com/current/server-linux/en-us/cmt-plan_scripts.htm) section of the planning phase.

## Who can do this

Tableau site user with an Explorer role or higher. To migrate content, you must have **View** and **Download/Save a Copy** capabilities for workbooks on the source site and **View** and **Publish** capabilities for target projects on the destination site. For more information, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm).