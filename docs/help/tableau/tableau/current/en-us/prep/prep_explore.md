---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2f010c0e8476b7da5add524be92e20cf5c2c2aa47c254f6f511a2bf33b2ccee
title: Examine Your Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_explore.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d613db05b007427eee19552ba6e1c3082d8484e9b450fd7ef930006c078d743
description: Examine your data in Tableau Prep by reviewing data types, distributions, and values.
---
[Skip to main content](#main-content)

# Examine Your Data

**Note**: Starting in version 2020.4.1, you can now create and edit flows in Tableau Server and Tableau Cloud. The content in this topic applies to all platforms, unless specifically noted. For more information about authoring flows on the web, see **Tableau Prep on the Web** in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_web_auth.htm) help.

Use the options in this topic to get a good understanding about the composition of your data to better understand changes you need to make and the effect of the operations you include in the flow.

## Review the data types assigned to your data

Like Tableau Desktop, Tableau Prep interprets the data in your fields when you drag a connection to the Flow pane and automatically assigns a data type to it. Because different databases can handle data in different ways, Tableau Prep's interpretation might not always be correct.

To change a data type, click the data type icon and select the correct data type from the context menu. You can change string or integer data types to Date or Date & Time, and Tableau Prep will trigger Auto DateParse to change these data types. Like Tableau Desktop, if the change is not successful you will see Null values in the fields instead and you can create a calculation to make the change.

For more information about using DateParse, see [Convert a Field to a Date Field](https://help.tableau.com/current/pro/desktop/en-us/data_dateparse.htm) in the Tableau Desktop and Web Authoring Help.

![A Data Type menu displaying available data roles.](/tableau/current/en-us/prep/en-us/Img/prep_profiledatatype.png)

You can change the data type in your Input step after connecting to data from the following data sources:

- Microsoft Excel
- Text files
- PDF files
- Box
- Dropbox
- Google Drive
- OneDrive

For all other data sources, add a cleaning step or other step type to make this change. To see a list of cleaning options available in the different step types, see [About cleaning operations](https://help.tableau.com/current/prep/en-us/prep_clean.htm#Edit).

## See size details about your data

After you connect to your data, add a table to the flow, and then add a step. You can use the Profile pane to see the current state and structure of your data and spot nulls and outliers.

- **Number of fields and rows**: In the upper-left corner of the Profile pane you can find information that summarizes the number of fields and rows in the data at a particular point in the flow. Tableau Prep rounds to the nearest thousand. In the example below, there are 21 fields and 3000 rows in the data set.
    
    ![The top of the Profile pane showing the summary number of fields and rows in the data at a particular point in the flow.](/tableau/current/en-us/prep/en-us/Img/prep_fields.png)
    
    When you hover over the number of fields and rows, you can see the exact number of rows (in this example, 2848).
    
    ![The hover state in the top of the profile pane to see the exact number of rows.](/tableau/current/en-us/prep/en-us/Img/prep_fields_exact.png)
- **Data set size**: Work with a subset of your data by specifying the number of rows to include in the Data Sample tab in the Inputpane.
- **Sampled**: To enable you to interact directly with your data, Tableau Prep works with a subset of your raw data. The number of rows is determined by the data types and number of fields that are being rendered. String fields take more storage space than integers, so if you have 10 fields of strings in your data set, you might get fewer rows than if you had 10 fields of integers.
    
    A Sampled ![A stamp labeled "Sampled", designating that the flow data set is only a sample of the entire data set.](/tableau/current/en-us/prep/en-us/Img/prep_sampledbadge.png) badge displays next to the size details in the Profile pane to indicate that this is a subset of your data set. You can modify the amount of data that you include in your flow. When creating or editing flows on the web, additional data limits apply. For more information, see [Set your data sample size](https://help.tableau.com/current/prep/en-us/prep_configure_dastaset.htm#sample).
- **Number of unique values**: The number next to each field header represents the distinct values that are contained within that field. Tableau Prep rounds to the nearest thousand. In the example below, there are 3,000 distinct values that are represented in the Description field, but if you hover over the number, you can see the exact number of unique values.
    
    ![The hover state on a profile card showing the exact number of values for a field in the flow.](/tableau/current/en-us/prep/en-us/Img/prep_fields2.png)

## See the distribution of values or unique values

By default, Tableau Prep groups numerical, date, and date & time values in a field into buckets. These buckets are also known as bins. The bins ensure that you can see the distribution of values as a whole and quickly identify outliers and null values.  The bin size is calculated based on the minimum and maximum values in the field, and null values are always shown at the top of the distribution.

For example, order and ship dates are summarized or "binned" by year. Each bin represents a year from January of the beginning year to January of the following year and labeled accordingly. Because there are sales dates and ship dates that fall in the latter part of 2018 and 2019, a bin is created for the following year for those values.

![Three bar charts show order date, ship date, and region. A tooltip is displayed showing dates and field details.](/tableau/current/en-us/prep/en-us/Img/prep_profiletooltip.png)

If a discrete (or categorical) data field contains many rows or has a distribution that is large enough that it can’t be displayed in the field without scrolling, you can see a summarized distribution to the right of the field. You can click and scroll through the distribution to target specific values.

![A list of customer names, organized alphabetically with a small horizontal bar chart.](/tableau/current/en-us/prep/en-us/Img/prep_minimap.png)

When your data contains numeric or date fields, you can toggle to display the detailed (discrete) version of the values or a summarized (continuous) version of the values. The summarized view shows you the range of values in a field and the frequency with which certain values appear.

This toggle can help you isolate unique values (like the number of “3” records in a field) or the distribution of values (like the sum of all “3” records in a field)

To toggle your view:

1. In the Profile pane, Results pane or data grid, click the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png)menu for a numeric or date field.
    
    ![In the Profile Pane, More options menu, the option to change the view state from Detail to Summary. ](/tableau/current/en-us/prep/en-us/Img/prep_fieldcontextmenu.png)
2. In the context menu, select Detail to see the detailed version of the values, or Summary to see the distributed version of the values.

## Search Your flow

When working with your flow you can use several search options to quickly find specific steps, fields or calculations that you want to review or take actions on.

### Search across your flow

_Supported in Tableau Prep Builder, Tableau Cloud, and Tableau Server version 2026.3 and later._

In the top menu you can use keywords to search across your entire flow to find steps, calculated field names, descriptions, and formula expressions. Matches display in bolded search terms with details shown in a secondary row.

![in Tableau Prep, keyword search results when searching in a flow.](/tableau/current/en-us/prep/en-us/Img/prep_search_flow.png)

1. Open a flow.
2. In the top menu, click the Search ![Magnifying glass icon representing "search".](/tableau/current/en-us/prep/en-us/Img/prep_searchicon.png) icon, or click Ctrl+K or Command+K (MacOS).
3. In the Search field, type a key word to search the entire flow.
4. Click on the search result and Tableau Prep navigates you to that entry in your flow.

### Search for fields and values in a step

In the Profile pane or Results pane, you can search for fields or values of particular interest to you and use the search results to filter your data.

Starting in version 2021.1.1, when you search for fields, a new indicator will show telling you the number of fields found so you can better understand your search results. If no fields are found, additional messaging will show.

To search for fields, enter a full or partial search term in the search box on the toolbar.

![Search fields in Tableau Prep.](/tableau/current/en-us/prep/en-us/Img/prep_searchfields.png)

To search for a value in a field:

1. Click the Search icon ![Search icon.](/tableau/current/en-us/prep/en-us/Img/prep_searchicon.png) for a field, and enter a value.
    
    ![A Search Options filter with "Contains" selected.](/tableau/current/en-us/prep/en-us/Img/prep_highlighting2.png)
2. To use advanced search options, click the Search options... button.
    
    ![A list of search options and buttons to create a filter from the search.](/tableau/current/en-us/prep/en-us/Img/prep_searchoptions.png)
3. To use the search results to filter the data, select Keep Only or Exclude.
    
    In the Flow pane, a filter icon appears above affected steps.

## Copy field values in the data grid

_Supported in Tableau Prep Builder and Tableau Server version 2022.3 and later, and in Tableau Cloud version 2022.2 (August) and later._

Easily copy a selected set of values from the data grid and paste them into any document such as Microsoft Excel, Text (.csv) files, email, and more. You can even copy and paste them into SQL editor to quickly run a SQL query.

1. In the data grid, select one or more field values to copy.
2. Right-click or cmd-click (MacOS) on the selected field values and select Copy from the menu. You can also use keyboard shortcuts Ctrl + C or cmd+C (MacOS) or select Copy from the ... toolbar menu.
    
    ![The right-click menu in the data grid showing the Copy option.](/tableau/current/en-us/prep/en-us/Img/prep_datagrid_copy.png)
3. Paste the copied fields to your document or location.
    
    **Note**: Edit > Copy doesn't currently copy field values from the data grid.

## Sort values and fields

**Profile pane**

Sort options on a profile card let you sort the bins (the count of values represented by the distribution bars) in ascending or descending order or the individual field values in alphabetical order.

![A sort menu with options to sort descending, ascending, A to Z, or Z to A.](/tableau/current/en-us/prep/en-us/Img/prep_sort.png)

**Data grid**

Sort the row level detail for your fields in ascending or descending order.

![](/tableau/current/en-us/prep/en-us/Img/prep_grid_sort_asc.png) ![](/tableau/current/en-us/prep/en-us/Img/prep_grid_sort_desc.png)

### Reorder fields

_Changing the order of fields using the list view is supported in version 2022.2.1 and later._

You can change the order of fields from the Profile pane, Data grid, or List view by dragging and dropping them into a new position.

To rearrange the order of your fields:

1. From the Profile pane, Results pane, Data grid, or **List** view, select one or more profile cards or fields.
2. Drag the profile card or field until you see the black target line appear.
3. Drop the profile card or field into place.  
    The Profile pane, data grid, and list view are synced so the field will appear in the same order in all places. The new order for the fields is persistent across Tableau products when running and scheduling flows.

**Data Grid reorder**

<table>
                    <colgroup><col style="width: 814px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_reorder1.png" alt="Reorder fields with the data grid reorder.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/prep/en-us/Img/prep_reorder2.png" alt="Fields have been reordered with the data grid reorder.">
                            </td>
                        </tr>
                    </tbody>
                </table>

**List View reorder**

<table>
                        <tbody>
                            <tr>
                                <td>
                                    <img src="https://help.tableau.com/current/prep/en-us/Img/prep_list_view_move.png" alt="The Profile pane in List view showing how to drag and drop a field to change the order.">
                                </td>
                                <td>
                                    <img src="https://help.tableau.com/current/prep/en-us/Img/prep_list_view_move2.png" alt="The Profile pane in List view showing the results of dragging a field to reorder it.">
                                </td>
                            </tr>
                        </tbody>
                    </table>

## Highlight fields and values in a flow

Tableau Prep makes it easy to find fields and values in your flow data. Trace where a field originated and where it is used throughout the flow in the flow pane, or click individual values in a profile card or in the data grid to highlight related or identical values.

### Trace fields in a flow

In Tableau Prep, you can highlight everywhere a field is used in a flow, even where it originated to help you track down missing values or troubleshoot a flow when you aren't seeing the results you expect.

Click on a field in the Profile pane in a cleaning step or in the Results pane in any other step type and the flow pane will highlight the path where that field is used.

**Note:** This option is not available for Input or Output step types.

![A workflow diagram that shows the process of joining order and return data.](/tableau/current/en-us/prep/en-us/Img/prep_lineage.png)

### See related values

You can use highlighting to find related values across fields. When you click a value in the Profile card in the Profile pane or Results pane, all the related values in the other fields are highlighted in blue. The blue color shows the relationship distribution between the value you selected and the values in the other fields.

For example, to highlight related values, in the Profile pane, click a value in a field. The related values in other fields turn blue and the proportion of the bar highlighted in blue represents the degree of association.

![Data table with various cells highlighted.](/tableau/current/en-us/prep/en-us/Img/prep_highlighting.png)

### Highlight identical values

When you select a value in the data grid, all identical values are highlighted too. These highlights help you identify patterns or irregularities in your data.

![A data table that lists customer purchases, with cells with the same value highlighted.](/tableau/current/en-us/prep/en-us/Img/prep_highlighting3.png)

## Other articles in this section