---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63a9b7ea12cfdba1e4763398c233229d34b398d3841b421537d2aeeb2c02136a
title: Visual Cues and Icons in Tableau Desktop
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/tips_visualcues.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/tips_visualcues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 939b0f7e24b509946edaabc93ebb4ed6c7024480285367d23f11ef49bc685601
description: Understand the visual cues and icons used in Tableau Desktop.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Visual Cues and Icons in Tableau Desktop

Tableau provides many visual cues to help you evaluate the type of data that’s displayed in the Data pane and the state of a data view.

## Data sources in the Data pane

The following table explains each of the icons used to describe the type of data sources in the Data pane. Each icon in the table can be modified by one of two indicators.

- A blue check mark indicates that the data source is the primary data source in the workbook. ![In use icon.](/tableau/current/en-us/pro/desktop/en-us/Img/symbol_datasource_inuse.png)
- An orange check mark indicates that the data source is the secondary data source in the workbook. ![In use icon.](/tableau/current/en-us/pro/desktop/en-us/Img/symbol_datasource_secondary.png)

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Visual Cue</td>
                            <td>Description</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_relational1.png" alt="The workbook is connected to an extract that still references the underlying data.">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_relational2.png" alt="The workbook is connected to an extract that still references the underlying data.">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_relational3.png" alt="The workbook is connected to an extract that still references the underlying data.">
                            </td>
                            <td>The workbook is directly connected to a relational data source or file.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_2.png" alt="The workbook is connected to an extract that still references the underlying data.">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_1.png" alt="The workbook is connected to an extract that still references the underlying data.">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_3.png" alt="The workbook is connected to an extract that still references the underlying data.">
                            </td>
                            <td>The workbook is connected to an extract that still references the underlying data.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_cube2.png" alt="The workbook is connected to a cube (multidimensional) data source">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_cube1.png" alt="The workbook is connected to a cube (multidimensional) data source">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_cube3.png" alt="The workbook is connected to a cube (multidimensional) data source">
                            </td>
                            <td>The workbook is connected to a cube (multidimensional) data source. In Tableau, cube data sources are supported only in Windows.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/datasource-excel-namedrange_25x25.png" style="width: 25;height: 25;" alt="Icon indicating that the workbook is connected to an Excel table, sub-table, or named range.">
                            </td>
                            <td>The workbook is connected to an Excel table, sub-table, or named range. </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datasource_4.png" alt="The workbook is connected to a data source that has been published to Tableau Server.">
                            </td>
                            <td>The workbook is connected to a data source that has been published to Tableau Server.</td>
                        </tr>
                    </tbody>
                </table>

## Fields in the Data Pane

The following table explains each of the icons displayed in the Data pane.

- Blue icons indicate that the field is discrete. ![Text or string values.](/tableau/current/en-us/pro/desktop/en-us/Img/symbol_text_row.png)
- Green icons indicate that the field is continuous. ![Numeric values.](/tableau/current/en-us/pro/desktop/en-us/Img/symbol_number.png)
- Icons preceded by the equal sign (=) indicate that the field is a user-defined calculation or a copy of another field. ![Text or string values.](/tableau/current/en-us/pro/desktop/en-us/Img/symbol_text_copy.png)

For more information on field types, see [Dimensions and Measures, Blue and Green](https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles.htm).

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Visual Cue</td>
                            <td>Field description</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_text_row.png" style="text-align: center;" alt="Text or string values."> <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_text_copy.png" style="text-align: center;" alt="Text or string values."></td>
                            <td>Text or string values.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_number.png" style="text-align: center;" alt="Numeric values."> <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_number_copy.png" style="text-align: center;" alt="Numeric values."></td>
                            <td>Numeric values.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_date.png" alt="Date values icon.">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_date_copy.png" alt="Date values icon.">
                            </td>
                            <td>Date values.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_datetime.png" alt="Date and time values.">
                            </td>
                            <td>Date and time values.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_bool.png" style="text-align: center;" alt="Boolean icon true.">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_boolean_copy.png" alt="Boolean icon false.">
                            </td>
                            <td>Boolean values&nbsp;(true or false).</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/geoicon.png" style="text-align: center;" alt="Globe icon indicating that Geographic role applied to field.">
                            </td>
                            <td>Geographical data. This icon also indicates the field has
been assigned a geographic role. Use these fields when building map
views. See <a href="https://help.tableau.com/current/pro/desktop/en-us/maps.htm" class="xref">Maps and Geographic Data Analysis in Tableau</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/geoicon3.png" alt="Globe icon with a paper icon indicating a geographic calculation.">
                            </td>
                            <td>Geographical data from a custom geocoding file. See <a href="https://help.tableau.com/current/pro/desktop/en-us/custom_geocoding.htm" class="xref">Geocode Locations Tableau Does Not Recognize and Plot Them on a Map</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/icon_imagerole.png" title="image role" alt="">
                            </td>
                            <td>A URL set to Image Role. See <a href="https://help.tableau.com/current/pro/desktop/en-us/image_role.htm" class="xref">Add Web Images Dynamically to Worksheets</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_calculatedmember_cube.png" alt="A calculation defined on the server."> <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_servercalc.png" style="text-align: center;" alt="A calculation defined in the database."></td>
                            <td>A calculation defined by the data source.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_group_schema.png" style="text-align: center;" alt="A user-defined set">
                            </td>
                            <td>A user-defined set. See <a href="https://help.tableau.com/current/pro/desktop/en-us/sortgroup_sets_create.htm" target="_blank" class="xref">Create Sets</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/server_groups.png" style="text-align: center;" alt="Data source groups icon.">
                            </td>
                            <td>A server named set.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_set_action.png" alt="A set that was automatically created as a result of an action.">
                            </td>
                            <td>A set that was automatically created as a result of an action. See <a href="https://help.tableau.com/current/pro/desktop/en-us/actions.htm" class="xref">Actions</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/user_filter.png" style="text-align: center;" alt="User filter icon.">
                            </td>
                            <td>A user filter for published content. See <a href="https://help.tableau.com/current/pro/desktop/en-us/publish_userfilters.htm" class="xref">Restrict Access at&nbsp;the Data Row Level</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_numeric_bin.png" style="text-align: center;" alt="A numeric bin.">
                            </td>
                            <td>A numeric bin. See <a href="https://help.tableau.com/current/pro/desktop/en-us/calculations_bins.htm" class="xref">Create Bins from a Continuous Measure</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_adhoc_group.png" style="text-align: center;" alt="Attachment icon.">
                            </td>
                            <td>A group. See <a href="https://help.tableau.com/current/pro/desktop/en-us/sortgroup_groups.htm" class="xref">Correct Data Errors or Combine Dimension Members by Grouping Your Data</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/icon_cluster_group.png" style="text-align: center;" alt="Schema cluster group icon.">
                            </td>
                            <td>A cluster group. See <a href="https://help.tableau.com/current/pro/desktop/en-us/clustering.htm" class="xref">Find Clusters in Data</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_relational_hierarchy.png" alt="A relational hierarchy.">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_relational_hierarchy_copy.png" alt="A relational hierarchy.">
                            </td>
                            <td>A relational hierarchy. See <a href="https://help.tableau.com/current/pro/desktop/en-us/qs_hierarchies.htm" target="_blank" class="xref">Create Hierarchies</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_levels_hierarchy.png" style="text-align: center;" alt="A level in a multidimensional hierarch">
                            </td>
                            <td>A level in a multidimensional hierarchy. Levels
greater than five are shown without numbers. </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_folder.png" alt="A folder that contains one or more fields.">
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_folder_copy.png" alt="Folder icon.">
                            </td>
                            <td>A folder that contains one or more fields. Folders are used to organize fields in the Data pane. See <a href="https://help.tableau.com/current/pro/desktop/en-us/datafields_dwfeatures.htm#Organize" class="xref">Organize the Data Pane</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_cube_attribute.png" style="text-align: center;" alt="An attribute of a cube (multidimensional) data source.">
                            </td>
                            <td>An attribute of a cube (multidimensional) data source. In Tableau, cube data sources are supported only in Windows. </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_sca.png" style="text-align: center;" alt="A varying attribute of a cube (multidimensional) data source.">
                            </td>
                            <td>A varying attribute of a cube (multidimensional) data source.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/icon_blendinglink.png" alt="Blending link icon.">
                            </td>
                            <td>The field is an active link for data blending. See <a href="https://help.tableau.com/current/pro/desktop/en-us/multiple_connections.htm#primarysecondary" class="xref">Blend Your Data</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/icon_blendinglinkbroken.png" alt="Blending link broken icon.">
                            </td>
                            <td>The field is a potential link for data blending. See <a href="https://help.tableau.com/current/pro/desktop/en-us/multiple_connections.htm#primarysecondary" class="xref">Blend Your Data</a>.</td>
                        </tr>
                        <tr>
                            <td> <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/mfr_icon_unrelated.png" title="unrelated" alt=""></td>
                            <td>The field is unrelated. See <a href="https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_multiple_base_tables.htm" class="xref">About Multi-fact Relationship Data Models</a>.</td>
                        </tr>
                        <tr>
                            <td> <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/MFR_icon_related.png" title="related icon" alt=""></td>
                            <td>The field is a stitching field. See <a href="https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_multiple_base_tables.htm" class="xref">About Multi-fact Relationship Data Models</a>.</td>
                        </tr>
                        <tr>
                            <td> <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/mfr_icon_hidden.png" title="hidden field icon" alt=""></td>
                            <td>The field is hidden. Click to unhide the field. See <a href="https://help.tableau.com/current/pro/desktop/en-us/datafields_dwfeatures.htm#HideUnhide" class="xref">Hide or Unhide Fields</a>.</td>
                        </tr>
                    </tbody>
                </table>

## Fields on Shelves

Fields placed on shelves use a combination of icons, colors, and text styles as visual cues.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Visual Cue</td>
                            <td>Description</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_dimension.png" style="text-align: center;" alt="A dimension field.">
                            </td>
                            <td>A blue field on a shelf indicates a discrete
field. In most cases, adding a dimension to a shelf results in a blue field.  Blue fields are discrete—they contain a finite number of values. Adding a blue field to a shelf creates headers. For details, see <a href="https://help.tableau.com/current/pro/desktop/en-us/view_parts.htm#Headers" class="xref">Headers</a>. </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_measure.png" style="text-align: center;" alt="Example of a measure labeled &quot;sum of sales&quot;.">
                            </td>
                            <td>A green field on a shelf indicates a continuous
field. In most cases, adding a measure to a shelf results in a green field. Green fields are continuous—they contain an infinite number of values. Adding a green field to a shelf creates an axis. For details, see <a href="https://help.tableau.com/current/pro/desktop/en-us/view_parts.htm#Axes" class="xref">Axes</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/sort_icon.png" style="text-align: center;" alt="Sort icon on a pill.">
                            </td>
                            <td>The Sort icon indicates a field that has either a computed or manual sort order applied. See <a href="https://help.tableau.com/current/pro/desktop/en-us/sortgroup_sorting_computed_howto.htm" target="_blank" class="xref">Sort Data in a Visualization</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_calc.png" style="text-align: center;" alt="A calculated field.">
                            </td>
                            <td>The sigma icon  indicates a slicing
filter in a multidimensional (cube) data source.&nbsp;See <a href="https://help.tableau.com/current/pro/desktop/en-us/filtering_calculation.htm" class="xref">Create Slicing Filters</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_group.png" style="text-align: center;" alt="A field group.">
                            </td>
                            <td>The Venn diagram  icon indicates a set. See <a href="https://help.tableau.com/current/pro/desktop/en-us/sortgroup_sets_create.htm" target="_blank" class="xref">Create Sets</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_unrelated.png" title="unrelated field icon" alt="">
                            </td>
                            <td>The unrelated icon indicates the field is unrelated to at least one other field in the viz. See <a href="https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_multiple_base_tables.htm#indicators" class="xref">Field-level relatedness indicators</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_related.png" title="related field icon" alt="">
                            </td>
                            <td>The related icon indicates the dimension is stitching otherwise unrelated fields. See <a href="https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_multiple_base_tables.htm#indicators" class="xref">Field-level relatedness indicators</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_groupfilter.png" style="text-align: center;" alt="A field group filter.">
                            </td>
                            <td>A field name shown in italics indicates the filter was generated and controlled by an action. </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_context.png" style="text-align: center;" alt="A field pill for Corporate Segment">
                            </td>
                            <td>A gray field on the Filters shelf indicates a context
filter. See <a href="https://help.tableau.com/current/pro/desktop/en-us/filtering_context.htm" class="xref">Use Context Filters</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_tablecalc.png" style="text-align: center;" alt="Example of a field with the delta icon indicating that the field is a table calculation.">
                            </td>
                            <td>The delta icon indicates that the field is
a table calculation. See <a href="https://help.tableau.com/current/pro/desktop/en-us/calculations_tablecalculations.htm" class="xref">Transform Values with Table Calculations</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/tips_drill_down.png" style="text-align: center;" alt="A dropdown button labeled &quot;Country&quot; and an &quot;Add&quot; button labeled &quot;State&quot;.">
                            </td>
                            <td>The plus and minus controls appear when the field is part of a hierarchy you can drill down or roll up. </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_forecast.png" alt="A measure field.">
                            </td>
                            <td>The arrow icon indicates that a forecast is being displayed for the field. This icon is also used on the Forecast Indicator field, which is an automatic field used to distinguish between actual and forecast values. See <a href="https://help.tableau.com/current/pro/desktop/en-us/forecasting.htm" class="xref">Forecasting</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_secondary.png" alt="Example of a secondary measure labeled &quot;sum of sales&quot; with an orange check mark indicating that the data source is the secondary data source in the workbook.">
                            </td>
                            <td>A&nbsp;data source cylinder with an orange check mark indicates the field is from a secondary data source. See <a href="https://help.tableau.com/current/pro/desktop/en-us/multiple_connections.htm" class="xref">Blend Your Data</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_specific_wrksheet.png" alt="Example of a field that is assigned to a specific worksheet.">
                            </td>
                            <td>The filter is assigned to a specific worksheet.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_all_wrksheets_same_data.png" alt="A blue button labeled &quot;Segment.&quot;">
                            </td>
                            <td>The filter is assigned to all worksheets with the same data source. </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/field_incompatible.png" alt="Incompatible field depicted by an exclamation mark in a yellow triangle.">
                            </td>
                            <td>The field is incompatible with one or more other fields in the view.</td>
                        </tr>
                    </tbody>
                </table>

## Fields on the Marks card

Fields placed on the Marks card use specific icons to describe how they appear in the view. For more details, see [Control the Appearance of Marks in the View](https://help.tableau.com/current/pro/desktop/en-us/viewparts_marks_markproperties.htm).

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Visual Cue</td>
                            <td>Description</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_marks_color.png" alt="A mark with color formatting applied.">
                            </td>
                            <td>The field is applied to Color on the Marks card.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_marks_size.png" alt="A mark with size formatting applied.">
                            </td>
                            <td>The field is applied to Size on the Marks card.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_marks_text.png" alt="A mark with text applied.">
                            </td>
                            <td>The field is applied to Label on the Marks card.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_marks_shape.png" alt="A mark with a shape mark type applied.">
                            </td>
                            <td>The field is applied to Shape on the Marks card.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_marks_detail.png" alt="A mark with detail applied.">
                            </td>
                            <td>The field is applied to Detail on the Marks card.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_marks_tooltip.png" alt="A mark with tooltip applied.">
                            </td>
                            <td>The field is applied to Tooltip on the Marks card.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_marks_path.png" alt="A mark with a path mark type applied.">
                            </td>
                            <td>The field is applied to Path on the Marks card. Path is only available when the Line or Polygon mark type is selected from the Marks drop-down menu.</td>
                        </tr>
                    </tbody>
                </table>

## Sheets in the Dashboards and Worksheets pane

The following table explains each of the icons used to describe the type of sheet that can be placed in a story. A blue check mark indicates that a sheet is being used in one or more story points. ![Checkmark icon.](/tableau/current/en-us/pro/desktop/en-us/Img/symbol_check_7x7.png)

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Visual Cue</td>
                            <td>Description</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_wksheet.png" alt="Worksheet icon."> <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_wksheet_check.png" alt="Worksheet is in use."></td>
                            <td>The sheet is a worksheet.</td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_dashboard.png" alt="Dashboard icon."> <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_dashboard_check.png" alt="This sheet is a Dashboard icon."></td>
                            <td>The sheet is a dashboard.</td>
                        </tr>
                    </tbody>
                </table>

## Fields in the Calculation editor

Text in the calculation editor is color coded.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Visual Cue</td>
                            <td>Description</td>
                        </tr>
                        <tr>
                            <td style="color: #f18a3d;">[Field Name]                    </td>
                            <td>Orange text. The field is a dimension or measure, or a set.</td>
                        </tr>
                        <tr>
                            <td style="color: #936EB0;">[Parameters].[Parameter Name]</td>
                            <td>
                                <p>Purple text. The field is a parameter. </p>
                                <p>Tableau adds the prefix [Parameters] to avoid ambiguity when a parameter has the same name as another field</p>
                            </td>
                        </tr>
                        <tr>
                            <td style="color: #f18a3d;">[Data source].[Field Name]</td>
                            <td>Orange text. The field is from a secondary data source. The data source name is added as a prefix. </td>
                        </tr>
                        <tr>
                            <td style="color: #1274CA;">Blue()</td>
                            <td>Blue text. A calculation <a href="https://help.tableau.com/current/pro/desktop/en-us/functions_operators.htm">function</a>.</td>
                        </tr>
                    </tbody>
                </table>