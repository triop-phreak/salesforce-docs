---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b64d7145a3ed414d206829c88f39b316df60cb86b24e32ccf8fe75040d60ef79
title: "Migration Plans: Workbooks"
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/cmt-plan_workbooks.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/cmt-plan_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c13b4af72221b669bc50c46182789b00da01814f4e6bdb07e62351cf07d249a7
description: Select and map workbooks for migration in a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Migration Plans: Workbooks

You have successfully signed in to your source and destination sites and selected projects. The next step is to prepare your workbooks for migration.

**Note:** If your workbooks or data sources include extracts, be sure you read and understand the information in [Migrate Workbooks and Data Sources with Extracts](https://help.tableau.com/current/server-linux/en-us/cmt-migration_extracts.htm).

## Step 1: Workbook selection

All of the workbooks in the source site and selected projects appear on the Workbook Selection screen.

![Workbook selection window with the specific workbooks option selected and six previews of the selected visualizations shown.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-select.png)

If you make any changes to the workbooks in the source site while on this step, you can click Refresh to update the workbook listings. There are several different ways to select these workbooks.

### Specific workbooks selection

There are three buttons in the Specific section. Any choices from the Basic section will immediately include the specifically selected workbook in the migration plan. Alternately, you can individually select specific workbooks by clicking on each one.

#### Select all

The Select All button will select or clear selection of all the workbooks in the site. If additional workbooks are added to the site after the plan is saved, they will not be automatically added the next time the plan is used.

#### Display:

##### Thumbnails

The default view shows your workbooks in thumbnail previews to help you differentiate each of them. In this view, mousing over the thumbnail will show previews of the other worksheets and dashboards within that workbook.

##### List

The list view is a more succinct listing that also provides additional information, including Workbook Name, Project, Tableau Version, and Last Modified.

Clicking on any of the column headers will sort the workbooks appropriately. Also, mousing over any of the workbooks will also provide a floating preview of the worksheets and dashboards within that workbook. List view is particularly useful if you have a large amount of workbooks in a site.

### Rule Based selection

You can use Rule Based selection to choose workbooks based on specific criteria. Rule-based options will create workbook selection criteria to be used when the migration plan is run. Be aware that selecting "all" in any of the Rule Based options is different than the Specific Workbooks selection. A rule-based "all" selection will always include all workbooks, so any newly added workbooks are included in future migrations.

![Interface for setting rules based on project tags and publisher for workbook migration.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-rulebased.png)

The Rule Based radio button allows you to select workbooks by using the following options:

#### Workbooks in projects

This menu allows you to select workbooks from specific projects.

#### Workbooks tagged with

This menu allows you to select workbooks by their tags.

#### Workbooks published by

This menu allows you to select workbooks by their author.

With each option, you can select individually or multiple by clicking on the option next to each entry. All selected workbooks will appear in the Selection Description box.

### All Workbooks selection

The last option is to select the All Workbooks radio button, which selects all workbooks in all projects in the site.

Using the All Workbooks radio button is different than selecting all of the workbooks using the Specific Workbook method because it will use every workbook in the source site each time the migration plan is used in the future.

![Workbook selection options with all workbooks in all projects selected.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-select-all.png)

When you're satisfied with your workbook selections, click Next.

## Step 2: Workbook mapping

You can now map your selected workbooks from the source file to the destination file. Mapping allows you to rename source workbooks as they are migrated and choose different destinations. You can also add mapping to change the project, prefix, or suffix for the workbooks as well. Projects can be added to the Destination in this section as well.

If you make no changes here, then the selected workbooks will simply be migrated with the same name and into the same project as the source. If you have not defined projects in your destination site, then they will be migrated into the Default project. To add workbook mapping click the Add Mapping button. The following options will appear in the mapping area.

![Interface for adding new workbook mappings with options for renaming and changing projects.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-mapping.png)

### Rename workbook

![Workbook mapping interface with fields for source and destination project and workbook names.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-mapping-rename.png)

This transformation allows you to filter by the Source project and select the desired workbook(s) to rename. In the Destination field, select which project you would like the workbook to be directed to and enter the desired name.

### Change project

![Interface for changing workbook prefix with options to remove or replace.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-mapping-chgproj.png)

By default, the workbooks are migrated to the same project in the destination. This mapping allows you to change the destination project for all workbooks from a source project.

### Add project

When renaming the workbook or changing the project, the Add New option allows you to create a destination project without having to sign in to the destination site and create the project manually. You can create both projects and nested projects using the Add New dialog box.

![A form for creating a new project with fields for location, project name, parent project, and description.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-mapping-chgproj-new.png)

### Change prefix

![Interface for changing workbook prefix with options to remove or replace.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-mapping-chgprefix.png)

This allows you to remove or replace the prefix for workbooks from one or all source projects.

### Change suffix

Like the prefix mapping, you can remove or replace the suffix for workbooks from one or all source projects.

## Step 3: Workbook transformations

You can change and modify your workbooks by using the Transformation step.

![A button labeled "Add Transformation" with a dropdown arrow.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-add-transform-button.png)

Transformations modify your workbooks in a specified manner. Additional transformations can be included via plug-ins or will be added in future versions of the application. Click on the Add Transformation drop-down menu to see the selection of Transformations currently available.

![A drop-down menu of workbook transformation options.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-add-transform-list.png)

Selecting any of the transformations will bring up the Edit Transformation window, which will allow you to customize it to your selected workbooks. All transformations will be completed in the order that they are listed from top to bottom.

For all of the different types of transformations, there are two basic steps. The first step is to make your selection for the transformation. In this case, select the workbook(s) you want to transform. The selection area is similar to the Workbook Selection section of the Planning phase with all of the features of the Basic selection radio button: Select/Unselect All, Refresh, Thumbnail Display, and List Display. At the top of the list, you can select Select All workbooks, which is an option to automatically select all workbooks for future transformations. You can also Refresh the workbook display window to reflect any changes or updates to the source site.

![A window with choices to edit a transformation.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-edit-transform-workbook.png)

The second step is to use the options tab to enter the specific selections for whichever transformation you select.

![A form to edit a parameter value, complete with fields for the parameter name, data type, and value.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-edit-transform-options.png)

Each of the workbook transformations have different values to be entered on the options tab, and the tab will have different names, depending on the transformation you're editing:

### Replace URL action

Replace part or all of a URL action inside the workbook using this transformation. On the options tab, enter the text to be matched and its replacement value. The replacement functionality is intended for URL actions and doesn't check the entire workbook XML.

![Two text boxes with labels, "Match" and "Replacement."](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-action-url.png)

#### Example:

URL: `www.exampledev.com`

Match: `dev`

Replacement: `Prod`

Result: `www.exampleProd.com`

### Set parameter value

Define a new parameter. On the options tab, enter the name of the Parameter, the data type from the drop-down menu, and the value.

![A form with fields for a parameter name, data type, and value.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-parameter.png)

### Remove images

Remove any images (such as a watermark) in the selected workbooks by entering in the file name on the options tab. There is an additional check box to receive a warning during migration if no image is found.

![A text field labeled "File Name" and a warning message about no matching images found in the workbook.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-image-remove.png)

### Remove tooltip commands

Remove all of the tooltip commands from the selected workbooks. There are no additional options to define for this transformation.

### Replace images

Replace images embedded in the selected workbooks. On the options tab, enter the file name of the current image and the replacement image. You can replace images using a local file path or URL.

![A text field labeled "File Name" and a warning message about no matching images found in the workbook.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-image-replace.png)

#### Example:

File Name: `image.png`

Replacement Image URL: `https://www.exampledev.com/replacementImage.png`

### Zoom control visibility

Set the visibility mode from the drop-down menu: Automatic, Show on Hover, or Hide on the options tab.

![A visibility mode dropdown menu with "Automatic" chosen.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-zoom.png)

### Web page URL replacement

Replace part or all of a web page URL used on dashboards using this transformation. On the options tab, enter the text that should be matched and its replacement value.

![Two empty text fields labeled "Match" and "Replacement"](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-web-url-replace.png)

#### Example:

URL: `www.exampledev.com`

Match: `dev`

Replacement: `Prod`

Result: `www.exampleProd.com`

## Step 4: Data source transformations

The next step in planning your workbooks for your enterprise migration are your data source transformations. It is similar in function to the Workbook Transformations step. These are for data sources that are packaged within the workbooks. Published data sources are handled in a different step in the process.

![A button labeled "Add Transformation" with a dropdown arrow.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-transform-add-button.png)

Click on the Add Transformation drop-down menu and the following options will appear:

![List of data source transformations including table name replacement and SQL setting adjustments.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-transform-datasource-add-list.png)

Selecting any of the data source transformations will bring up the Edit Transformation window, which will allow you to customize it to your selected data sources. All transformations will be completed in the order that they are listed from top to bottom.

For all of the different types of data source transformations, there are two basic steps. The first step is to enter in the match criteria for the desired data source. Depending on which connection type you select, more fields will appear on the Match Criteria tab.

![Data source transformation interface with fields for setting new connection values and matching criteria.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-transform-datasource-edit-criteria.png)

Click on the Preview Source Connections to find any connections that match the criteria entered.

![A table that previews a data source transformation.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-transform-preview.png)

The second step is to use the options tab to enter the specific selections for whichever transformation you select.

![Custom SQL setting interface for data source transformations.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-transform-datasources-edit-options.png)

Each of the data source transformations have different values to be entered on the options tab:

#### Set calculation formula

On the options tab, you can replace the calculation for a column.

![A form with fields for a column name and a formula.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-transform-calc-set.png)

#### Set connection info

On the New Connection Values tab, enter the authentication method and connection details for the new data source. Depending on which connection type you select, more fields will appear.

**Change published data sources with CMT**

As of version 2022.1, select the Tableau Server (Published Data Source) connection type to change the published data source for a workbook. This can reduce the manual steps required when migrating workbooks between Tableau environments, for example, promoting content from development to production.

To change the published data source, select a data source from the drop-down menu and enter the Tableau Username for authentication. The user must exist on the destination site and have the Connect capability for the published data source.

- For file-based data sources, users will access the workbook and see data based on permissions of the specified Tableau user.
- For all other data sources, users are prompted for their own database credentials when the view or workbook loads.

If Tableau Username isn't specified, only users with the Connect capability can see data in the workbook.

![A form with fields for the published data source and your Tableau username.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-transform-set-cx.png)

#### Set custom SQL

On the New Custom SQL tab, enter the name of the custom SQL query you want to modify for Match Query Name. The query name must match the custom SQL query name from the physical layer of the data source. If these names don't match, the transformation will fail. For more information about data modeling and the physical layer, see [The Tableau Data Model](https://help.tableau.com/current/server-linux/en-us/datasource_datamodel.htm).

After entering the query name, enter the desired Custom SQL in the text field. Be aware that custom SQL can negatively impact the performance of your workbooks if improperly used.

![A text box labeled "Match Query Name" and a larger text box labeled "Custom SQL".](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-transform-set-custom-sql.png)

#### Remove extract

There is no options tab for this transformation, simply enter in the Match Criteria information and the extract will be removed during migration.

In addition, on each of the transformations you can enter notes in the Comments section on the left-hand side of the Edit Transformation window.

#### Apply saved credentials

Deprecated in version 2022.3. Use the Set Connection Info data source transformation instead.

On the options tab, enter the Tableau Username and corresponding Saved Credentials Username for the data connection. You can only apply saved credentials for existing data connections on the Account Settings page of your Tableau site. For more information, see [Manage Saved Credentials for Data Connections](https://help.tableau.com/current/server-linux/en-us/manage_stored_credentials.htm).

![Two text boxes request a Tableau username and a saved credentials username.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-datasource-transform-saved-credentials.png)

## Step 5: Publish options

The final step in the Workbooks phase is to select publish options and create transformations for tags, extract refresh schedules, and permissions.

![Publish options for workbooks including overwrite controls and permission settings.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-publish-options.png)

#### Reset dashboard selections

This option deselects all objects on dashboards.

#### Overwrite newer workbooks

If checked, a workbook will be migrated even if it will overwrite a workbook that has been created at the same time or more recently than the moved workbook

#### Copy workbook permissions

When selected, the migration tool will attempt to match source workbook permissions as closely as possible.

#### Copy extract refresh schedules

When selected, the migration tool will attempt to set the destination workbook extract refresh schedule(s) to schedules matching the source's name.

**Note:** Extract refresh schedules cannot be created in Tableau Cloud. This option is not available if the destination is a Tableau Cloud site. For more information, see [Migration Limitations](https://help.tableau.com/current/server-linux/en-us/cmt-migration_limitations.htm).

#### Copy embedded credentials for workbooks

Copy the embedded credentials for data sources embedded in workbooks. Only available when migrating from Tableau Server to Tableau Cloud sites. For more information, see [Migrate Workbooks and Data Sources with Embedded Credentials](https://help.tableau.com/current/server-linux/en-us/cmt-migration_embedded_credentials.htm).

**Note:** CMT does not support embedded credential migration for OAuth connections. To migrate OAuth credentials to the destination site, use the [Set Connection Info](#plan_wkbk_data_trans) data source transformation.

#### Copy workbook owner

Copy workbook owner settings from the source location to assign the workbook owner. If unselected, the Content Migration Tool user is given ownership of the workbook in the destination location.

#### Apply user mappings

Apply user mappings to assign content ownership. Select this option if there are differences in username syntax in the destination location. For more information, see [Migration Plans: Permissions and Ownership](https://help.tableau.com/current/server-linux/en-us/cmt-plan_users.htm).

### Add option

Click on the Add Option drop-down menu for the different types of transformations you can add:

![Interface for adding workbook publish options including tag management and permission settings.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-pub-option-add.png)

For all of the different types of transformations, there are two basic steps. The first step is to make your selection for the transformation. In this case, select the workbook(s) you want to transform. The selection area is similar to the Workbook Selection section of the Planning phase with all of the features of the Basic selection radio button: Select/Unselect All, Refresh, Thumbnail Display, and List Display. At the top of the list, you can select Select All workbooks, which is an option to automatically select all workbooks for future transformations. You can also Refresh the workbook display window to reflect any changes or updates to the source site.

![Tag addition interface for workbooks with fields for tag selection and application.](/tableau/current/en-us/server-linux/en-us/Img/cmt-plan-workbook-pub-option-add-tags.png)

The second step is to use the options tab to enter the specific selections for whichever transformation you select. **Note:** The options tab will have different names, depending on which transformation you are editing.

#### Add tags

This allows you to add one or more tags to the workbook. If you hover your mouse over a previously entered tag, a blue "X" will appear to allow deletion.

![An Edit Option dialog with options to select workbooks or add a tag.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-tags-add.png)

#### Remove tags

This allows you to add one or more tags to the workbook. If you hover your mouse over a previously entered tag, a blue "X" will appear to allow deletion. You can also choose to remove the tag from the source or destination workbooks.

![A window for removing tags from workbooks.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-tags-remove.png)

#### Apply extract refresh schedules

Here you can apply destination extract refresh schedules to migrated workbooks. The list of schedules generated are from the destination.

**Note:** Extract refresh schedules cannot be created in Tableau Cloud. This option is not available if the destination is a Tableau Cloud site. For more information, see [Migration Limitations](https://help.tableau.com/current/server-linux/en-us/cmt-migration_limitations.htm).

![A dialog box with options for applying extract refresh schedules, including end of the month, Saturday night, and weekday early mornings.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-sched-refresh.png)

#### Set permissions

This transformation is to edit the permissions for the selected workbooks. Enter in a Group or User and then click Add. Adjust the permissions as desired. The four different options are to Allow the permission, Deny the permission, Inherit, or to keep the Source Value.

![A window that shows permissions for a workbook.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-permissions-set.png)

#### Set Generate Thumbnail As

This allows you to set the User or Group to be used for generating user-specific data in the workbook thumbnail after being migrated. Each option has a drop down to select the desired user or group.

![A dialog box to generate thumbnails as a user or a group.](/tableau/current/en-us/server-linux/en-us/Img/ptd-plan-workbook-thumbnail-gen.png)

## Step 6: Continue to the next step

After selecting your workbooks and preferences, click Next to continue to the [Migration Plans: Published Data Sources](https://help.tableau.com/current/server-linux/en-us/cmt-plan_datasources.htm) section of the planning phase.

## Who can do this

Tableau site user with an Explorer role or higher. To migrate content, you must have **View** and **Download/Save a Copy** capabilities for workbooks on the source site and **View** and **Publish** capabilities for target projects on the destination site. For more information, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm).