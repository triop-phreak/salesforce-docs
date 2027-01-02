---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b676d322173ea81a39fd60dda965a2b75138bf54ca8d602f2456694cba993d4d
title: Use Data Roles to Validate your Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_validate_data.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_validate_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 758e0db081cb1b39b1edb204b8b87596fd3e2e6ceab391d13ee150680703ded8
description: Use standard and custom data roles to validate data in Tableau Prep.
products:
  - Tableau Prep
---
[Skip to main content](#main-content)

# Use Data Roles to Validate your Data

**Note**: Data source owners and Tableau administrators can add synonyms for specific data field names and values for Ask Data. For information about using data roles for Ask Data, see [Add Synonyms for Ask Data](https://help.tableau.com/current/pro/desktop/en-us/ask_data_synonyms.htm) in the Tableau Desktop help.

> [!WARNING]
> 
> **Note**: Tableau's Ask Data feature was retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2.

Use data roles to quickly identify whether the values in a field are valid or not. Tableau Prep delivers a standard set of data roles that you can select from or you can create your own using the unique field values in your data set.

When you assign a data role, Tableau Prep compares the standard values defined for the data role with the values in your field. Any values that don't match are marked with a red exclamation mark. You can filter your field to view only the valid or invalid values and take the appropriate actions to fix them. Once you've assigned a data role to your fields, you can use the Group Values option to group and match invalid values to valid ones based on spelling and pronunciation.

**Note**: Starting in version 2020.4.1, you can now create and edit flows in Tableau Server and Tableau Cloud. The content in this topic applies to all platforms, unless specifically noted. For more information about authoring flows on the web, see [Tableau Prep on the Web](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) in the Tableau Server help.

## Assign standard data roles to your data

Assign data roles provided by Tableau Prep to your field the same way you assign a data type. The data role identifies what your data values represent so Tableau Prep can automatically validate values and highlight ones that aren't valid for that role.

![Fields without a data role applied.](/tableau/current/en-us/prep/en-us/Img/prep_roles3.png)

For example if you have field values for geographical data, you can assign a data role of City and Tableau Prep compares the values in the field to a set of known domain values to identify values that don't match.

**Note**: Each field is analyzed independently so a City value of "Portland" in State "Washington" in Country "USA" might not be a valid city and state combination, but it won't be identified that way because it is a valid city name.

Tableau Prep Builder provides the following data roles:

- Email
- URL
- Geographic roles (Based on current geographic data and is the same data used by Tableau Desktop)
    
    - Airport
    - Area code (U.S.)
    - CBSA/MSA
    - City
    - Congressional District (U.S.)
    - Country/Region
    - County
    - NUTS Europe
    - State/Province
    - Zip code/Postal code

> [!TIP]
> 
> In Tableau Prep Builder version 2019.1.4 and later and on the web, if you assign a geographic role to a field, you can also use that data role to match and group values with the standard value defined by your data role. For more information about grouping values using data roles, see [Clean and Shape Data](https://help.tableau.com/current/prep/en-us/prep_clean.htm#Group_datarole).

To assign a data role to a field, do the following:

1. In the Profile pane, Results pane or data grid, click the data type for the field.
2. Select the data role for the field.
    
    ![The Data role menu and geographic submenu.](/tableau/current/en-us/prep/en-us/Img/prep_datarolemenu.png)
    
    Tableau Prep compares the field's data values to known domain values or patterns (for email or URL) for the data role you select and marks any values that don't match with a red exclamation point.
3. Click the drop-down arrow for the field and from the Show Values section select an option to show all values or only values that are valid or not valid for the data role.
    
    <table>
                            <tbody>
                                <tr>
                                    <td>
                                        <img src="https://help.tableau.com/current/prep/en-us/Img/prep_filterdataroles.png" alt="The More Options menu to show only valid or not valid data roles.">
                                    </td>
                                    <td>
                                        <img src="https://help.tableau.com/current/prep/en-us/Img/prep_invalidroles.png" alt="Prep data without a valid data role applied.">
                                    </td>
                                </tr>
                            </tbody>
                        </table>
4. Use the cleaning options on the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)menu for the field to correct any values that aren't valid. For more information about how to clean your field values see [About cleaning operations](https://help.tableau.com/current/prep/en-us/prep_clean.htm#Edit).

## Create custom data roles

> [!WARNING]
> 
> **Important**: Custom data roles will be retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2.

Starting in Tableau Prep Builder version 2019.3.1 and on the web, you can create your own custom data roles using the field values in your data sets to create a standard set of values that you or others can then use to validate fields when cleaning data. Select the field that you want to use, apply any cleaning operations to it if needed, then, publish it to Tableau Server or Tableau Cloud to use it in your flow or share your data roles with others.

If creating custom data roles when editing flows on the web, you can publish the custom data role directly to the server you are signed into.

### Requirements

- You can create custom data roles from single fields in your data set. Creating custom data roles from a combination of fields isn't supported.
- Publishing data roles to projects with locked permissions isn't supported.
- You can create custom data roles only for fields assigned to a data type of String and Number (whole).
- When you create a custom data role, Tableau Prep creates an output step in your flow that is specific to publishing the data role.
- Publishing custom data roles to multiple sites in the same flow isn't supported. If you publish the flow, you must publish the custom data role to the same site or server where the flow is published.
- Custom data roles are specific to the site, server and project where you publish them. All users with permissions to the location can use the custom data role, but must be signed into the site or server to select it or apply it. Custom data roles are assigned the default permission for the All Users group for new projects instead of None.
- Custom data roles aren't version specific. When applying a custom data role, the most current version is applied.
- Once published to Tableau Server or Tableau Cloud user with access to the site, server and project can view all data roles in that location.
    - Users with appropriate permissions can move, delete or edit permissions for the data roles.
    - The permissions you can set and actions you can take on a custom data role are similar to what you can do with a flow. For more information, see [Manage a Flow](https://help.tableau.com/current/server/en-us/prep_conductor_manage_flow.htm) and [Permission capabilities](https://help.tableau.com/current/server/en-us/permissions.htm#permission-capabilities) in the Tableau Server help.
- To edit a data role, you must make your changes in Tableau Prep Builder or in the flow on the web, then republish the data role using the same name to overwrite it. This process is similar to editing a published data source.

### Create a custom data role

1. In the Profile pane, data grid, or Results pane select the field you want to use to create a custom data role.
2. Click More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) for the field, and select Publish as Data Role.
    
    ![A Profile card in a Tableau Prep flow showing the More options menu with the Publish as Data Role option highlighted.](/tableau/current/en-us/prep/en-us/Img/prep_custom_data_role.png)
3. Select the server and project where you want to publish the data role.
    
    ![The Tableau Prep flow Output pane where you select the server and project where you want to publish the data role.](/tableau/current/en-us/prep/en-us/Img/prep_custom_data_role3.png)
4. Click Run Flow to create the data role. After the publishing process completes successfully, you can view your data role in Tableau Server or Tableau Cloud. Processing the data role can take some time based on the load on your Tableau Server or Tableau Cloud site. If your data role isn't available right away, wait a few minutes, then try selecting it again.
    
    ![A custom data role for brick materials showing the values included in the data role definition.](/tableau/current/en-us/prep/en-us/Img/prep_custom_data_role_server2.png)

### Apply a custom data role

1. In the Profile pane, Results pane or data grid, click the data type for the field where you want to apply the custom data role.
2. Select Custom then select the data role that you want to apply to the field.
    
    > [!IMPORTANT]
    > 
    > In Tableau Prep Builder, make sure you are signed into the site or server where the data role was published or you won't see this option.
    
    ![A dropdown menu showing data types, data roles, and a comprehensive Brick Material dictionary with 11 values.](/tableau/current/en-us/prep/en-us/Img/prep_custom_data_role2.png)
    
    Tableau Prep compares the field's data values to known domain values for the data role you select and marks any values that don't match with a red exclamation point.
    
    ![A Profile card in a Tableau Prep flow showing a red exclamation mark next to values not valid for an assigned data role.](/tableau/current/en-us/prep/en-us/Img/prep_custom_data_role_invalid.png)
3. Click the drop-down arrow for the field and from the Show Values section select an option to show all values or only values that are valid or not valid for the data role.
    
    ![A Profile card in a Tableau Prep flow showing the Not Valid menu option selected to show only values that are not valid for the data role.](/tableau/current/en-us/prep/en-us/Img/prep_custom_data_role_invalid2.png)
4. Use the cleaning options on the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)menu for the field to correct any values that aren't valid. For more information about how to clean your field values see [About cleaning operations](https://help.tableau.com/current/prep/en-us/prep_clean.htm#Edit).

### View and manage custom data roles

You can view and manage your published custom data roles on Tableau Server and Tableau Cloud. You can view all custom data roles published to your site or server. Click More actions ![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) for a selected data role to move it to a different project, change permissions or delete it.

![The Explore page showing a menu to view and manage your published custom data roles on Tableua Server and Tableau Cloud.](/tableau/current/en-us/prep/en-us/Img/prep_conductor_dataroles.png)

## Group similar values by data role

**Note**: In Tableau Prep Builder version 2019.1.4 and 2019.2.1 this option was labeled Data Role Matches.

If you assign a geographic data role to a field you can use the values in the data role to group and match values in your data field based on spelling and pronunciation to standardize them. You can use either Spelling or Spelling + Pronunciation to group and match invalid values to valid ones.

These options uses the standard value defined by the data role. If the standard value isn't in your data set sample, Tableau Prep adds it automatically and marks the value as not in the original data set. For more information about assigning data roles to fields, see [Assign standard data roles to your data](#datarole).

To use data roles to group values, complete the following steps.

1. In the Profile pane, Results pane or data grid, click the data type for the field.
2. Select one of the following data roles for the field:
    
    - Airport
    - City
    - Country/Region
    - County
    - State/Province
    
    Starting in Tableau Prep Builder version 2019.3.2 and on the web, you can also select from your custom data roles.
    
    <table style="width: 100%;">
                            <colgroup><col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>Standard data roles (version 2019.1.4 and later)</th>
                                    <th>Custom data roles (version 2019.3.2 and later)</th>
                                </tr>
                                <tr>
                                    <td>
                                        <p>
                                            <img src="https://help.tableau.com/current/prep/en-us/Img/prep_datarolemenu.png" alt="The Data role menu and geographic submenu.">
                                            
                                        </p>
                                    </td>
                                    <td>
                                        <img src="https://help.tableau.com/current/prep/en-us/Img/prep_custom_data_role2.png" alt="A dropdown menu showing data types, data roles, and a comprehensive Brick Material dictionary with 11 values.">
                                    </td>
                                </tr>
                            </tbody>
                        </table>
    
    Tableau Prep compares the field's data values to known domain values for the data role you select and marks any values that don't match with a red exclamation point.
3. Click More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png), select Group Values (Group and Replace in previous versions), then select one of the following options:
    
    - Spelling: Matches invalid values to the closest valid values that differ by adding, removing, or substituting characters.
    - Pronunciation + Spelling: Matches invalid values to the most similar valid value based on spelling and pronunciation.
    
    ![The Group values by submenu showing options to group and match invalid values for the data role.](/tableau/current/en-us/prep/en-us/Img/prep_datarole_match3.png)
    
    You can also click on the Recommendations![The Tableau Prep Suggestions icon.](/tableau/current/en-us/prep/en-us/Img/prep_suggestions_icon.png)icon on the field to apply the recommendation to group and replace the invalid values with valid ones. This option uses the Pronunciation + Spelling Group Values option.
    
    Tableau Prep compares the values by spelling or spelling and pronunciation and then groups similar values under the standardized value for the data role. If the standardized value isn't in your data set, the value is added and marked with a red dot.
    
    ![The Group Values by Pronunciation + Spelling dialog used to group similar values under the standardized value for the data role.](/tableau/current/en-us/prep/en-us/Img/prep_datarole_match2.png)