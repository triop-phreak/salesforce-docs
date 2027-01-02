---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7cf8c0fcceb35aa840232bf75934f4a9d8de75b05fa898ef268785a1d1111298
title: Use Custom Formatting Themes
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/formatting_custom_themes.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/formatting_custom_themes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e98ab90fd4f274c467ae8303d3f48cb6e453cd3b728bedcec29879a4cb4634e
description: Use custom formatting themes to apply consistent formatting across workbooks.
---
[Skip to main content](#main-content)

# Use Custom Formatting Themes

Tableau comes installed with many formatting options so that you can customize your visualizations and dashboards to suit your needs. If you use the same formatting for many workbooks, or if you have special fonts and colors that work better for your business, you can use a custom formatting theme to save time. Custom themes quickly apply your formatting choices to the entire Tableau workbook.

You can add a custom theme to your Tableau workbook by importing a JSON file that specifies your formatting choices. Likewise, if you’re viewing a workbook and you want to use the same theme on another workbook, you can export the custom theme file.

Note: This feature is available only in Tableau Desktop 2025.1.

## Import a custom theme

1. Open Tableau Desktop and create a worksheet.
2. From the toolbar, select Format.
3. Select Import Custom Theme…  
      
    ![A format menu with "Import Custom Theme" option chosen.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_import_customtheme.png)
4. Select a JSON file to import and select Open.
    
    A dialog appears with options to Override or Preserve any existing formatting edits that you've made.  
      
    ![A dialog box offering the choice to use a custom theme to either replace or maintain the current formatting.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_override_customtheme.png)
    
    You can choose to have the custom theme override all formatting changes made to your Tableau workbook before importing the custom theme. You can also choose to keep changes made through the formatting pane before importing the custom theme.
    
    Note: If you choose to have the custom theme override existing formatting edits, it will only override style changes that you’ve included in the JSON file. It also won’t override style changes made through the rich text editor.
    
    Override: The custom theme file will override any formatting done to your Tableau workbook.
    
    Preserve: The custom theme file will preserve any formatting done to your Tableau workbook.
5. Select Override or Preserve.

Your custom theme imports and applies formatting to your workbook.

## Export a custom theme

You can export a custom theme in two ways: You can export the custom theme file, or you can export a workbook with a custom theme applied. When you export a theme, the export file includes the formatting choices made on the worksheet you selected. For example, if you have different formatting choices on two different worksheets within a workbook, the custom theme file you export will reflect the formatting choices on the worksheet you selected when you exported the file. Only style elements that are supported and present in the custom theme file will be exported.

### Export a JSON file that contains a custom theme

1. From the toolbar, select Format.
2. Select Export Custom Theme…  
      
    ![A format menu with "Export Custom Theme" option chosen.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_export_customtheme.png)
3. Go to to the folder where you'd like to save the custom theme file and press Save.

You can now find the custom theme file locally. This theme file can be imported to and used with other workbooks.

### Export a workbook with a custom theme applied

1. From the toolbar on a worksheet, select File and then select Save As.
    
    Alternatively, you can select Export Packaged Workbook.
2. Save the workbook as a .twb or a .twbx file.

When you reopen the workbook in Tableau, the custom theme will be applied.

## Create the JSON theme file

A JSON file is where the styles in your custom theme are defined. You can create a file using your favorite text editor, making sure to include the style elements you want for your custom theme. Use the example file as a template for creating your file.

There are many third-party resources that can help you validate your file, such as https://www.jsonschemavalidator.net.

Copy the JSON schema file needed to validate your theme file [here](https://help.tableau.com/samples/en-us/custom_themes/CustomThemesSchema_1.0.0.json).

### Elements to include in the custom theme file

Your custom theme file should contain a version, base theme, style elements, style attributes, and formatting choices.

#### Version

The first line of the custom theme file should contain the version. As of Tableau 25.1, the version number is 1.0.0, and the line should look like this: "version": "1.0.0".

The version number may be updated in future versions of Tableau.

#### Base-theme

The second entry of the custom theme file should contain the base-theme. The base theme corresponds to existing workbook themes available in Tableau, and are based on different versions of Tableau Desktop. Any formatting styles specified in the JSON theme file will be applied on top of the base theme.

  
| Base theme | Corresponds with | Entry in the theme file |
| --- | --- | --- |
| Smooth | Tableau Desktop Versions 10.x and newer | _"base-theme": "smooth"_ |
| Clean | Tableau Desktop Versions 8.0.x – 9.3.x | _"base-theme": "clean"_ |
| Modern | Tableau Desktop Versions 3.5 – 7.0. | _"base-theme": "modern"_ |
| Classic | Tableau Desktop Versions 1.0 – 3.2 | _"base-theme": "classic"_ |

For more information on workbook themes, see [Upgrade or change your workbook theme (Tableau Desktop only)](https://help.tableau.com/current/public/desktop/en-us/formatting_workbook.htm#Upgrade_or_change_your_workbook_theme)

#### Style elements

The style elements specify at what level the formatting choices will be applied. For example, All fonts, filter titles, or just tooltip fonts. See the style elements table for a list of available elements to specify.

#### Style attributes

The style attributes specify the part of the style element that you'd like the formatting choices to be applied to. For example, font-color and font-size for the All style element.

Be sure to check the list of attributes for the style element you’re using. For example, while the highlighter style element supports a background color style attribute, the highlighter-title element doesn’t.

#### Formatting choices

The formatting choices specify what you'd like to apply to the style element and style attribute. For example, a font color, font family, and font size. The formatting choice must be entered as a string or an integer, depending on the style attribute. Colors must be entered as a hex color code, such as #FF0000.

A **string** input type contains text.

An **integer** input type contains whole numbers.

### Example custom theme file

Copy

```
{   "version": "1.0.0",    "base-theme": "smooth",    "styles": {        "all": {            "font-color": "#d16302",            "font-family": "Tableau Bold"        },        "worksheet": {            "font-color": "#d16302",            "font-family": "Tableau Bold",            "font-size": 14        },        "worksheet-title": {            "font-color": "#d16302",            "font-family": "Tableau Bold",            "font-size": 14        },        "view": {            "background-color": "#ffb370"        }    }}
```

### Style elements supported with custom themes

This table contains a list of supported style elements and their corresponding supported style attributes. While not all style elements available in Tableau are currently supported for custom themes, we’ll be adding more style elements in future releases. When you import a custom theme file, its style elements will apply to all worksheets in the workbook.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 137px;">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Style Element</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Description</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Style Attributes</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Input Type</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Formatting Choice</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">all</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Formats all fonts across the entire workbook.
</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">worksheet</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Formats the worksheet default font.

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">worksheet-title</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Formats the worksheet title font.

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">tooltip</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Formats the tooltip font.

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">dashboard-title</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Formats the dashboard title.


</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-weight</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String specified as <code>normal</code> or <code>bold</code>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">story-title</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Formats the story title font.

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">header</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Formats the header font.
</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">legend</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Formats the legend body font and background color.


</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000. This element also supports two additional digits for transparency, such as #FF000080.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">legend-title</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Formats the legend title font on all worksheets.

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">filter</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Formats the filter body font and background color on all worksheets.


</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000. This element also supports two additional digits for transparency, such as #FF000080.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">filter-title</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Formats the filter title font on all worksheets.

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">parameter-ctrl</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Formats the parameter body font and background color on all worksheets.


</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000. This element also supports two additional digits for transparency, such as #FF000080.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">parameter-ctrl-title</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Formats the parameter control title font on all worksheets.

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">highlighter</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Formats the highlighter body font and background color on all worksheets.


</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000. This element also supports two additional digits for transparency, such as #FF000080.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Highlighter-title</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Formats the highlighter control title font on all worksheets.

</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">page-ctrl-title</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">Formats the page card title font on all worksheets.
</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String with a maximum length of 50 characters.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">gridline</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Formats the gridlines on a view.


</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-visibility</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String specified as <i>on </i>or <i>off</i>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-pattern</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String specified as <i>dotted</i>, <i>dashed</i>, or <i>solid</i>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-width</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000. This element also supports two additional digits for transparency, such as #FF000080.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">zeroline</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">Formats the zeroline on a view.


</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-visibility</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String specified as <i>on </i>or <i>off</i>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-pattern</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String specified as <i>dotted</i>, <i>dashed</i>, or <i>solid</i>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-width</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Integer</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Integer with a minimum value of 1 and a maximum value of 99.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000. This element also supports two additional digits for transparency, such as #FF000080.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mark</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Formats the mark color on a view.</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mark-color</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">view</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Formats the background color on a view.</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">String</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">String that follows the format of a hex color code, such as #FF0000.</td>
                        </tr>
                    </tbody>
                </table>

## Troubleshoot importing custom theme files

### Some of my style elements aren't applied

Can't display font type

Fonts can only be displayed if they come installed with Tableau or if the font is present in your environment.

Formatting was applied through the rich text editor

If you've applied formatting updates through the rich text editor rather than through the formatting pane, the formatting will remain if you've chosen to override existing formatting when applying the custom theme. This happens because of the style system formatting.

### Can't import the theme file

The theme file contains an error

The error message will give you the location of the error (for example, font color). Locate the style element in the style element table and make sure your entry in the style element matches the input type guidelines. For example, colors are string data types and must follow the formatting of a hex color code, such as #FF0000.  
  
![An error message that shows the location of an error validating a theme file.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_error_customtheme.png)  

There are many third-party resources that can help you validate your theme file, such as https://www.jsonschemavalidator.net.

Copy the JSON schema file needed to validate your theme file [here](https://help.tableau.com/samples/en-us/custom_themes/CustomThemesSchema_1.0.0.json).

The theme file size is too large

The maximum allowed file size is 15000 bytes (or 15 KB). Reduce the file size and try again.

The theme file path is too long

The file path can't exceed 256 characters in length. Reduce the length of the file path and try again.

The theme file name contains characters that aren't valid

The file name can only contain alphanumeric characters, dots, dashes, spaces, and underscores. Remove any characters in the file name that aren't valid and try again.