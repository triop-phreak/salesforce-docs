---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd58ccf1a6378985317f98e4b84966c0ef0be65dd3ba846d3e4fae9a19c3318d
title: Cube Data Sources
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/cubes.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/cubes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f531f4cca442425616bd1e728dce5fa487a26fe7a5704fb9b0186712008534d9
description: Understand cube (OLAP) data sources and which Tableau features differ when using them.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Cube Data Sources

Cube data sources (also known as multidimensional or OLAP data sources) have certain characteristics that differentiate them from relational data sources when you work with them in Tableau. This topic describes these differences, and also identifies some Tableau features that are not available when you connect to a cube data source. In many cases there are alternative approaches that you can use to compensate for the unavailability of these features with cube data sources, but you may also have the option to connect directly to a relational database that was used as the source for a cube data source. Talk to your database administrator to find out if this is an option.

**Note**: Cube data sources are supported only for Tableau Desktop on Windows—not for the Mac.

## What are cube data sources?

A cube data source is a data source in which hierarchies and aggregations have been created by the cube's designer in advance.

Cubes are very powerful and can return information very quickly, often much more quickly than a relational data source. However, the reason for a cube's speed is that all its aggregations and hierarchies are pre-built. These definitions remain static until the cube is rebuilt. Thus, cube data sources are not as flexible as relational data sources if the types of questions you need to ask were not anticipated by the original designer, or if they change after the cube was built.

The cube data sources supported in Tableau are

- Oracle Essbase
- Teradata OLAP
- Microsoft Analysis Services (MSAS)
- SAP NetWeaver Business Warehouse
- Microsoft PowerPivot

## Create calculated members using MDX formulas

When working with a cube data source, you can create calculated members using MDX formulas instead of creating Tableau formulas. MDX, which stands for Multidimensional Expressions, is a query language for OLAP databases. With MDX calculated members, you can create more complex calculations and reference both measures and dimensions. A calculated member can be either a calculated measure, which is a new field in the data source just like a calculated field, or a calculated dimension member, which is a new member within an existing hierarchy. For details, see [How to Create a Calculated Member](https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_calculatedmember.htm).

## Tableau features that are affected when you use a cube data source

When you use a cube data source, not all Tableau features work the same as with relational data sources, or are even available. The following table details the differences.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Feature</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><b>Status for Cube Data Sources</b>
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Actions</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        With Microsoft Analysis Services connections, drill-down actions defined in the cube are not available in Tableau.
                        <p>Cube data sources do not accept actions from relational or other cube data sources.</p><p>For example, suppose you have a workbook with a view that uses a MySQL data source, a second view that uses cube data source A, and a third view that uses cube data source B. Actions in the view using the MySQL data source won't affect the views using the cube data sources, and actions in the view for one cube data source won't affect the other. But actions in the views using the cube data sources will affect the view using the MySQL data source.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Advanced analytics features</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Level of detail expressions, trend lines, forecasting, and clustering are not supported for cube data sources.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Aggregate calculation functions</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        Cube data sources are pre-aggregated and thus do not support aggregation functions, such as <code>SUM()</code>, <code>AVG()</code>, and <code>CNT()</code>.
                        <p>It may be possible to use Table Calculations to perform aggregation operations on the cell-level results from the cube in Tableau.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Aliases</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        Aliases for cube databases are created by the cube's designer and can be activated in Tableau by selecting the data source from the Data menu and then choosing <span class="uicontrol">Alias File</span>. Talk to your database administrator to find out whether your database
has aliases available. Aliases are not supported by Microsoft Analysis
Services databases.
                        <p>By default, the alias for every member of every dimension is initially
defined to be the original member name. </p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bins</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        For cube data sources, the <span class="uicontrol">Create Bin</span> command is not available for measures.
                        <p>You can, however, write a calculation that takes cube cell results and bins them. For example:</p><p><code>str((INT([Internet Sales Amount]/1000)) * 1000)</code></p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cube KPI data type</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        When connected to Microsoft Analysis Services, any KPI calculations defined in the cube are not available.
                        <p>However, you can write your own KPI calculations in Tableau. You can also use Tableau parameters to create highly flexible what-if KPI analysis. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/kpi.htm" class="xref">Visualize Key Progress Indicators</a>.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cube lag functions</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        For cube data sources, you cannot use cube lag functions in the Tableau calculation editor. You can use Tableau Table Calculations to calculate certain percentages and totals instead. For more information, see <a href="https://help.tableau.com/current/pro/desktop/en-us/calculations_tablecalculations.htm" class="xref">Transform Values with Table Calculations</a>.
                        <p>Alternatively, you can use an MDX Lag function directly in Tableau using a calculated member. For example:
</p><p><code>Avg
( { [Date].[Calendar].CurrentMember.Lag(4) : [Date].[Calendar].CurrentMember }
, [Measures].[Internet Sales Amount]
)
</code></p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Custom multidimensional expression (MDX)&nbsp;statements</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">When connected to a cube, you cannot make a connection to a custom MDX statement. All sub-cube definitions need to be created on the server by implementing necessary cube perspectives, partitions, dimensions, or cell security.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Data blending</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Cube data sources can only be used as the primary data source for blending data in Tableau. They cannot be used as secondary data sources. For details, see <a href="https://help.tableau.com/current/pro/desktop/en-us/multipleconnections_troubleshooting.htm" class="xref">Troubleshoot Data Blending</a>. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Date dimensions</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For cube data sources, date dimensions are typically organized into hierarchies that contain levels such as year, quarter, and month. In addition, some multidimensional data sources have time intelligence enabled, which makes it possible to look at data levels different ways, such as Months by Year, Months by Quarter, Weekends, etc. These levels are represented as attributes of the hierarchy. For details, see <a href="https://help.tableau.com/current/pro/desktop/en-us/dates.htm" class="xref">Dates and Times</a>. </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Data source filters</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Data source filters are not available for cube data sources. All field values must be defined in the cube prior to analysis in Tableau.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extracts</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        You cannot create extracts from most cube data sources. Cube and relational data sources have incompatible data structures, which makes extracting data from a cube and storing it in a relational data source, such as the data engine, impossible in most cases.
                        <p>Starting in 10.4, you can create SAP BW extracts without the need for a special product key from Tableau. For information about support for and limitations of SAP&nbsp;BW&nbsp;extracts, see <a href="https://help.tableau.com/current/pro/desktop/en-us/examples_sapbw.htm" class="xref">SAP NetWeaver Business Warehouse</a>.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filters</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        When you display a filter for a cube dimension, all levels of the hierarchy for that dimension are included in the filter. For example:
                        <p><img src="https://help.tableau.com/current/pro/desktop/en-us/Img/cube1.png" alt="A detailed list of product categories and subcategories in a hierarchical format."></p><p>You can use cube attributes as filters, to show just a single level instead of a hierarchy. In the Data pane, attributes appear in the Dimensions section and are indicated by this icon: <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/symbol_cube_attribute.png" alt="An attribute of a cube (multidimensional) data source."></p><p>Slicing filters behave differently with a cube data source than with a relational data source. See <a href="https://help.tableau.com/current/pro/desktop/en-us/filtering_calculation.htm" class="xref">Create Slicing Filters</a> for details.</p><p>Some dimension filter card options  are not available. For example, single value (drop-down), multiple values (custom list), etc. Instead, dimensional filters shown in the view retain their hierarchical look and feel, and cannot be changed into specific list types. You can create a Tableau set containing certain values from the hierarchy and then use the set as a filter in the view with the expected filter options (right-click the set in the Data pane, and then click <span class="uicontrol">Show Filter</span>).
</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Groups</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        You cannot create groups when working with a cube data source. Any concept of groupings should be pre-defined in the cube as dimensional attributes or cube sets.
                        <p>However, you can write multidimensional expressions (MDX) directly in Tableau using a calculated member to create a group. For example:
</p><p><code>[Customer].[Customer Geography].[France] + [Customer].[Customer Geography].[Germany]
</code></p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hierarchies</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For cube data sources, hierarchies must be defined in the cube prior to analysis.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Parameters</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">For cube data sources, you cannot use parameter values to filter dimensions in an MDX calculation.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Publishing</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                        Workbooks using cube data source can be published to Tableau Server, but do not support pass-through connections. This means that you cannot make a connection from Tableau Server using such a data source. It also means you cannot create a workbook using the data source in Tableau Server. For details, see <a href="https://help.tableau.com/current/server/en-us/datasource_cube.htm" target="_blank">Cube Data Sources</a> in the Tableau Server help.
                        <p>Publishing a cube data source to Tableau Server gives you the ability to store the data source on the server. However, to use the data source, you must download the data source to <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> and use it locally.</p><p>Workbooks that use cube data source cannot be published to Tableau Cloud.</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sets</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Cube data sources support hierarchical sets, which filter data to the selected members and all of their descendants. For details, see <a href="https://help.tableau.com/current/pro/desktop/en-us/sortgroup_sets_create.htm#Examples" class="xref">Examples of sets</a>.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau string functions</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>With cube data sources, dimensions are not available in the calculation editor. </p>
                                <p>However, you can write MDX inside  Tableau using a calculated member to manipulate dimensional values. For example:
</p>
                                <p><code>LEFT([Product].[Product Categories].DataMember.MemberValue,LEN([Product].[Product Categories].DataMember.MemberValue)-5)</code>
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Type conversions</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                        For cube data sources, some type conversion functions are not available in the calculation editor. As a rule, data type conversions should be defined in the cube prior to analysis.
                        <p>In particular, changing the data type of a cube dimension to a date in Tableau sometimes gives incorrect information. This feature is supported for some cube dimensions, depending on how the dates are formatted in the cube. </p><p>You can write Multidimensional Expressions (MDX) directly in Tableau using a calculated member to change the data type of a cube dimension to a date. For example:
</p><p><code>CDATE([Date].[Date].CurrentMember.MemberValue)
</code></p></td>
                        </tr>
                    </tbody>
                </table>

## Other articles in this section