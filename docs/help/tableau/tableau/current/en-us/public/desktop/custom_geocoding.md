---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5e669dc22be3d72467d64168cc861da91804c1161583714882cc1d79afb5c41
title: Map Locations Not Recognized
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/custom_geocoding.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/custom_geocoding.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4f5a5fd9a912c3c9063ce6cce58f5fc562d7ff5aa0d80a352a58c8027a3ca64
description: Geocode locations Tableau doesn't recognize by importing custom latitude and longitude data.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Geocode Locations Tableau Does Not Recognize and Plot Them on a Map

If you have locations that Tableau can't map, such as street addresses, you can custom geocode those locations. Custom geocoding means that you assign latitude and longitude coordinates to your locations so Tableau can plot them accurately. It also allows you to create custom geographic roles that you can use as you create map views in Tableau.

For example, if your data contains country, state/province, and street address data, Tableau Desktop geocodes your data to the country and state/province level, but won't recognize the street address data. In this case, you can create a custom geographic role for the street address data so that you can plot it on a map view in Tableau.

Follow these steps to learn how to custom geocode your data.

**Before you start**: Custom geocoding your data can be tricky. We recommend that you check out the [Assign Geographic Roles](https://help.tableau.com/current/public/desktop/en-us/maps_geographicroles.htm) topic to learn more about geographic roles and the types of data Tableau recognizes before you get started.

## Step 1: Create a CSV file with your location data

The first step to custom geocoding your data is creating a CSV file to import into Tableau. The contents of this file differ depending on whether you're [extending an existing geographic hierarchy](#ExtendRole), [adding a new geographic role](#AddRole), or [adding a new hierarchy](#AddHierarchy) to Tableau.

However, the following applies to all custom geocoding files:

- The .csv file must contain Latitude and Longitude columns.
- The latitude and longitude values you add must be real numbers. Make sure to include at least one decimal place when specifying these values.

#### Extend an Existing Role

The built-in geographic roles in Tableau contain hierarchies that can be extended to include locations relevant to your data. For example, the existing hierarchy of Country > State/Province may not contain all of the states or provinces in your data. You can extend this level to include missing states or provinces.

The import file for this type of geocoding should contain every level of the hierarchy above the level you are extending. For example, if you're extending (adding data to) the State/Province geographic role, the existing State/Province hierarchy has a column for Country and State/Province, along with Latitude and Longitude.

![A table providing the latitude and longitude coordinates for England, Scotland, Wales, and Northern Ireland.](/tableau/current/en-us/public/desktop/en-us/Img/extending_1.0.png)

In the import file, the names of the columns define the geographic roles. When extending an existing role, the column names must match the existing geographic roles in the hierarchy that you're extending. This ensures that the new locations are added to the proper roles and hierarchies.

See the following table for information on how to organize hierarchies in your import file.

<table style="margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Built-In Hierarchy</th>
                            <th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Columns to include in the .csv file (in order; left to right)</th>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name)</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)</p>
                                <p>
Latitude</p>
                                <p>
Longitude
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)
</p>
                                <p>State/Province
</p>
                                <p>Latitude
</p>
                                <p>Longitude
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province, City</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)
</p>
                                <p>State/Province
</p>
                                <p>City
</p>
                                <p>Latitude
</p>
                                <p>Longitude
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), State/Province, County</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)
</p>
                                <p>State/Province
</p>
                                <p>County
</p>
                                <p>Latitude
</p>
                                <p>Longitude
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), ZIP Code/Postcode</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)
</p>
                                <p>ZIP Code/Postcode
</p>
                                <p>Latitude
</p>
                                <p>Longitude
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Country (Name), Area Code</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Country (Name)
</p>
                                <p>Area Code
</p>
                                <p>Latitude
</p>
                                <p>Longitude
</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Country (Name), CBSA</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>Country (Name)
</p>
                                <p>CBSA
</p>
                                <p>Latitude
</p>
                                <p>Longitude
</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

In addition to the Country (Name) column, you can optionally include the following columns: Country 2 char (ISO 3166-1), Country 3 char (ISO 3166-1), and Country (FIPS 10). If you include these columns, they should be just to the right of the Country (Name) column in any order.

**Note:** The highest level in the hierarchy is Country and can't be extended to include higher levels such as Continent, etc.

#### Add New Roles

To add new geographic roles to the existing geographic hierarchy in Tableau, format your import file to include the new roles along with their parent roles.

When adding new roles to an existing hierarchy, the import file for those roles needs to contain the columns for each level in the existing hierarchy. For more information on the columns to include in each geographic hierarchy, see the [built-in hierarchy table](#BuiltIn) in the Extend An Existing Role section.

The following table is an example of an import file containing the locations of crater impacts in North America. Importing the following file would add the geographic role Crater Name to the existing Country (Name), State hierarchy. Notice that the column name for country matches the existing Country (Name) geographic role.

![A table listing the names of 10 craters, the U.S. state or Canadian province in which they are located, latitude and longitude coordinates, and country.](/tableau/current/en-us/public/desktop/en-us/Img/add_new_roles.png)

After you've created your import file, save the file as a Comma Delimited (.csv) file (Windows Comma Separated if on a Mac) in a folder on your computer.

## Step 2: Import custom geocoding files into Tableau Desktop

After you've created a .csv file with custom geocoding you can import that file into Tableau.

1. Open Tableau Desktop and navigate to a new or existing worksheet.
2. Select Map \> Geocoding \> Import Custom Geocoding.
3. In the Import Custom Geocoding dialog box, click the button to the right of the text field to browse to the folder your import file is saved in. All files in the folder will be imported into Tableau.

![Import Custom Geocoding dialog with option to import files from computer.](/tableau/current/en-us/public/desktop/en-us/Img/maps_geocoding6.png)

5. Click Import.

The custom geocoding data is imported into the workbook and the new geographic roles become available.

#### Where does Tableau store my custom geocoding data?

When you import custom geocoding, the data is stored in the Local Data folder in your Tableau Repository. To import custom geocoding, your Tableau Repository must be on a local hard drive. The custom geocoding is then available for all workbooks.

Save custom geocoding files in a separate folder on your local computer. If you have several different sets of custom geocoding files, save each of them under their own folder names.

You can remove the custom geocoding stored in your Tableau Repository by clicking Map \> Geocoding \> Remove Custom Geocoding. This won't remove the geocoding from a packaged workbook, but it will remove it from the Local Data folder in your My Tableau Repository.

#### What happens to my custom geocoding data when I save my workbook?

When you save your workbook as a packaged workbook, the custom geocoding data is packaged with the workbook. When you open a packaged workbook you can import the custom geocoding from that workbook into your own Tableau Repository.

**Note:** Importing a new custom geocoding file will replace any custom geographic roles previously imported into Tableau.

## Step 3: Assign geographic roles to your fields

After you import custom geocoding into your workbook, the custom geographic roles become available. The next step is to assign those geographic roles to fields in your data source.

For example, if you decided to add a new geographic role that lists the latitude and longitude coordinates of crater impacts in North America, you can assign that geographic role to a field in your data source that lists the names of craters so when you create a map view with that field, the crater impacts are plotted in the correct locations on the map view.

To assign a custom geographic role to a field, in the Data pane, click the data type icon next to the field and select **Geographic Role**. Next, select a custom geographic role from the list.

![A table with two context menus; the first is labeled "Geographic Role" with the option "None" selected, and the second is labeled "Crater Name" with options including "None," "Airport," and "Area Code (U.S.)."](/tableau/current/en-us/public/desktop/en-us/Img/add_new_roles2.png)

You're now ready to start building a map view with your custom geographic roles. For more information on how to build a map view, see [Mapping Concepts in Tableau](https://help.tableau.com/current/public/desktop/en-us/maps_build.htm).

## See also

[Data Blending vs. Custom Geocoding](https://help.tableau.com/current/public/desktop/en-us/maps_customgeocode_datablend.htm)

[Blend Geographic Data](https://help.tableau.com/current/public/desktop/en-us/maps_customgeocode_ex_datablend.htm)