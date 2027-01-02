---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd0547f1495d63f9976f3a0d6d1ec6f9cc833879be06be225f576bd6ab3dc5ec
title: Clean and Shape Data in Tableau Prep
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_clean.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_clean.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f9e6cdfc28ddfbebbafad6ee10e9313c0975c4a6fe657cddfa4498a2d47a9b8
description: Clean and shape data in Tableau Prep using cleaning operations including grouping, splitting, and field management.
---
[Skip to main content](#main-content)

# Clean and Shape Data

Tableau Prep offers various cleaning operations that you can use to clean and shape your data. Cleaning up dirty data makes it easier to combine and analyze your data or makes it easier for others to understand your data when sharing your data sets.

You can also clean your data using a pivot step or a script step to apply R or Python scripts to your flow. Script steps aren’t supported in Tableau Cloud. For more information, see [Pivot Your Data](https://help.tableau.com/current/prep/en-us/prep_pivot.htm) or [Use R and Python scripts in your flow](https://help.tableau.com/current/prep/en-us/prep_scripts.htm).

## About cleaning operations

You clean data by applying cleaning operations such as filtering, adding, renaming, splitting, grouping, or removing fields. You can perform cleaning operations in most step types in your flow. You can also perform cleaning operations in the data grid in a cleaning step.

You can apply limited cleaning operations in the Input step and can't apply cleaning operations in the output step. For more information about applying cleaning operations in the Input step, see [Apply cleaning operations in an input step](https://help.tableau.com/current/prep/en-us/prep_configure_dastaset.htm#clean_input).

**Note**: Starting in version 2026.3 you can do a keyword search using the new Search option on the toolbar to quickly find a specific step, field, calculation, etc in your flow and jump to that location to perform cleaning operations. For more information, see [Search your flow](https://help.tableau.com/current/prep/en-us/prep_explore.htm#search-your-flow).

### Available cleaning operations

The following table shows which cleaning operations are available in each step type:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Input</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Clean</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Aggregate</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Pivot</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Join</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Union</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">New Rows</span></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Output</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filter</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Group Values</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Clean</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Convert Dates</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Split Values</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rename Field</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rename Fields (in bulk)</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duplicate Field</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Keep Only Field</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Remove Field</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Create Calculated Field</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Edit Value</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Change Data Type</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">&nbsp;</td></tr></tbody></table>

As you make changes to your data, annotations are added to the corresponding step in the Flow pane and an entry is added in the Changes pane to track your actions. If you make changes in the Input step, the annotation shows to the left of the step in the Flow pane and shows in the Input profile in the field list.

The order that you apply your changes matters. Changes made in Aggregate, Pivot, Join, and Union step types are performed either before or after those cleaning actions, depending on where the field is when you make the change. Where the change was made is shown in the Changes pane for the step.

The following example shows changes made to several fields in a Join step. The change is performed before the join action to give the corrected results.

![A Tableau Prep example showing changes made to several fields in a Join step. The change is performed before the join action to give the corrected results.](/tableau/current/en-us/prep/en-us/Img/prep_orderops.png)

### Order of operations

The following table shows where the cleaning action is performed in Aggregate, Pivot, Join, and Union step types depending on where the field is in the step.

<table style="width: 100%;" class="simple-table"><colgroup><col> <col> <col> <col> <col> <col> <col> <col> <col> <col></colgroup><tbody><tr><th><b>Action</b>/ Step Type:</th><th>Aggregate</th><th>Aggregate</th><th>Pivot</th><th>Pivot</th><th>Join</th><th>Join</th><th>Union</th><th>Union</th><th>New Rows</th></tr><tr><td><i>Field Location:</i></td><td style="font-style: italic;">Grouped fields</td><td style="font-style: italic;">Aggregated fields</td><td style="font-style: italic;">Not in pivot</td><td style="font-style: italic;">Created from pivot</td><td style="font-style: italic;">Included in one table*</td><td style="font-style: italic;">Included in both tables*</td><td style="font-style: italic;">Mismatched fields</td><td style="font-style: italic;">Combined fields</td><td style="font-style: italic;">Field used to generate rows</td></tr><tr><td><span class="uicontrol">Filter</span></td><td>Before Aggregation</td><td>After Aggregation</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Group Values</span></td><td>NA</td><td>NA</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Clean</span></td><td>NA</td><td>NA</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Convert Dates</span></td><td>Before Aggregation</td><td>After Aggregation</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Split Values</span></td><td>NA</td><td>NA</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Rename Field</span></td><td>NA</td><td>NA</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>Before New Rows</td></tr><tr><td><span class="uicontrol">Duplicate Field</span></td><td>NA</td><td>NA</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Keep Only Field</span></td><td>After Aggregation</td><td>After Aggregation</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Remove Field</span></td><td>Removes from Aggregation</td><td>Removes from Aggregation</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Create Calculated Field</span></td><td>NA</td><td>NA</td><td>Before Pivot</td><td>After Pivot</td><td>After Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Edit Value</span></td><td>NA</td><td>NA</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>After Join</td><td>Before Union</td><td>After Union</td><td>After New Rows</td></tr><tr><td><span class="uicontrol">Change Data Type</span></td><td>Before Aggregation</td><td>After Aggregation</td><td>Before Pivot</td><td>After Pivot</td><td>Before Join</td><td>Before Join</td><td>Before Union</td><td>After Union</td><td>Before New Rows</td></tr></tbody></table>

**Note**: For joins, if the field is a calculated field that was created using a field from one table, the change is applied before the join. If the field is created with fields from both tables, the change is applied after the join.

## Apply cleaning operations

To apply cleaning operations to fields, use the toolbar options or click More options ![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) on the field profile card, data grid, or Results pane to open the menu.

In Aggregate, Pivot, Join, and Union step types, the More options ![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)menu is available on the profile cards in the Results pane and corresponding data grid. If you perform the same cleaning operations or actions over and over throughout your flow, you can copy and paste your steps, actions, or even fields. For more information see [Copy steps, actions and fields](https://help.tableau.com/current/prep/en-us/prep_copy_reuse_steps.htm).

<table>
                    <colgroup><col style="width: 474px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Profile pane toolbar</th>
                            <th>Drop-down menu</th>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/prep/en-us/Img/prep_toolbar.png" alt="The Tableau Prep toolbar.">
                                </p>
                            </td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/prep/en-us/Img/prep_title_case.png" alt="">
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Select your view

You can perform cleaning operations outside of the profile or results pane in the data grid or in the list view. Use the view toolbar ![A search bar with icons of a spreadsheet and a search.](/tableau/current/en-us/prep/en-us/Img/prep_view_toolbar.png) to change your view, then click More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) on a field to open the cleaning menu.

- Show profile pane: ![Show profile pane icon.](/tableau/current/en-us/prep/en-us/Img/prep_show_profile_pane.png) This is the default view. Select this button to go back to the Profile pane or Results pane view.
    
    ![A sequence of bar charts that show details of each order, such as its ID, order date, and the region it was shipped to, etc.](/tableau/current/en-us/prep/en-us/Img/prep_profile_pane_view.png)
- Show data grid: ![Data grid icon.](/tableau/current/en-us/prep/en-us/Img/prep_show_datagrid.png) Collapse the profile or results pane to expand and show only the data grid. This view provides a more detailed view of your data and can be useful when you need to work with specific field values. After you select this option, this view state persists across all steps in your flow but you can change it at any time.
    
    **Note**: Not all cleaning operations are available in the data grid. For example if you want to edit a value in-line, you must use the Profile pane.
    
    ![The data grid only view in a Tableau Prep flow.](/tableau/current/en-us/prep/en-us/Img/prep_datagrid_view.png)
- Show list view ![Field List icon.](/tableau/current/en-us/prep/en-us/Img/prep_show_list.png) (Tableau Prep Builderon the web): Convert the profile pane or results pane into a list. After you select this option, this view state persists across all steps in your flow but you can change it at any time.
    
    In this view you can:
    
    - Select and remove multiple rows using the X option.
    - Select and hide or unhide multiple rows using the ![An eye icon with a diagonal line through it.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_icon.png)option.
    - Rename fields in bulk.
    - Use the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) menu to apply operations to selected fields.
        
        If you assign a data role to the field, or select Filter, Group Values, Clean, or Split Values, you're returned to the Profile or Results view to complete those actions. All other options can be performed in the list view.
        
        ![The menu otions to clean a field when in List View.](/tableau/current/en-us/prep/en-us/Img/prep_list_view2.png)

### Pause data updates to boost performance

As you perform cleaning operations on your data, Tableau Prep applies your changes as you go to show you the results immediately. To save valuable processing time when you know the changes you need to make and don't need immediate feedback as you make each change, you can boost performance by pausing data updates.

When you pause data updates, you can make all your changes at once, then resume updates to see your results. You can resume data updates and enable all available operations at any time.

Need help debugging a slow flow? Try turning on Enable Query Logging from the Help\>Settings and Performance menu. For more information, see [Enable Query Logging](https://help.tableau.com/current/prep/en-us/prep_troubleshoot.htm#enable-query-logging).

**Note**: When you pause data updates, any operations that require you to see your values are disabled. For example if you want to apply a filter to selected values, you need to see the values you want to exclude.

1. In the top menu, click Pause data updates to pause updates.
    
    ![The Pause button on the Tableau Prep Builder screen.](/tableau/current/en-us/prep/en-us/Img/prep_pause_updates.png)
2. Tableau Prep converts the Profile pane into the List view. In List view, use the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) menu to apply operations to selected fields. If the operation requires you to see your values, it is disabled. To enable the operation, you must resume data updates.
    
    For more information about using List view mode, see [Select your view](#select_view).
    
    ![The More options (three dots) menu is open, and a Resume button appears on a flyout menu.](/tableau/current/en-us/prep/en-us/Img/prep_pause_updates2.png)
3. To see the results of your changes or enable a disabled feature, resume data updates. Click the Resume data updates button, click the Resume button in the menu dialog or in the message banner at the top of the Flow pane.
    
    **Note**: Tableau Prep Builder gives you an option to resume updates directly from the menu. If editing flows on the web, you'll need to resume updates from the top menu.
    
    ![The flow screen is paused. The Resume button is highlighted at the top of the page.](/tableau/current/en-us/prep/en-us/Img/prep_pause_resume_updates.png)

### Apply cleaning operations

To apply cleaning operations to a field, do the following:

1. In the Profile pane, data grid, Results pane, or list view, select the field you want to make changes to.
2. From either the toolbar or More options ![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) menu for the field , select from the following options:
    - Filter or Filter Values: Select from one of the filter options, right-click or Ctrl-click (MacOS) a field value to keep or exclude values. You can also use the Selected Values filter to pick and choose the values to filter, included values not in your flow sample. For more information about filter options, see [Filter Your Data](https://help.tableau.com/current/prep/en-us/prep_filter.htm).
    - Group Values (Group and Replace in prior versions): Manually select values or use automatic grouping. You can also multi-select values in the Profile card and right-click or Ctrl-click (MacOS) to group or ungroup values or edit the group value. For more information about using Group Values, see [Automatically map values to a standard value using fuzzy match](#fuzzy_match) .
    - Clean: Select from a list of quick cleaning operations to apply to all values in the field.
    - Convert Dates: For fields assigned to a Date or Date & Time data type, select from a list of DATEPART quick cleaning operations to convert your date field values to an integer value representing year, quarter, month, week, day, or a date and time value. You can also select from two DATENAME quick cleaning operations, day of the week or month name, to convert your date field values.
        - Custom Fiscal Year : If your fiscal year doesn't start in January, you can set a custom fiscal month to convert the date using that month instead of the default month of January.
        - This setting is on a per field basis, so if you want to apply a custom fiscal year to other fields, repeat this same step.
        - To open the dialog, from the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) menu, select Convert Dates \> Custom Fiscal Year.
            
            ![A menu for setting a custom fiscal year on a field, including options for date conversion, date selection, and start date.](/tableau/current/en-us/prep/en-us/Img/prep_custom_fiscal_year.png)
    - Split Values: Split values automatically based on a common separator or use custom split to specify how you want to split field values. Automatic split and custom split work the same as they do in Tableau Desktop. For more information, see [Split a Field into Multiple Fields](https://help.tableau.com/current/pro/desktop/en-us/split.htm) in the Tableau Desktop and Web Authoring Help.
    - Rename Field: Edit the field name.
    - Duplicate Field: Create a copy of your field and values.
    - Keep Only Field: Keep only the selected field and exclude all other fields in the step.
    - Create Calculated Field: Write a custom calculation in the Calculation editor or use the Visual Calculation editor to create level of detail, rank or row number calculations. For more information, see [Create Level of Detail, Rank, and Tile Calculations](https://help.tableau.com/current/prep/en-us/prep_calculations.htm) .
    - Publish as Data Role: Create custom data roles that you can then apply to your fields to validate the field values when cleaning data. For more information about this option, see [Create custom data roles](https://help.tableau.com/current/prep/en-us/prep_validate_data.htm#custom_data_roles) .
    - Hide Field: If you have fields you want to keep in your flow but don't need to clean, you can hide them out of the way instead of removing them.  For more information, see [Hide fields](https://help.tableau.com/current/prep/en-us/prep_filter.htm#hide_fields).
    - Remove: Remove the field from the flow.
3. To edit a value, right-click or Ctrl-click (MacOS) one or more values and select Edit Value then enter a new value. You can also select Replace with Null to replace the values with a Null value or double-click in a single field to edit it directly. For more information about editing field values see [Edit field values](#editvalues).
4. Review the results of these operations in the Profile pane, Summary panes or data grid.

### Rename fields in bulk

_Supported in Tableau Prep Builder version 2021.2.1 and later. Supported in Tableau Prep on the web in Tableau Server and Tableau Cloud version 2021.2 and later._

Use the Rename Fields option to rename multiple fields in bulk. Search for parts of a field name to replace or remove it, or add prefixes or suffixes to all or selected fields in your data set.

You can also automatically apply the same change to any fields added in the future that match your criteria by selecting the Automatically rename new fields check box when making your changes.

**Note**: This option is only available in a Clean step type.

1. In a Clean step, from the toolbar, select Rename Fields.
    
    ![Rename Fields button on the toolbar.](/tableau/current/en-us/prep/en-us/Img/prep_rename_fields_toolbar.png)
    
    Your view is automatically converted to the List view showing all the fields in your flow. You can use the Search option in the toolbar to narrow your results.
    
    ![Option to replace text for each field while renaming fields.](/tableau/current/en-us/prep/en-us/Img/prep_rename_fields.png)
    
    All fields are selected by default. Clear the top check box to clear the selection for all fields to manually select only the fields you want to change.
2. In the Rename Fields pane, select from the following options:
    - Replace text: In the Find text field, find matching text using the Search options, then enter the replacement text in the Replace with field. To find blank spaces, press the space bar in the Find text field.
        
        **Note**: Renaming fields can't result in blank or duplicate field names.
        
        ![Search options to search for text that contains, starts with, and ends with.](/tableau/current/en-us/prep/en-us/Img/prep_rename_fields_search_options.png)
    - Add prefix: Add text to the beginning of all selected field names.
    - Add suffix: Add text to the end of all selected field names.
        
        As you make your entries, your results display in the List view pane.
        
        ![Option to rename fields by adding a suffix to each field.](/tableau/current/en-us/prep/en-us/Img/prep_rename_fields_suffix.png)
3. (optional) Select Automatically rename new fields to automatically apply these same changes to new fields that match your replacement criteria when your data is refreshed.
4. Click Rename to apply your changes and close the pane. The Rename button shows the number of fields that are impacted by your changes.
    
    ![Rename fields button.](/tableau/current/en-us/prep/en-us/Img/prep_rename_fields_button.png)

## View your changes

The different types of cleaning operations are represented by icons over the steps in your flow. If more than four types of operations are applied to a step, an ellipsis displays over the step. Hover over these icons to view annotations showing applied operations and the order in which they are performed.

Starting in Tableau Prep Builder version 2019.1.3 and later and on the web, you can click on an annotation on the change icon on a step in the Flow pane or on a profile card in the Profile or Results pane and the change and field it impacts will be highlighted in the Changes pane and the Profile or Results pane.

<table style="width: 100%;">
                    <colgroup><col style="width: 509px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_focus_annotations.png" alt="A data flow diagram that shows the process of cleaning dates in the data source with calculations. ">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_focus_annotations1.png" alt="A data table that illustrates the correlation between days to ship and the year of sale for returned items.">
                            </td>
                        </tr>
                    </tbody>
                </table>

You can also select a step and then expand the Changes pane to view the details for each change, edit or remove your changes, drag changes up or down to change the order in which they're applied and add a description to provide context to other users. For more information about adding descriptions to your changes, see [Add descriptions to flow steps and cleaning actions](https://help.tableau.com/current/prep/en-us/prep_build_flow.htm#descriptions).

<table>
                    <colgroup><col style="width: 365px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Cleaning annotation</th>
                            <th>Changes pane</th>
                        </tr>
                        <tr>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/prep/en-us/Img/prep_cleantooltip.png" alt="A clean step in a Tableau Prep Flow showing the annotations toolitp with the list of cleaning actions applied to that step.">
                                </p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_changespane2.png" alt="The Changes pane showing a list of all the changes made in a Tableau Prep flow step.">
                            </td>
                        </tr>
                    </tbody>
                </table>

When viewing changes in an Aggregation, Pivot, Join, or Union step, the order that the change is applied shows either before or after the reshaping action. The order of these changes is applied by the system and cannot be changed. You can edit and remove the change.

![List of changes applied by Tableau Prep.](/tableau/current/en-us/prep/en-us/Img/prep_orderops2.png)

## Merge fields

If you have fields that contain the same values but are named differently, you can easily merge them into a single field to combine them by dragging one field on top of the other. When you merge the fields, the target field becomes the primary field and the field name of the target field persists. The field that you merge to the target field is removed.

**Example:**

<table>
                    <tbody>
                        <tr>
                            <td>Input union results in 3 fields with the same values</td>
                            <td>Merge 3 fields into 1</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_merge_before2.png" alt="Three horizontal bar charts with “Unsure/no data.”">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_merge_after.png" alt="A horizontal bar chart of &quot;Unsure or No Data&quot;.">
                            </td>
                        </tr>
                    </tbody>
                </table>

When you merge fields, Tableau Prep keeps all of the fields from the target field and replaces any nulls in that field with values from the source fields that you merge with the target field. The source fields are removed.

**Example**

<table style="width: 100%;" class="simple-table"><colgroup><col> <col> <col> <col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Name</td><td style="font-weight: bold;">Contact_Phone</td><td style="font-weight: bold;">Business_Phone</td><td style="font-weight: bold;">Cell_Phone</td><td style="font-weight: bold;">Home_Phone</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td><td>123-4567</td><td>null</td><td>null</td></tr><tr><td style="font-weight: bold;">Sally</td><td>null</td><td>null</td><td>456-7890</td><td>789-0123</td></tr><tr><td style="font-weight: bold;">Fred</td><td>null</td><td>null</td><td>null</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>null</td><td>234-5678</td><td>345-6789</td><td>null</td></tr></tbody></table>

If you merge the **Business \_Phone**, **Cell\_Phone** and **Home\_Phone** fields with the **Contact\_phone** field, the other fields are removed and results in the following:

<table style="width: 100%;" class="simple-table"><colgroup><col> <col></colgroup><tbody><tr><td style="font-weight: bold;">Name</td><td style="font-weight: bold;">Contact_Phone</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td></tr><tr><td style="font-weight: bold;">Sally</td><td>456-7890</td></tr><tr><td style="font-weight: bold;">Fred</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>234-5678</td></tr></tbody></table>

To merge fields, do one of the following:

- Drag and drop one field onto another. A Drop to merge fields indicator displays.
- Select multiple fields and right-click within the selection to open the context menu, and then click Merge Fields.
- Select multiple fields, and then click Merge Fields on the toolbar.

For information about how to fix mismatched fields as a result of a union, see [Fix fields that don’t match](https://help.tableau.com/current/prep/en-us/prep_combine.htm#Fix_union).

## Apply cleaning operations using recommendations

Sometimes it can be hard to identify which cleaning operation you need to use to fix problems in your data. Tableau Prep can analyze your data and recommend cleaning operations that you can apply automatically to quickly fix problems in your data fields or help to identify problems so you can fix them. This feature is available in all step types except Input, Output and Join step types.

**Note**: In Tableau Prep Builder, if you don't want to use this feature, you can turn it off. From the top menu, go to Help > Settings and Performance. Then click on Enable Recommendations to clear the check mark next to the setting.

Recommendation types include:

- Data roles
- Filter
- Group values
- Pivot columns to rows
- Replace values with Null values
- Remove fields
- Split (This option works specifically with data in fixed-width type text files. To use the split recommendation with this file type, after you connect to the data source, in the Input step, in the Text Settings tab, select a Field Separator character that is not used in the data so the data loads as a single field.)
- Trim spaces

### Apply recommendations

1. Do one of the following:
    
    - Click the light bulb ![The Tableau Prep Suggestions icon.](/tableau/current/en-us/prep/en-us/Img/prep_suggestions_icon.png)icon in the top right corner of the profile card.
    - From the toolbar, click the Recommendations drop-down arrow to view all recommendations for your data set and select a recommendation from the list.
    
    This option only appears when recommended changes are identified by Tableau Prep.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/en-us/Img/prep_suggestions1.png" alt="Recommendations in Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/en-us/Img/prep_recommendations_toolbar.png" alt="A list of recommendations to alter the data role for Region, Country, City, State, and Postal Code."></td></tr></tbody></table>
2. To apply the recommendation, hover on the Recommendations card and then click Apply.
    
    ![Tableau Prep recommendations dialog with options to apply recommendations.](/tableau/current/en-us/prep/en-us/Img/prep_suggestions3.png)
    
    - The change is automatically applied and an entry is added to the Changes pane. To remove the change, click Undo in the top menu or hover over the change in the Changes pane and click the X to remove it.
    - If you apply a recommendation to pivot fields, a Pivot step is automatically created where you can then perform any additional pivot actions like renaming the pivoted fields or pivoting on additional fields.
3. If Tableau Prep identifies further recommendations as a result of the change, the light bulb icon remains on the Profile card until no further recommendations are found.
    
    ![Tableau Prep recommendations to Group and Filter values.](/tableau/current/en-us/prep/en-us/Img/prep_suggestions4.png)

Repeat the steps above to apply any additional changes or ignore the suggested change and use the other cleaning tools to address the data problems.</p>

## Edit field values

Multiple variations of the same value can prevent you from accurately summarizing your data. You can quickly and easily correct these variations using the following options.

**Note**: Any edits that you make to the values must be compatible with the field data type.

### Edit a single value

1. In the Profile card, click the value you want to edit, and enter the new value. A group icon ![A paperclip icon.](/tableau/current/en-us/prep/en-us/Img/prep_groupicon.png) shows next to the value.
    
    Alternatively, right-click a value and click Edit Value. The change is recorded in the Changes pane on the left side of the screen.
    
    ![Tableau Prep inline edit.](/tableau/current/en-us/prep/en-us/Img/prep_inlineedit.png)
2. View the results in the Profile pane, and data grid.

### Edit multiple values

You have several options to edit multiple values at once. For example, use quick cleaning operations to remove punctuation for all values in a field, manually group values using multi-select, automatically group values together using fuzzy-match algorithms that find similar values or select multiple values and replace them with Null.

**Note**: When you map multiple values to a single value, the original field shows a group icon ![A paperclip icon.](/tableau/current/en-us/prep/en-us/Img/prep_groupicon.png) next to the value, showing you which values are grouped together.

#### Edit multiple values using quick cleaning operations

This option applies only to text fields.

1. In the Profile pane, Results pane or data grid, select the field you want to edit.
2. Click More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png), select Clean, and then select one of the following options:
    
    - Make Uppercase: Change all values to uppercase text.
    - Make Lowercase: Change all values to lowercase text.
    - Make Titlecase: Change all values to title case text.
    - Remove Letters: Remove all letters and leave only other characters.
    - Remove Numbers: Remove all numbers and leave letters and other characters.
    - Remove Punctuation: Remove all punctuation.
    - Trim Spaces: Remove leading and trailing spaces.
    - Remove Extra Spaces: Remove leading and trailing whitespace and replace extra whitespace in-between characters with a single space.
    - Remove All Spaces: Remove all whitespace, including leading and trailing whitespace and any whitespace in between characters.
    
    ![](/tableau/current/en-us/prep/en-us/Img/prep_title_case.png)
    
    You can stack operations to apply multiple cleaning operations to the fields. For example first select Clean > Remove Numbers and then select Clean > Remove Punctuation to remove all numbers and punctuation from the field values.
3. To undo your changes, click the Undo arrow at the top of the Flow pane, or remove the change from the change list.

#### Group and edit multiple values inline

Use this option to manually select multiple values and group them under a standard value in the profile card. To use other methods to group values, see [Manually map multiple values to a standard value](#group_replace_manual) and [Automatically map values to a standard value using fuzzy match](#fuzzy_match) .

1. In the Profile card, select the field you want to edit.
2. Press Ctrl or Shift+click or Command or Shift+click (MacOS), and select the values that you want to group.
3. Right-click, and select Group from the context menu. The value in the selection that you right-click becomes the default name for the new group but you can edit this in-line.
    
    ![A column of variations of the name "C Arnold" selected with the action "Group"](/tableau/current/en-us/prep/en-us/Img/prep_groupmulti_select.png)
4. To edit the group name, select the grouped field and edit the value or right-click or Ctrl+click (Mac) on the grouped field and select Edit Value from the context menu.
5. To ungroup the grouped field values, right-click on the grouped field and select Ungroup from the context menu.

#### Replace one or more values with Null

If you have data rows that you want to include in your analysis but you want to exclude certain field values you can change them to a Null value.

1. In the Profile card, press Ctrl or Shift+click or Command or Shift+click (on Mac), and select the values that you want to change
2. Right-click or Ctrl+click (Mac), and select Repace with Null from the menu. The values are changed to Null and the group icon ![A paperclip icon.](/tableau/current/en-us/prep/en-us/Img/prep_groupicon.png) shows next to the value.
    
    ![Select Replace with Null to replace the values with a Null value.](/tableau/current/en-us/prep/en-us/Img/prep_replacenull2.png)

## Manually map multiple values to a standard value

Use Group Values (Group and Replace in previous versions) to map the value of a field from one value to another or manually select multiple values to group them. You can even add new values to set up mapping relationships to organize your data.

For example, let’s say you have three values in a field: My Company, My Company Incorporated, and My Company Inc. All these values represent the same company, My Company. You can use Group Values to map the values My Company Incorporated and My Company Inc to My Company, so that all three values appear as My Company in the field.

### Map multiple values to a single selected field

1. In the Profile pane or Results pane, select the field you want to edit.
2. Select More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) and select Group Values (Group and Replace in previous versions) > Manual Selection from the menu.
3. In the left pane of the Group Values editor, select the field value that you want to use as the grouping value. This value now shows at the top of the right pane.
4. In the lower section of the right pane in the Group Values editor, select the values you want to add to the group.
    
    ![Group Values by Spelling menu with three items selected under "Product Name". ](/tableau/current/en-us/prep/en-us/Img/prep_groupreplace4.png)
    
    To remove values from the group, in the upper section of the right pane in the Group Values editor, clear the check box next to the values.

### Create a group by selecting multiple values

1. In the Profile pane or Results pane, select the field you want to edit.
2. Select More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)and select Group Values (Group and Replace in previous versions) > Manual Selection from the menu.
3. In the left pane of the Group Values editor, select multiple values that you want to group.
4. In the right pane of the Group Values editor, click Group Values.
    
    ![Group Values by Manual Selection menu with multiple selected values. ](/tableau/current/en-us/prep/en-us/Img/prep_groupreplace8.png)
    
    A new group is created using the last selected value as the group name. To edit the group name, select the grouped field and edit the value or right-click or Ctrl+click (MacOS) on the grouped field and select Edit Value from the menu.
    
    ![A Group and Replace menu and choices to edit value of selected envelopes.](/tableau/current/en-us/prep/en-us/Img/prep_groupreplace9.png)
    
    ### Add and identify values that aren't in the data set
    
    If you want to map values in your data set to a new value that doesn't exist, you can add it using Group Values (Group and Replace in previous versions). To easily identify any values that are not in the data set, these values are marked with a red dot next to the value name in the Group Values editor.
    
    For example in the image below, Wyoming and Nevada aren’t in the data set.
    
    ![Group Values editor in Tableau Prep with the option to select values from a list to add to the group.](/tableau/current/en-us/prep/en-us/Img/prep_outofsample1.png)
    
    Some reasons why a value might not be in the data set include the following:
    
    - You just added the new value manually.
    - The value is no longer in the data.
    - The value is in the data, but isn’t in the sampled data set.
    
    To add a new value:
    
    1. In the Profile pane or Results pane, select the field you want to edit.
    2. Click More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) and select Group Values (Group and Replace in previous versions) > Manual Selection from the context menu.
    3. In the left pane of the Group Values editor, click the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) to add a new value.
    4. Type a new value in the field and press Enter to add it.
        
        ![Group Values editor in Tableau Prep showing a new value typed into the value field.](/tableau/current/en-us/prep/en-us/Img/prep_OOSAdd.png)
    5. In the right pane, select the values that you want to map to the new value.
        
        ![Group Values editor in Tableau Prep showing values that aren't in the data set marked with a red dot next to the value names.](/tableau/current/en-us/prep/en-us/Img/prep_OOSMap.png)
    6. (Optional) To add additional new values to your mapped value, click the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) button in the right pane in the Group Values editor.

## Automatically map values to a standard value using fuzzy match

To search for and automatically group similar values, use one of the fuzzy match algorithms. Field values are grouped under the value that appears most frequently. Review the grouped values and add or remove values in the group as needed.

If you use data roles to validate your field values, you can use the Group Values (Group and Replace in previous versions) option to match invalid values with valid ones. For more information, see [Group similar values by data role](https://help.tableau.com/current/prep/en-us/prep_validate_data.htm#Group_datarole)

Choose one of the following options to group values:

- Pronunciation: Find and group values that sound alike. This option uses the Metaphone 3 algorithm that indexes words by their pronunciation and is most suitable for English words. This type of algorithm is used by many popular spell checkers. This option isn't available for data roles.
- Common Characters: Find and group values that have letters or numbers in common. This option uses the ngram fingerprint algorithm that indexes words by their unique characters after removing punctuation, duplicates, and whitespace. This algorithm works for any supported language. This option isn't available for data roles.
    
    For example, this algorithm would match names that are represented as "John Smith" and "Smith, John" because they both generate the key "hijmnost". Since this algorithm doesn't consider pronunciation, the value "Tom Jhinois" would have the same key "hijmnost" and would also be included in the group.
- Spelling: Find and group text values that are spelled alike. This option uses the Levenshtein distance algorithm to compute an edit distance between two text values using a fixed default threshold. It then groups them together when the edit distance is less than the threshold value. This algorithm works for any supported language. It is available to use after a data role is applied. In that case, it matches the invalid values to the closest valid value using the edit distance. If the standard value isn't in your data set sample, Tableau Prep adds it automatically and marks the value as not in the original data set.
- Pronunciation +Spelling: If you assign a data role to your fields, you can use that data role to match and group values with the standard value defined by your data role. This option then matches invalid values to the most similar valid value based on spelling and pronunciation. If the standard value isn't in your data set sample, Tableau Prep adds it automatically and marks the value as not in the original data set. This option is most suitable for English words.
    
    For more information see [Clean and Shape Data](#Group_datarole). Want to read more about these fuzzy match algorithms? See [Automated Grouping in Tableau Prep Builder](https://www.tableau.com/blog/automated-grouping-tableau-prep-builder) on Tableau.com.

### Group similar values using fuzzy match

1. In the Profile pane or Results pane, select the field you want to edit.
2. Click More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)and select Group Values then select one of these options:
    
    - Pronunciation
    - Common Characters
    - Spelling
    
    ![A drop-down menu displays Group Value by choices.](/tableau/current/en-us/prep/en-us/Img/prep_groupreplace7.png)
    
    Tableau Prep Builder finds and groups values that match and replaces them with the value that occurs most frequently in the group.
3. Review the groupings and manually add or remove values or edit them as needed. Then click Done.

![Group Values by Spelling menu with three items selected under "Product Name". ](/tableau/current/en-us/prep/en-us/Img/prep_groupreplace6.png)

### Adjust your results when grouping field values

If you group similar values by Spelling or Pronunciation, you can change your results by using the slider on the field to adjust how strict the grouping parameters are.

Depending on how you set the slider, you can have more control over the number of values included in a group and the number of groups that get created. By default, Tableau Prep detects the optimal grouping setting and shows the slider in that position.

When you change the threshold, Tableau Prep analyzes a sample of the values to determine the new grouping. The groups generated from the setting are saved and recorded in the Changes pane, but the threshold setting isn't saved. The next time the Group Values editor is opened, either from editing your existing change or making a new change, the threshold slider is shown in the default position, enabling you to make any adjustments based on your current data set.

1. In the Profile pane or Results pane, select the field you want to edit.
2. Click More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)and select Group Values (Group and Replace in previous versions) then select one of these options:
    
    - Pronunciation
    - Spelling
    
    ![A fuzzy matching tool groups names by pronunciation.](/tableau/current/en-us/prep/en-us/Img/prep_fuzzy_slider1.png)
    
    Tableau Prep finds and groups values that match and replaces them with the value that occurs most frequently in the group.
3. In the left pane of the Group Values editor, drag the slider to one of the 5 threshold levels to change your results.
    
    ![Group by Pronunciation dialog with a list of city names grouped.](/tableau/current/en-us/prep/en-us/Img/prep_fuzzy_slider2.png)
    
    To set a stricter threshold, move the slider to the left. This results in fewer matches and creates less groups. To set a looser threshold, move the slider to the right. This results in more matches and creates more groups.
4. Click Done to save your changes.

## Other articles in this section