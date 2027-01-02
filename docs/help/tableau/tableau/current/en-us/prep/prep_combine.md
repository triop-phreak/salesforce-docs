---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72bd8dbb491bca59caffbe050acff9eb97e79d4f66100ecb47e74d77e22b932b
title: Aggregate, Join, or Union Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_combine.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_combine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f23a8a3c27f58df1532cc1ad0a364282cec9fe82317786fb1aa766445ef1d431
description: Aggregate, join, or union data in Tableau Prep to combine for analysis.
---
[Skip to main content](#main-content)

# Aggregate, Join, or Union Data

Aggregate, join, or union your data to group or combine data for analysis.

**Note**: The content in this topic applies to all platforms, unless specifically noted. For more information about authoring flows on the web, see **Tableau Prep on the Web** in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_web_auth.htm) help.

## Aggregate and group values

Sometimes you’ll need to adjust the granularity of some data, either to reduce the amount of data produced from the flow, or to align data with other data you might want to join or union together. For example, you might want to aggregate sales data by customer before joining a sales table with a customer table.

If you need to adjust the granularity of your data, use the Aggregate option to create a step to group and aggregate data. Whether data is aggregated or grouped depends on the data type (string, number, or date).

1. In the Flow pane, click the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon, and select Aggregate. A new aggregation step displays in the Flow pane and the Profile pane updates to show the aggregate and group profile.
2. Drag fields from the left pane to the Grouped Fields pane (the fields that make the row) or to the Aggregated Fields pane (the data that will be aggregated and presented at the level of the grouped fields).
    
    You can also:
    
    - Drag and drop fields between the two panes.
    - Search for fields in the list and select only the fields you want to include in your aggregation.
    - Double-click a field to add it to the left or right pane.
    - Change the function of the field to automatically add it to the appropriate pane.
    - Click Add All or Remove All to bulk apply or remove fields.
    - Apply certain cleaning operations to fields. For more information about which cleaning options are available, see [About cleaning operations](https://help.tableau.com/current/prep/en-us/prep_clean.htm#Edit).
    
    The following example would show the aggregated sum of profit and quantity, and average discount by region and year of sale.
    
    ![An example of an aggregation step in a Tableau Prep flow showing the aggregated sum of profit and quantity, and average discount by region and year of sale.](/tableau/current/en-us/prep/en-us/Img/prep_aggregate.png)
    
    Fields are distributed between the Grouped Fields and Aggregated Fields columns based on their data type. Click the group or aggregation type (for example, AVG or SUM) headings to change the group or aggregation type.
    
    In the data grids below the aggregation and group profile, you can see a sample of the members of the group or aggregation.
    
    Any cleaning operations that are made to the fields are tracked in the Changes pane.

## Join your data

The data that you want to analyze is often made up of a collection of tables that are related by specific fields. Joining is a method for combining the related data on those common fields. The result of combining data using a join is a table that’s typically extended horizontally by adding fields of data.

If you need to visualize spatial data, you might need to create joins on your geospatial fields. Starting in version 2026.1, you can now perform these operations in Tableau Prep in the join step. Spatial joins use the Intersects operator and let you join fields that are a geospatial data type. While most of the same join features apply to both spatial and non spatial data, there are some differences. For more information, see [Create Spatial Calculations and Joins](https://help.tableau.com/current/prep/en-us/prep_spatial_calculations_and_joins.htm).

Joining is an operation you can do anywhere in the flow. Joining early in a flow can help you understand your data sets and expose areas that need attention right away. 

Tableau Prep supports the following join types:

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 90px;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Join Type</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td>Left <img src="https://help.tableau.com/current/prep/en-us/Img/prep_leftjoin.png" alt="Two intersecting circles, one in gray and the other in yellow, illustrating a data join."></td>
                            <td>For each row, includes all values from the left table and corresponding matches from the right table. When a value in the left table doesn't have a corresponding match in the right table, you see a null value in the join results.</td>
                        </tr>
                        <tr>
                            <td>Inner <img src="https://help.tableau.com/current/prep/en-us/Img/prep_innerjoin.png" alt="Tableau Prep inline edit."></td>
                            <td>For each row, includes values that have matches in both tables.</td>
                        </tr>
                        <tr>
                            <td>Right <img src="https://help.tableau.com/current/prep/en-us/Img/prep_rightjoin.png" alt="A right join."></td>
                            <td>For each row, includes all values from the right table and corresponding matches from the left table. When a value in the right table doesn't have a corresponding match in the left table, you see a null value in the join results.</td>
                        </tr>
                        <tr>
                            <td>leftOnly <img src="https://help.tableau.com/current/prep/en-us/Img/prep_leftonlyjoin.png" alt="A Venn diagram with two intersecting circles, illustrating a left only Join."></td>
                            <td>For each row, includes only values from the left table that don't match any values from the right table. Field values from the right table show as null values in the join results.</td>
                        </tr>
                        <tr>
                            <td>rightOnly <img src="https://help.tableau.com/current/prep/en-us/Img/prep_rightonlyjoin.png" alt="A right only join."></td>
                            <td>For each row, includes only values from the right table that don't match any values from the left table. Field values from the left table show as null values in the join results.</td>
                        </tr>
                        <tr>
                            <td>notInner <img src="https://help.tableau.com/current/prep/en-us/Img/prep_noninnerjoin.png" alt="Two overlapping circles, one pink and one yellow."></td>
                            <td>For each row, includes all of the values from the right and the left table that don't match. </td>
                        </tr>
                        <tr>
                            <td>Full <img src="https://help.tableau.com/current/prep/en-us/Img/prep_fulljoin.png" alt="Two circles overlapping."></td>
                            <td>For each row, includes all values from both tables.

When a value from either table doesn't have a match with the other table, you see a null value in the join results.</td>
                        </tr>
                    </tbody>
                </table>

To create a join, do the following:

1. Join two tables using one of the following methods:
    
    - Add at least two tables to the Flow pane, then select and drag the related table to the other table until the Join option displays.
        
        ![A flow step being dragged on top of another flow step to union or join the steps.](/tableau/current/en-us/prep/en-us/Img/prep_addjoinorunion.png)
    - Click the Add ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon and select Join from the menu, then manually add the other input to the join and add the join clauses.
    
    **Note**: If you connect to a table that has table relationships defined and includes related fields, you can select Join and select from a list of related tables. Tableau Prep creates the join based on the fields that make up the relationship between the two tables.  
      
    For more information about connectors with table relationships, see [Join data in the Input step](https://help.tableau.com/current/prep/en-us/prep_add_input_data.htm#table_relations_joins) .
    
    A new join step is added to the flow and the profile pane updates to show the join profile.
2. To review and configure the join, do the following:
    
    1. Review the Summary of Join Results to see the number of fields included and excluded as a result of the join type and join conditions.
    2. Under Join Type, click in the Venn diagram to specify the type of join you want.
    3. Under Applied Join Clauses, click the Add ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon or, on the field chosen for the default join condition, specify or edit the join clause. The fields you selected in the join condition are the common fields between the tables in the join.
        
        ![Tableau Prep Applied Join Clauses.](/tableau/current/en-us/prep/en-us/Img/prep_joinclause.png)
    4. You can also click the recommended join clauses shown under Join Clause Recommendations to add the clause to the list of applied join clauses.
        
        ![The Join pane showing the outcome of linking two tables through shared product and order IDs.](/tableau/current/en-us/prep/en-us/Img/prep_joinsummary.png)

### Inspect the results of the join

The summary in the join profile shows metadata about the join to help you validate that the join includes the data you expect.

- Applied Join Clauses: By default, Tableau Prep defines the first join clause based on common field names in the tables being joined. Add or remove join clauses as needed.
- Join Type: By default, when you create a join, Tableau Prep uses an inner join between the tables. Depending on the data that you connect to, you might be able to use left, inner, right, leftOnly, rightOnly,notInner, or full joins.
- Summary of Join Results: The Summary of Join Results shows you the distribution of values that are included and excluded from the tables in the join.
    
    - Click each Included bar to isolate and see the data in the join profile included in the join.
    - Click each Excluded bar to isolate and see the data in the join profile that are excluded from the join.
    - Click any combination of the Included and Excluded bars to see a cumulative perspective of the data.
- Join Clause Recommendations: Click the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon next to the recommended join clause to add it to the Applied Join Clauses list.
- Join Clauses pane: In the Join Clauses pane, you can see the values in each field in the join clause. The values that don't meet the criteria for the join clause are displayed in red text.
    
    ![The values in each field in the join clause. The values that don't meet the criteria for the join clause are displayed in red text.](/tableau/current/en-us/prep/en-us/Img/prep_join_clause_pane.png)
- Join Results pane: If you see values in the Join Results pane that you want to change, you can edit the values in this pane.

### Common join issues

If you don't see the results you expect after joining your data, you may need to do some additional cleaning on your field values. The following issues will result in Tableau Prep reading the values as not matching and exclude them from the join:

- Different capitalization: My Sales and my sales
- Different spelling: Hawaii and Hawai'i
- Mispelling or data entry errors: My Company Health and My Company Heath
- Name changes: John Smith and John Smith Jr.
- Abbreviations: My Company Limited and My Company Ltd
- Extra separators: Honolulu and Honolulu (Hawaii)
- Extra spaces: This includes extra space between characters, tabbed spaces or extra leading or trailing spaces
- Inconsistent use of periods: Returned, not needed. and Returned, not needed.

The good news is that if your field values have any of these issues, you can fix the field values directly in the Join Clauses or work with excluded values by clicking in the Excluded bars in the Summary of Join Results and use the cleaning operations in the profile card menu.

For more information about the different cleaning options available in the Join step, see [About cleaning operations](https://help.tableau.com/current/prep/en-us/prep_clean.htm#Edit).

### Fix mismatched fields and more

You can fix mismatched fields right in the join clause. Double-click or right-click the value and select Edit Value from the context menu on the field that you want to fix and enter a new value. Your data changes are tracked and added to the Changes pane right in the Join step.

![Tableau Prep displays join classes with Google BigQuery highlighted.](/tableau/current/en-us/prep/en-us/Img/prep_joinreplace2.png)

You can also select multiple values to keep, exclude or filter in the Join Clauses panes, or apply other cleaning operations in the Join Results pane. Depending on which fields you change and where they are in the join process, your change is applied either before or after the join to give you the corrected results.

![A Tableau Prep example showing changes made to several fields in a Join step. The change is performed before the join action to give the corrected results.](/tableau/current/en-us/prep/en-us/Img/prep_orderops.png)

For more information about cleaning fields see [Apply cleaning operations](https://help.tableau.com/current/prep/en-us/prep_clean.htm#clean_steps) .

## Union your data

Union is a method for combining data by appending rows of one table onto another table. For example, you might want to add new transactions in one table to a list of past transactions in another table. Make sure the tables you union have the same number of fields, the same field names, and the fields are the same data type.

> [!TIP]
> 
> To maximize performance a single union can have a maximum of 10 inputs. If you need to union more than 10 files or tables, try unioning files in the Input step. For more information about this type of union, see [Union files and database tables in the Input step](https://help.tableau.com/current/prep/en-us/prep_add_input_data.htm#Union).

Similar to a join, you can use the union operation anywhere in the flow.

To create a union, do the following:

1. After you add at least two tables to the flow pane, select and drag a related table to the other table until you see the Union option. You can also click the ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon and select Union from the menu. A new union step is added in the Flow pane, and the Profile pane updates to show the union profile.
    
    ![A new union step is added in the Flow pane, and the Profile pane updates to show the union profile.](/tableau/current/en-us/prep/en-us/Img/prep_unionprofile.png)
2. Add additional tables to the union by dragging tables toward the unioned tables until you see the Add option.
    
    ![A data transformation workflow using union, add, and join operations on data files.](/tableau/current/en-us/prep/en-us/Img/prep_joinunionplus.png)
3. In the union profile, review the metadata about the union. You can remove tables from the union as well as see details about any mismatched fields.

### Inspect the results of the union

After you create a union, inspect the results of the union to validate that the data in the union is what you expect. To validate your unioned data, check the following areas:

- **Review the union metadata**: The union profile shows some metadata about the union. Here you can see the tables that make up the union, the resulting number of fields and any mismatched fields.
    
    ![The union profile shows some metadata about the union.](/tableau/current/en-us/prep/en-us/Img/prep_unionsummary.png)
- **Review the colors for each field**: Next to each field listed in the Union summary and above each field in the union profile, is a set of colors. The colors correspond to each table in the union.
    
    If all table colors show for that field, then the union performed correctly for that field. A missing table color indicates that you have mismatched fields.
    
    ![Union results for sub-category, product name, returned, product, and order year.](/tableau/current/en-us/prep/en-us/Img/prep_unioncolors.png)
    
    Mismatched fields are fields that might have similar data but are different in some way. You can see the list of fields that don't match in the Union summary and the tables where they came from. If you want to take a closer look at the data in the fields, select the Show only mismatched fields check box to isolate the mismatched fields in the Union profile.
    
    ![On the Union Results page, the checkbox for “Show only mismatched fields” is highlighted.](/tableau/current/en-us/prep/en-us/Img/prep_mimatchedfields.png)
    
    To fix these field, follow one of the suggestions in the [Fix fields that don’t match](#Fix_union) section below.

### Fix fields that don’t match

When tables in a union don’t match, the union produces extra fields. The extra fields are valid data being excluded from their appropriate context.

To resolve a field mismatch issue, you must merge the mismatched fields together.

There are a number of reasons why fields might not match.

- **Corresponding fields have different names**: If corresponding fields between tables have different names, you can use union recommendations, manually merge fields in the Mismatched Fields list, or rename the field in the union profile to merge the mismatched fields together.
    
    To use union recommendations, do the following:
    
    1. in the Mismatched Fields list, click on a mismatched field. If a suggested match exists, the matching field is highlighted in yellow.
        
        Suggested matches are based on fields with similar data types and field names.
    2. Hover on the highlighted field and click the plus button to merge the fields.
        
        ![A list of Mismatched Fields. Product is selected](/tableau/current/en-us/prep/en-us/Img/prep_mismatchsuggestion.png)
    
    To manually merge fields in the Mismatched Fields list, do the following:
    
    1. Select one or more fields in the list.
    2. Right-click or Ctrl-click (MacOS) a selected field and if the merge is valid, the Merge Fields menu option appears.
        
        If you see No options available when you right-click the field, this is because the fields are not eligible to merge. For example trying to merge two fields from the same input.
    3. Click Merge Fields to merge the selected fields.
        
        ![A list of conflicting fields with the option to consolidate them.](/tableau/current/en-us/prep/en-us/Img/prep_union_merge_list.png)
    
    To rename the field in the union profile pane, right-click the field name and click Rename Field.
    
    ![A bar on a chart is selected, and the option to Rename Field is displayed.](/tableau/current/en-us/prep/en-us/Img/prep_profilemenu.png)
- **Corresponding fields have the same name but are a different type:** By default, when the name of corresponding fields match but the data type of the fields don’t, Tableau Prep changes the data type of one of the fields so they are compatible with each other. If Tableau Prep makes this change, it’s noted at the top of the merged field by the Change Data Type icon.
    
    ![Change Data Type Icon](/tableau/current/en-us/prep/en-us/Img/prep_profileicon.png)  
      
    In some cases, Tableau Prep might not pick the correct data type. If that happens and you want to undo the merge, right-click or Ctrl-click (MacOS) the Change Data Type icon and select Separate Inputs with Different Types.
    
    ![Separate inputs with different types.](/tableau/current/en-us/prep/en-us/Img/prep_seperateinputs.png)  
    You can then merge the fields again by first changing the data type of one of the fields and then using the suggestions in [Additional merge field options](#merge_fields).
- **Corresponding tables have different number of fields**: To union tables, each table in the union must contain the same number of fields. If a union results in extra fields, merge the field into an existing field.

### Additional merge field options

In addition to the methods described in the above section for merging fields you can also use one of the following methods to merge fields. You can merge fields in any step, except for the Output step.

For information about how to merge fields in the same file, see [Merge fields](https://help.tableau.com/current/prep/en-us/prep_clean.htm#Merge).

To merge fields, do one of the following:

- Drag and drop one field onto another. A Drop to merge fields indicator displays.
- Select multiple fields and right-click within the selection to open the context menu, and then click Merge Fields.
- Select multiple fields, and then click Merge Fields on the context-sensitive toolbar.