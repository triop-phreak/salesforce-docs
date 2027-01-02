---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d217955d2d833d5a4da7c9c4c99c9d2b54116b349d80dff98bf5857b0decdf5d
title: Filter Your Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_filter.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fd88a4f549fbc0d172b7d1b111a2ff8cde413ca6f0736011a0d248b6f6d719f
description: Filter and hide fields and values in a Tableau Prep flow.
products:
  - Tableau Prep
---
[Skip to main content](#main-content)

# Filter Your Data

**Note**: Starting in version 2020.4.1, you can now create and edit flows in Tableau Server and Tableau Cloud. The content in this topic applies to all platforms, unless specifically noted. For more information about authoring flows on the web, see **Tableau Prep on the Web** in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_web_auth.htm) help.

Tableau Prep provides various options that you can use to filter your data. For example, use Keep Only or Exclude to do one-click filtering on a specific value for a field in a profile card, data grid or results card, or select from a variety of filter options for more complex filtering needs. You can also keep or remove entire fields.

Filter data at any step in the flow. If you want to simply change a specific value, you can select Edit Value to edit the value in-line or replace the value with Null. For more information about editing field values, see [Edit field values](https://help.tableau.com/current/prep/en-us/prep_clean.htm#editvalues).

![The right-click menu option on a field value showing the Exclude menu option.](/tableau/current/en-us/prep/en-us/Img/prep_filter_values.png)

## Keep or remove fields

As you work with your data in your flow you might want to remove unwanted fields. In the Profile pane or the data grid in any cleaning or action step, select one or more fields and right-click or Ctrl-click (MacOS) and select Remove to remove the selected fields, or select Keep Only (Tableau Prep Builder version 2019.2.2 and later and on the web) to keep only the selected fields and remove all unselected fields.

![A data table with options to sort by order date, region, and ship date.](/tableau/current/en-us/prep/en-us/Img/prep_keep_only_fields.png)

## Hide fields

_Supported in Tableau Prep Builder version 2021.1.4 and later and Tableau Server or Tableau Cloud starting in version 2021.1._

If you have fields in your flow that don’t need cleaning, but you still want to include them in your flow, you can hide the fields instead of removing them. Data for those fields won't be loaded until you either unhide the fields or run your flow to generate your output.

When you hide fields, a new profile card called Hidden Fields is automatically added to the Profile pane, letting you easily unhide fields from the list as you need them.

You can include hidden fields in most operations, but joins, aggregations, and pivots require the field to be unhidden to use it in one of these step types. If you hide the field after it has been used in one of these operations, the field will show as hidden and the operation won't be affected.

All hidden fields are tagged with an eye ![An eye icon with a diagonal line through it.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_icon.png)icon.

![A data table with a cursor hovering over a hidden field.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_output.png)

### Hide and unhide fields

To hide or unhide fields, you must be in an Input step or in a Clean step. In the Clean step you can hide or unhide fields from the Profile pane, date grid, and List view.

**From the Input step**

1. Connect to your data.
2. In the Input step select the field you want to hide or unhide.
3. Click the eye ![An eye icon with a diagonal line through it.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_icon.png)icon to hide or unhide the field.
    
    Multi-selecting fields in the Input step is supported starting in version 2023.1.
    
    ![A data table and a cursor hovering over an icon to hide a field.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_input.png)

**From the Profile pane**

1. Select the fields you want to hide.
2. Right-click, Ctrl-click (MacOS), from the More options ![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) menu, or from the toolbar menu, select Hide Field or Hide Fields.
    
    ![A selected data table column and "Hide Fields" selected.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields.png)
3. A new profile card is generated showing your hidden fields.
    
    ![A profile card in a Tableau Prep flow showing hidden fields, designated by an icon of an eye with a line through it.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_card.png)
4. To unhide fields, in the Hidden Fields profile card, select one or more fields, and either click the eye ![An eye icon with a diagonal line through it.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_icon.png)icon, right-click, or Ctrl-click (MacOS) and select Unhide Fields from the menu.

**From the List view**

1. In a Clean step, on the toolbar, click the List view ![The List View icon to change the Profile pane from cards to a list of fields.](/tableau/current/en-us/prep/en-us/Img/prep_list_view_icon.png) icon to change to the list view.
2. Select one or more fields to hide or unhide.
3. Click the eye ![An eye icon with a diagonal line through it.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_icon.png)icon to hide or unhide the fields.
    
    ![A data table with a cursor hovering over the unhide fields icon.](/tableau/current/en-us/prep/en-us/Img/prep_hide_fields_list.png)

## Filters available for each data type

<table class="simple-table"><tbody><tr><td><span class="uicontrol">Data type</span></td><td><span class="uicontrol">Available filters</span></td></tr><tr><td>String</td><td>Calculation, Wildcard Match, Null Values, Selected Values</td></tr><tr><td>Number</td><td>Calculation, Range of Values, Null Values, Selected Values</td></tr><tr><td>Date and Date &amp;&nbsp;Time</td><td>Calculation, Range of Dates, Relative Date, Null Values, Selected Values</td></tr></tbody></table>

## Where are my filter options?

To see the different filter options available for your fields, on the profile card, in the data grid or in the results pane, click the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)menu. To see the menu on the data grid, you must click the Hide profile pane![An icon of a rectangle with two smaller rectangles above it.](/tableau/current/en-us/prep/en-us/Img/prep_hide_show_profileicon.png) button first, and then click More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png).

<table>
                    <tbody>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_filter_context2.png" alt="The More options Filter menu for a date field.">
                                
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_filterdatagrid2.png" alt="The More Options Filter menu for a text field.">
                                
                            </td>
                        </tr>
                    </tbody>
                </table>

## Calculation filter

When you select Calculation, the Add Filter dialog box opens. Enter the calculation, verify that it's valid, and click Save. Starting in version 2021.4.1 you can also include parameters in calculation filters.  For more information, see [Apply user parameters to filter calculations](https://help.tableau.com/current/prep/en-us/prep_parameters.htm#filter_parameters).

**Note:** In the Input step this is the only type of filter that is available. All other filter types are available in the profile cards, data grid or results pane.

![The Calculation Editor showing how to add a filter with a calculated field.](/tableau/current/en-us/prep/en-us/Img/prep_filter_calc.png)

## Selected Values filter

In Tableau Prep Builder version 2019.2.3 and later and on the web, you can use the Selected Values filter to pick and choose the values that you want to keep or exclude for a field, even values that aren't in your sample. In the right pane, click the Keep Only or Exclude tab to select your action, then enter search terms to search for values or click Add a value ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) to add values that are in your data set but aren't included in your sample. Click Done to apply your filter.

**Note:** This filter options isn't available for Aggregation or Pivot step types.

![Selected values for a filter.](/tableau/current/en-us/prep/en-us/Img/prep_select_filter2.png)

## Range of Values filter

Filter out values that fall within a specific range. When you select Range of Values, you can specify a range or set minimum or maximum values.

![The Filter dialog for Range of Dates, showing the Range tab.](/tableau/current/en-us/prep/en-us/Img/prep_filter_range.png)

## Range of Dates filter

Filter out values that fall within a specific date range. When you select Range of Dates, you can specify a range of dates or set a minimum or maximum date.

![The Filter dialog for Range of Dates, showing the Minimum tab.](/tableau/current/en-us/prep/en-us/Img/prep_filter_date_range.png)

## Relative Date filter

Use the Relative Dates filter to specify the exact range of years, quarters, months, weeks, or days that you want to see in your data. You can also configure an anchor relative to a specific date, and include null values.

**Note**: “Last” date periods include the complete current unit of time, even if some dates haven't occurred yet. For example, if you select the last month and the current date is January 7th, Tableau will display dates for January 1st through January 31st.

![The Filter dialog for Relative Dates.](/tableau/current/en-us/prep/en-us/Img/prep_filter_date.png)

## Wildcard Match filter

When you select Wildcard Match, you can filter the field values to keep or exclude values that match a pattern. In the filter editor, select the Keep Only or Exclude tab, enter a value to match and then set the Matching Options criteria to return the values you are looking for.

The filtered results display in the left pane of the filter editor so that you can review and experiment with your results. Once you have the results you want, click Done to apply your change.

![A filter allowing users to include or exclude products that match a wildcard text string.](/tableau/current/en-us/prep/en-us/Img/prep_filter_wcmatch.png)

## Null Values filter

When you select Null Values you can filter the values in the selected field to show only null values or exclude all null values.

![The Filter dialog for Null values.](/tableau/current/en-us/prep/en-us/Img/prep_filter_null.png)