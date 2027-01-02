---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17371967244e5d9d6fd2a814933c792fa444fdc703626e65df371d03c93bfbd1
title: Export or Import a Site
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/sites_exportimport.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/sites_exportimport.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce592a41b3f2535dd36903fd321f49018f1502bcb88218f0c5a970679b855ba9
description: Export or import a site to migrate information between Tableau Server sites.
---
[Skip to main content](#main-content)

# Export or Import a Site

**Note:** For detailed information about migrating sites from Tableau Server to Tableau Cloud, see our [Tableau Cloud Manual Migration Guide](https://help.tableau.com/current/guides/migration/en-us/emg_intro.htm).

You can provision a new Tableau Server site by importing (migrating) information from another site. You do this by exporting the existing site’s (the _source_ site) information to a file. Then you complete steps to verify and import that information to the _target_ site.

## Site Migration Options

You can migrate a site in any of these ways:

- To another site on the same Tableau Server instance.
- To a site on a separate Tableau Server instance.
- From Tableau Server on Windows to Tableau Server on Linux or vice-versa.

**Note:** When migrating sites between instances of Tableau Server, the target site must be on a version of Tableau Server that is the equal to or later than the version of Tableau Server for the source site. Both the source and target sites must be from supported versions of Tableau Server.

## Site Migration Limitations

### What information is preserved in a site export

- The export file you create preserves workbooks, projects, data sources, and users. This includes permissions set on content, user favorites lists, and site quotas.
- Users’ custom views are preserved; however, depending on the type of site migration, custom view URLs might change in a way that breaks users’ bookmarks to their views.
- When you export a site on Tableau Server to import to another Tableau Server site, subscription and extract refreshes schedules are preserved.

### What information isn't preserved in a site export

- Usage data, which appears in the site’s administrative views, is not preserved. For example, view and data source counts, user actions, and performance data.
- Backgrounder jobs that are in-progress while a site is being exported, will not be exported and will not show up on the new site once the import is complete.
- OAuth access tokens embedded in data connections are reset. For those data sources, you will need to edit the connections and re-authenticate to the underlying data.
- Prep flow schedules and tasks are not included. These will need to be manually migrated.
- Content saved to users' Personal Space is not included.
- Collections aren't included in site exports until Tableau Server 2025.3.
- When migrating sites between different identity store types (Local to Active Directory/LDAP or Active Directory/LDAP to Local), user filters using Groups will break due to domain declaration differences. After the migration, you must manually recreate these user filters in any impacted workbooks and data sources on the destination site (specifically those using the `ISMEMBEROF()` function).

## Prepare the Source and Target Sites

Before you export a site, complete the following checklist to prepare both environments. Some of these instructions depend on whether both sites are on the same server instance or on separate ones.

### Delete stale content

Make sure the source site contains only what you want to import to the new site. As a best practice, remove anything from your source site that you do not want to include in your new site, whether these things will be included in an export/import, or will need to be manually migrated. Delete unused workbooks, data sources, or projects. If you have Prep flows or flow schedules you no longer use, delete these as well.

### Remove obsolete users

Confirm that all server users are licensed, and remove accounts that are no longer in use. You can’t remove users during the import process, so if the two sites are on the same server instance, all users you export from the source site are imported to the target site.

### Create or identify the target site

You must import a site file to a site that already exists on the target Tableau Server instance. Because the import process removes anything from the target site that is not included in the import file, we recommend that you import to an empty site. For more information, see [Add or Edit Sites](https://help.tableau.com/current/server-linux/en-us/sites_add.htm).

### Locate site IDs

The tsm command you use to export or import a site requires a parameter that takes the site ID. You can get the site ID from the URL when you are signed in to the site from a web browser.

If only one site exists on the server, that site is named Default. When you are signed in to the Default site, the browser URL looks something like this:

`https://server-name/#/projects`

In the URL, the absence of the `/site` parameter indicates that it’s the Default site. The site ID for the Default site is "Default" without the quotation marks.

On a multi-site Tableau Server deployment, the browser URL includes `#/site/` followed by the site ID. The following URL would appear if you navigate to the Views page on a site whose site ID is `finance`:

`https://localhost/#/site/finance/views`

![A web browser window displaying a Tableau Server address.](/tableau/current/en-us/server-linux/en-us/Img/ms_URL.png)

### Check the identity store

You can export from and import to sites that do not use the same user identity store type, but you will need to modify the mapping files used for the import. This step is built into the import process and described in [Step 3: Verify that site settings are mapped correctly](#verify-site-mappings).

### Create users on the target server if necessary

The site import process assigns users to the target site. If the source site is on a Tableau Server instance other than the target site, you must create users on the target server before you can perform the import. If the two sites are on the same Tableau Server instance, the target site has access to the existing users, and you can skip this step.

### Configure the target server to deliver subscriptions

Subscriptions are imported, but you must configure the server to deliver them. For more information, see [Set Up a Site for Subscriptions](https://help.tableau.com/current/server-linux/en-us/subscribe.htm).

### Check schedules

The Schedules page lists the existing schedules for extract refreshes and subscriptions.

![Subsciption and Extract Refresh schedule.](/tableau/current/en-us/server-linux/en-us/Img/sites_schedule.png)

For migrations **from one Tableau Server site to another**, refreshes and subscriptions assigned to default schedules on the source site are mapped to the same schedules on the target site. If the source site has schedules that do not exist on the target site, and the target site is on another Tableau Server instance, you must create the schedules on the target site that you want the source schedules to map to. You can edit the mapping files to make sure this is done as you expect.

## Tips for importing to a target with fewer users or schedules

When a target site has fewer users or schedules than the source site, many-to-one importing is not supported. How you can address this depends on whether the source and target sites are on the same Tableau Server instance.

You can take any of the following approaches that apply to your site migration use case:

- Remove extra users or schedules from the source site before you export. This is the preferred option if the two sites are on the same server instance.
- Add missing users or schedules to the target site before beginning the import. This is required if the target site is on another server instance.
- Add the missing users or schedules to the target site in the middle of the import process and manually update the mapping files. This is an option only if the sites are on the same instance.
- Manually map the users or schedules to different users and schedules in the target site during the import process. This is required if a user name differs between servers—for example, the exported user named _adavis@company.com_ is defined on the target site as _davisa_.

## Migrating a Site

You must use the `tsm sites` commands to complete the site migration process. The steps below walk you through exporting information from the source site, mapping site settings, and importing the mapped files to the target site.

### Step 1: Export a site

On the source Tableau Server machine, type the following command:

`tsm sites export --site-id <source-siteID> --file <filename>`  

Tableau Server must be running when you use the `export` command. During the export process, Tableau Server locks the site you are exporting.

For example, to export a site with site ID **weather-data** to the file **export-file.zip**, type the following:

`tsm sites export --site-id weather-data --file export-file`

By default, Tableau Server saves `<export-file>.zip` to `/var/opt/tableau/tableau_server/data/tabsvc/files/siteexports`. For more information, see [tsm File Paths](https://help.tableau.com/current/server-linux/en-us/cli_default_filepaths_tsm.htm#import-file-location).

### Step 2: Generate the import mapping files

To generate import files for the target site, you need the .zip file you created when you completed the steps in [Step 1: Export a site](#export-site-steps).

**Note:** The exported file does not give "Others" read permission by default. Depending on who is importing the file, you may need to adjust the permissions on the file to allow a non-owner to read it.

1. On the target Tableau Server machine, copy the exported .zip file to the directory Tableau Server expects to find the files for importing. For example:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports`
2. Verify that the target site already exists on Tableau Server, as the import process will not create a new site. For more information, see [Prepare the Source and Target Sites](#before-you-export).
3. Run the following command on the target Tableau Server machine (Tableau Server must be running):
    
    `tsm sites import --site-id <target-siteID> --file <export-file.zip>`
    
    This command generates a set of .csv files that show how source site settings will map to the target site. In the steps described in the next section of this article, you confirm these mappings and adjust them where needed.
    
    By default, these .csv files are generated to a `mappings` directory created under `siteimports`. For example:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_<id>_<date-time>/mappings`
    
    For more information, see [tsm File Paths](https://help.tableau.com/current/server-linux/en-us/cli_default_filepaths_tsm.htm#import-file-location).

### Step 3: Verify that site settings are mapped correctly

The .csv files you generated in the previous section describe how the source site’s resources will be assigned to the target site when the import is complete. Items in the files that Tableau Server was unable to map, and that you need to edit, are indicated by a series of question marks (`???`). Before you can complete the import process, you must replace the question marks with valid assignments on the target site.

**Important:** Some requirements apply to mapping users, schedules, and published content resources, particularly when the source and target sites are on separate Tableau Server instances. For more information, see [Prepare the Source and Target Sites](#before-you-export) earlier in this article.

#### To verify mapping files

1. Navigate to the directory that contains the .csv map files generated by the `tsm sites import` command. By default:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_<id>_<date-time>/mappings`
2. Use your preferred text editor to open one of the .csv files in the `mappings` directory, and do the following.
    
    1. Confirm that the mappings are correct.
    2. If an entry shows a series of question marks (`???`), replace them with a valid value.
        
        For descriptions of the settings in each of these files, use the tables in [Mapping File Content Reference](#map-file-reference) later in this article.
    3. Save the changes and preserve the CSV file formatting.
    
    Repeat this process for the remaining .csv files.

### Step 4: Import the correctly mapped files to the target site

After you verify the site mappings in the .csv files, you can import the settings to the new site to complete the migration process.

1. Run the following command on the target Tableau Server machine:
    
    `tsm sites import-verified --import-job-dir <import-id-directory> --site-id <target-siteID>`
    
    For example:
    
    `tsm sites import-verified --import-job-dir /var/opt/tableau/tableau_server/data/tabsvc/files/siteimports/working/import_ff00_20180102022014457   --site-id new-site`
2. When the success message appears, sign in to the new site and confirm that everything was imported as you expected.

**Note**: The `tsm sites import` and `tsm sites export` commands can leave a site in a locked state if an error occurs. To unlock a site, use the `tsm sites unlock` command.

## Mapping File Content Reference

The following tables list the columns in each of the mapping files created when you run the `tsm site import` command.

### CSV file name: mappingsDomainMapperForGroups

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 35%;">
                    <col style="width: 15%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <th>
                                <p>Column title</p>
                            </th>
                            <th>
                                <p>Can it be edited?</p>
                            </th>
                            <th>
                                <p>Description</p>
                            </th>
                        </tr>
                        <tr>
                            <td>
                                <p>source_name</p>
                            </td>
                            <td>
                                <p>No</p>
                            </td>
                            <td>
                                <p>A user group name on the source site.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>source_domain_name</p>
                            </td>
                            <td>
                                <p>No</p>
                            </td>
                            <td>
                                <p>The identity store type on the source site: either <b>local</b> (for local identity store) or a domain name (for Active Directory or LDAP external identity store).</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>target_domain_name</p>
                            </td>
                            <td>
                                <p>Yes*</p>
                            </td>
                            <td>
                                <p> The identity store type on the target site: either <b> local</b> for local identity store, or a domain name (such as example.com or example.lan) for Active Directory or LDAP external identity store. </p>
                                <p>*For the <span class="uicontrol">All Users</span> group, keep the <b>target_domain_name</b> value set to <b>local</b>,  even if your target server is configured for Active Directory identity store. The <b>All Users</b> group is a special default user group that must exist on every Tableau Server.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### CSV file name: mappingsScheduleMapper

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 35%;">
                    <col style="width: 15%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <th>
                                <p>Column title</p>
                            </th>
                            <th>
                                <p>Can it be edited?</p>
                            </th>
                            <th>
                                <p>Description</p>
                            </th>
                        </tr>
                        <tr>
                            <td>
                                <p>source_name</p>
                            </td>
                            <td>
                                <p>No</p>
                            </td>
                            <td>
                                <p>The names of custom and default extract or subscription schedules on the source site.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>source_scheduled_action_type</p>
                            </td>
                            <td>
                                <p>No</p>
                            </td>
                            <td>
                                <p>The type of schedule, either <b>Refresh Extract</b>, for extract refreshes, or <b>Subscriptions</b>, for subscription deliveries on the source site.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>target_name</p>
                            </td>
                            <td>
                                <p>Yes</p>
                            </td>
                            <td>
                                <p>The names of custom schedules on the target site. You can edit this value. For example, if the schedule is named <b>Friday Update</b> on the source site you can rename it  <b>Friday Refresh</b> on the target site. </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>target_scheduled_action_type</p>
                            </td>
                            <td>
                                <p>No*</p>
                            </td>
                            <td>
                                <p>The type of schedule, either <b>Refresh Extract</b>, for extract refreshes, or <b>Subscriptions</b>, for subscription deliveries on the target site. </p>
                                <p>*In the rare case that you see question marks (<code>???</code>) in this column, replace them with either <b>Refresh Extract</b> or <b>Subscriptions</b>, to match the entry you see under <b>source_scheduled_action_type</b>. </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### CSV file name: mappingsSiteMapper

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 35%;">
                    <col style="width: 15%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <th>
                                <p>Column title</p>
                            </th>
                            <th>
                                <p>Can it be edited?</p>
                            </th>
                            <th>
                                <p>Description</p>
                            </th>
                        </tr>
                        <tr>
                            <td>
                                <p>source_url_namespace</p>
                            </td>
                            <td>
                                <p>No</p>
                            </td>
                            <td>
                                <p>The site ID of the source site.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>target_url_namespace</p>
                            </td>
                            <td>
                                <p>No</p>
                            </td>
                            <td>
                                <p>The site ID&nbsp;of the target site. </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### CSV file name: mappingsSystemUserNameMapper

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 35%;">
                    <col style="width: 15%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <th>
                                <p>Column title</p>
                            </th>
                            <th>
                                <p>Can it be edited?</p>
                            </th>
                            <th>
                                <p>Description</p>
                            </th>
                        </tr>
                        <tr>
                            <td>
                                <p>source_name</p>
                            </td>
                            <td>
                                <p>No</p>
                            </td>
                            <td>
                                <p>The user name attribute of a user on the source site.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>source_domain_name</p>
                            </td>
                            <td>
                                <p>No</p>
                            </td>
                            <td>
                                <p> The identity store type on the source site: either <b>local</b> (for local identity store) or a domain name (for Active Directory or LDAP identity store), or <span class="uicontrol">external</span>. </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>target_name</p>
                            </td>
                            <td>
                                <p>Yes</p>
                            </td>
                            <td>
                                <p>The user name attribute for users who will be assigned to the target site upon import. </p>
                                <p>Confirm that all the user names in the list exist on the target server, and replace question marks (<code>???</code>) with user names that exist on the target server. </p>
                                <p>You cannot create user names by adding rows to the CSV file. Similarly, you cannot remove user names by deleting rows. </p>
                                <p>You can edit a user name in the <b>target_name</b> column to be different from its source user name, as long as the user already exists on the target server with that name. </p>
                                <p>For example, a user can have a <b>source_name</b> value of <b>agarcia@company.com</b> and a <b>target_name</b> value of <b>ashleygarcia@company.com</b>. </p>
                                <p>You can map a user on the source site to only one user name on the target site.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>target_domain_name</p>
                            </td>
                            <td>
                                <p>Yes</p>
                            </td>
                            <td>
                                <p>The identity store type on the target site: either <b>local</b> (for local identity store) or a domain name (for Active Directory or LDAP external identity store).</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### CSV file name: MappingsScheduleRecurrenceMapperWithAutoCreation

This file does not require updates.