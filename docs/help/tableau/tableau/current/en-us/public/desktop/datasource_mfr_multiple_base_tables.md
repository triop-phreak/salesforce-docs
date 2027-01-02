---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a38418758f43771c7a9979422cbe45528e20be44e16590d0bb596e9fdbe63d4
title: About Multi-fact Relationship Data Models
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/datasource_mfr_multiple_base_tables.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/datasource_mfr_multiple_base_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bd5031045970de5e1fa1dd98886b4ba259e7686cf2ce88cbaec05e59b456477
description: Understand multi-fact relationship data models that use multiple base tables and relatedness levels.
products:
  - Tableau Desktop
  - Tableau Public
---
[Skip to main content](#main-content)

# About Multi-fact Relationship Data Models

Multi-fact relationships let you build data sources with more than one _base table_. Using multiple base tables in your data model allows you to perform multi-fact analysis in Tableau.

By establishing _trees_ of tables, rooted in a base table, you can model data structures with different conceptual domains and use their shared characteristics to connect them. This type of analysis is often referred to as multi-fact analysis, conformed dimensions, or shared dimensions. In Tableau, we call this a multi-fact relationship data model because you use relationships to build it. A multi-fact relationship data model always contains multiple base tables. Base tables are the left-most tables in the data model. For guidance on how to determine which tables to use as base tables, see [When to Use a Multi-fact Relationship Model](https://help.tableau.com/current/public/desktop/en-us/datasource_mfr_when_to_use.htm).

![a multiple base table model with one tree highlighted](/tableau/current/en-us/public/desktop/en-us/Img/mfr_build_highlightedtree.png)

A multiple base table data model with one base table's tree highlighted.

## Levels of relatedness

Data models with multiple base tables have a lot of flexibility to how pieces of data can relate—or not relate—to each other.

**Note**: Relatedness at any level is only relevant in data models with multiple base tables. Prior to multi-fact relationship data models, either everything was related (within a single data source) or nothing was (blending across multiple data sources).

**Relatedness in the data model**

Tables are related, unrelated, or shared based on the structure of the data model. In a data source, the relatedness of tables is a constant. As a brief overview: 

- _Related tables_ are in the same tree.
    - Prior to 2024.2, all data sources were single base table data sources consisting of a single tree, and in a single base table data source all tables are related.
- _Unrelated tables_ are in different trees. Base tables are always unrelated to each other. Tables that are downstream of exactly one base table are also unrelated to tables in other trees.
- _Shared tables_ have multiple incoming relationships and belong to more than one tree.
    - Tables downstream from a table with multiple incoming relationships are also considered shared.

**Relatedness during analysis**

Fields can be related, unrelated, not yet related, ambiguously related, or they can act as stitching fields. The relatedness among a group of fields is determined on a sheet-by-sheet basis based on the structure of the data model, what fields are actively in use (that is, on the shelves as pills), and if those fields are dimensions or measures.

![a simple viz with two unrelated fields, one on rows and one on columns, and an unrelated tooltip showing](/tableau/current/en-us/public/desktop/en-us/Img/mfr_unrelatedtooltip_example.png)

To make a visualization with fields from multiple tables, Tableau has to perform joins behind the scenes to compute the values. The type of join used depends on the [relatedness of the fields](#fieldlevel). As a brief overview: 

- When _related fields_ are used in a viz, dimensions are inner joined and measure values are broken down by the dimensions.
    - It's a little more complicated than that—additional joins might be needed behind the scenes to ensure that [no measure values are dropped](https://www.tableau.com/blog/relationships-tableau-data-model). But in a dimension-only viz, related dimensions are inner joined and that's the main concept here.
    - This is the same behavior as single-base table models.
- When _unrelated fields_ ![](/tableau/current/en-us/public/desktop/en-us/Img/mfr_icon_unrelated.png "unrelated icon") are used in a viz, dimensions are cross joined. Measure values are table scoped (that is, aggregated locally to a single value for their entire table) and repeated.
    - It's also possible for fields to be _not yet related_ or _ambiguously_ related, which means that for the combination of active fields, there is more than one way for the relationships between their tables to be resolved. If Tableau encounters uncertainty, it treats the fields as unrelated.
- When fields are _stitched_ ![](/tableau/current/en-us/public/desktop/en-us/Img/MFR_icon_related.png "stitching icon") based on a shared field, dimensions are outer joined. Measure values are aggregated at the level of whatever dimension they can be broken down by and might be repeated.
    - _Stitching dimensions_ are similar to [linking fields in data blending](https://help.tableau.com/current/pro/desktop/en-us/multiple_connections.htm#define-blend-relationships-for-blending). Results are calculated for each pair of related fields, then the unrelated values are stitched together across the shared values of the dimension shared between them.

All of these concepts and definitions are discussed in more detail later in this topic.

An aside on dimensions and measures

In Tableau, _measures_ are _aggregations_—they're aggregated up to the _granularity_ set by the _dimensions_ in the view. The value of a measure therefore depends on the context of the dimensions. For example, "number of cereal boxes" depends on if we mean the total inventory or the number of boxes per brand.

_Dimensions_ are usually categorical fields, such as country or brand. In Tableau, dimensions set the granularity, or the _level of detail_, of the view. We typically want to group our data into marks by some combination of categories. What dimensions we use to build the view determines how many marks we have.

When a measure is used without dimensions, it's said to be _table scoped_. This means its value is the fully aggregated value for the entire table. As soon as we use a dimension such as brand in the viz, the measure is broken down more granularly. The total number of cereal boxes is now per brand.

_Aggregation_ refers to how the data is combined. Tableau's default aggregation is SUM. You can change the aggregation to other options, including: average, median, count distinct, minimum, and so on. _Granularity_ refers to how detailed or broken down the measure is—which is controlled by the dimensions. Unless the granularity of the measure is row level (aka disaggregated), its value must be aggregated.

#### Example

![a table of values for number of boxes of cereal, across five brands and three sizes of boxes](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_cereal_rawdata.png)

What's the value of "number of boxes of cereal?"

Well, it depends on the aggregation type and the granularity as set by the dimensions.

- Aggregations:
    - Sum (or total)
    - Average
- Granularity:
    - Table scoped / fully aggregated (the blue bars in the example)
    - Broken down by the **Brand** dimension (the colored bars in the example)

![A dashboard with four vizzes, one for the summed table scoped number of boxes (54), one with the average table scoped number of boxes (6), and then versions of those two broken down by the five brands](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_cereal.png)

## Field-level relatedness indicators

There are several visual clues that can help you understand the degree of relatedness for fields you're using in an analysis.

### Relatedness indicators on a worksheet

- **Unrelated icon**: Tableau uses an unrelated icon ![unrelated icon](/tableau/current/en-us/public/desktop/en-us/Img/mfr_icon_unrelated.png) to indicate not everything in the view is related. If you see an unrelated icon on a pill in the view or in the Data pane, you can hover over the icon [to get more information](https://help.tableau.com/current/pro/desktop/en-us/mfr_relatedness_messages.htm).
    - The related icon ![](/tableau/current/en-us/public/desktop/en-us/Img/MFR_icon_related.png "stitching icon") indicates that field is stitching together unrelated fields.
- **Light gray field names**: Field names are displayed in light gray text in the Data pane when they're not related to _any_ fields in use on shelves. You can still use these fields for analysis in that viz, but unrelated fields are [evaluated differently](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_multiple_base_tables.htm#joinsbyrelatedness) in analysis than fields that are related. On hover, these fields also display an unrelated icon.

![the data pane, with one entire table grayed out, and two fields with the slashed eye icon for hidden fields](/tableau/current/en-us/public/desktop/en-us/Img/mfr_gray_datapane.png)

**Note**: In previous versions of Tableau, light gray field names indicated that the fields were hidden and Show hidden fields was selected. Hidden fields, when shown, are now indicated with a clickable eye icon ![hidden field icon](/tableau/current/en-us/public/desktop/en-us/Img/mfr_icon_hidden.png).

### Relatedness warning dialog

When unrelated fields are used together in a viz, Tableau shows a warning dialog to let you know that the fields aren't related. This warning appears each time you add an unrelated field to prevent accidental cross joins that might impact performance.

- If you want to use unrelated fields without stitching, click Add to continue adding the field to the viz.
- If you want to stitch unrelated fields, a best practice is to bring out the stitching field before an otherwise unrelated field. The dialog won't show if the stitching field is already in use. See [How joins are used for each level of relatedness](#joinsbyrelatedness) for more information about how stitching prevents cross joins.

![the relatedness warning dialog showing a warning for unrelated dimensions](/tableau/current/en-us/public/desktop/en-us/Img/mfr_unrelated_dialog_simple_v2.png)

When multiple fields are being added or are already present in the view, the Details area appears in the dialog. Expand it to see more information about the relatedness of all the fields in use and identify where the unrelatedness issue is coming from.

![the relatedness warning dialog with a message for both unrelated dimensions and measures, and with the Details area expanded](/tableau/current/en-us/public/desktop/en-us/Img/mfr_unrelated_dialog_details_v2.png)

To stop the warning message from appearing at all, select the option Don't show this again. You can always re-enable these warning messages again by turning them back on:

- In Tableau Desktop, open the Help menu > Settings and Performance > Reset Ignored Messages.
- In a browser, clear your cached data. For example in Chrome, open the **3 dots menu** > **Delete Browsing Data...** > Choose "**Cached images and files**" > **Delete data**.

## Table-level relatedness in the data model

In a data model with multiple base tables, each base table defines a set of tables that are related and form a conceptual _tree_. These trees must be connected by at least one shared table to ensure the overall data source is a single entity.

What might previously have been two data sources that could be blended using linking fields can now be a single data source with two trees, connected by the shared tables that contain those common fields.

![two data models, one made of two distinct data sources, one of the two data sources superimposed on the tables they have in common to form a single data source](/tableau/current/en-us/public/desktop/en-us/Img/mfr_blending_comparison.png)

> [!TIP]
> 
> How tables are related in the data model impacts how their fields can be related in the analysis. It can be helpful to use the [View Data Model](https://help.tableau.com/current/pro/desktop/en-us/viewdatamodel.htm) dialog during analysis to see how a table fits into the overall data model.

Let's walk through what tables are related, unrelated, or shared using this example data source. There are two trees, one established by base Table A and one by base Table B.

### Unrelated tables

Base tables are fundamentally unrelated. Similarly, any tables that exist solely in a single tree are unrelated to tables in other trees.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>Table A and Table X are unrelated</p>
                            </td>
                            <td>
                                <p>Table B and Table X are unrelated</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_tables_unrelatedbase.png" alt="A data model where base tables A and X have their own outlines.Relationships are shown in light gray.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_tables_unrelateddownstream.png" alt="A data model where base tables A and its downstream table B share an outline. Base table X has its own outline. Relationships are shown in light gray.">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Related tables

Tables in the same tree are considered related.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>Table A and Table S are related</p>
                            </td>
                            <td>
                                <p>Table B and Table S are related (through Table A)</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_tables_related1.png" alt="A data model where base Table A's relationship to a downstream table is emphasized">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_tables_related2.png" alt="A data model where Table B's relationship to a another table is emphasized by their relationships to the same base table, A">
                            </td>
                        </tr>
                    </tbody>
                </table>

### Shared tables

Shared tables have multiple incoming relationships. These tables belong to multiple trees and are shared across them.

Table S and Table T are shared.

![A data model where tables S and T both have multiple incoming relationships. They both belong to base table A's tree and base table X's tree. ](/tableau/current/en-us/public/desktop/en-us/Img/mfr_relatedness_tables_shared.png)

## Field-level relatedness in the analysis

Relatedness between fields is determined on a sheet-by-sheet basis based on the [structure of the data model](https://help.tableau.com/current/pro/desktop/en-us/viewdatamodel.htm), what fields are actively in use (that is, what fields are in the viz as pills on shelves), and if those fields are dimensions or measures. How field relatedness impact the results of a viz is covered in [the next section](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_multiple_base_tables.htm#joinsbyrelatedness).

Let's walk through some scenarios using the same example data source. Each field's name indicates which table it is from, such as FieldB from Table B. Fields can be dimensions or measures unless otherwise noted.

### Related fields

At a high level, fields are related when Tableau can clearly determine how to evaluate them together based on a relationship path within a single tree.

For example, FieldB (from Table B) and FieldS (from Table S) are related.

![FieldB and FieldS are related](/tableau/current/en-us/public/desktop/en-us/Img/mfr_relatedness_tables_related2.png)

### Unrelated fields

At a high level, fields are unrelated in any case when they're not related. This could be because the fields are from unrelated tables, such as using fields from two base tables. In this case, fields from different base tables are fundamentally unrelated.

For example, FieldA and FieldX are unrelated.

![FieldA and FieldX are unrelated](/tableau/current/en-us/public/desktop/en-us/Img/mfr_relatedness_tables_unrelatedbase.png)

Or fields can be treated as unrelated for a point in time—such as in ambiguous or not yet related cases. For the most part, you can rely on [relatedness indicators](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_relatedness_messages.htm) to alert you when fields are unrelated in the context of a viz.

### Stitching dimension

Stitching is how Tableau evaluates fields from unrelated tables in a multi-fact data model during analysis. In a viz, using a dimension from a shared table stitches together otherwise unrelated fields and allows them to be evaluated simultaneously in the same viz. Think of this as juxtaposing results from two trees together based on a dimension they share.

For example, if a viz is built with FieldA and FieldX, these two fields are unrelated. Adding DimensionS introduces a stitching field.

- FieldA and DimensionS are evaluated together.
- FieldX and DimensionS are evaluated together.
- Those intermediate results are brought together based on the values of DimensionS.
- FieldA and FieldX are now stitched.

![unrelated base tables A and X stitched together by their shared table S](/tableau/current/en-us/public/desktop/en-us/Img/mfr_relatedness_fields_stitching.png)

**Tip**: A best practice is to use a stitching field in the viz before bringing out an unrelated field. For example, drag out DimensionS first, or FieldA then DimensionS then FieldX, instead of FieldA then FieldX then DimensionS. Adding the stitching field first ensures that Tableau is always aware of how to evaluate the relationships and avoids potential performance issues from evaluating unrelated dimensions together with cross joins.

Stitching requires a dimension from a shared table to be active in the viz. Fields placed on the Filters shelf or on the Tooltip property of the Marks card aren't considered active for the purposes of stitching.

### Not yet related fields

Fields can also have multiple ways they could be related but aren't yet. This happens when there's more than one possible relationship between two shared tables (or downstream shared tables).

Consider FieldS and FieldT. Their tables are related to each other both through the tree defined by base Table A and through the tree defined by base Table X.

In a viz with just FieldS and FieldT, there's no information about which tree should be used to relate them. Without additional information Tableau can't evaluate whether to relate these fields through Base Table A's tree or Base Table B's tree.

FieldS and FieldT are treated as unrelated although there are multiple _potential_ relationships.

![Under-related ambiguous fields S and T](/tableau/current/en-us/public/desktop/en-us/Img/mfr_relatedness_fields_not-yet_hyporelated.png)

These could-be-but-aren't-yet-related fields are evaluated as unrelated because Tableau can't clearly determine their relationship path. Unlike truly unrelated fields which can only be stitched, not yet related fields can be resolved and the fields can be directly related.

### Ambiguously related fields

Fields can also be ambiguously related. This happens when there is more than one active possible relationship between shared tables (or downstream shared tables). Unlike not yet related fields, which can be thought of as hypo-related or under related, ambiguously related fields are hyper-related or over related.

Consider FieldS and FieldT. Their tables are related to each other both through the tree defined by base Table A and through the tree defined by base Table X.

In a viz with FieldA, FieldX, FieldS, and FieldT, there's too much information to decide which tree should be used to relate them. Without trimming the information, Tableau can't evaluate whether to relate these fields through Base Table A's tree or Base Table B's tree.

FieldS and FieldT are treated as unrelated although there are multiple _active_ relationships.

![](/tableau/current/en-us/public/desktop/en-us/Img/mfr_relatedness_fields_ambiguous_hyperrelated.png "over related")

These ambiguously related fields are evaluated as unrelated because Tableau can't clearly determine their relationship path. Unlike truly unrelated fields which can only be stitched, ambiguously related fields can be resolved and the fields can be directly related.

### Ambiguous measure from a shared table

When a dimension is used from a shared table, it stitches together fields from its unrelated upstream tables. Measure can't stitch, however, and the value of a measure depends on its related dimensions.

In a viz with DimensionA and DimensionX, these two dimensions are unrelated. If MeasureS is brought out from Table S, it is unrelated to the combination DimensionA and DimensionX together. Although it could be related to either one independently, it can't be simultaneously related to both of them in the same viz.

![unrelated base tables A and X stitched together by their shared table S](/tableau/current/en-us/public/desktop/en-us/Img/mfr_relatedness_fields_stitching.png)

A shared measure can be considered a type of ambiguity or over relatedness and is resolved the same way.

### Resolve unclear relationships between fields

Whenever there is uncertainty about how to relate fields, Tableau won't make an arbitrary decision and instead treats them as unrelated. It's often better to relate these fields by clarifying the uncertainty around which tree to use.

Resolving not yet related fields is done by adding a field to establish which tree to use. Resolving ambiguously related fields is done by removing fields to establish which tree to use.

_Example:_

**Resolving not yet related**: add a field

- In a viz of FieldS and FieldT, adding a field from Table A, B, or C to the viz makes Base Table A's tree active and resolves the desired path between FieldS and FieldT.
- Alternatively, using a field from Table X resolves the desired path between FieldS and FieldT to Base Table X's tree.

**Resolving ambiguously related**: remove a field or fields

- In a viz of FieldA, FieldX, FieldS, and FieldT, removing FieldX makes only Base Table A's tree active and resolves the desired path between FieldS and FieldT.
- Alternatively, removing FieldA resolves the desired path between FieldS and FieldT through Base Table X's tree.

**Resolving a shared measure**: remove a field or fields

- In a viz of DimensionA, DimensionX, and MeasureS, removing DimensionX makes only Base Table A's tree active and resolves the desired path between DimensionA and MeasureS.
- Alternatively, removing DimensionA resolves the desired path between DimensionX and MeasureS through Base Table X's tree.

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 25%;">
                    </colgroup><tbody>
                        <tr>
                            <td style="text-align: center;" rowspan="2"><b>Not yet related</b>
                            </td>
                            <td style="text-align: center;" rowspan="2"><b>Ambiguously related</b>
                            </td>
                            <td colspan="2" style="text-align: center;"><b>Relatedness resolved to a single tree</b>
                            </td>
                        </tr>
                        <tr>
                            <td style="text-align: center;">Related through base Table A</td>
                            <td style="text-align: center;">Related through base Table X</td>
                        </tr>
                        <tr>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_fields_not-yet_hyporelated.png" alt="under-related">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_fields_ambiguous_hyperrelated.png" title="over-related" alt="">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_fields_context_a.png" alt="related through A">
                            </td>
                            <td style="text-align: center;">
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_fields_context_x.png" alt="related through X">
                            </td>
                        </tr>
                    </tbody>
                </table>

Resolving uncertainty is similar to using a FIXED Level of Detail (LOD) expression. In a FIXED LOD expression, you tell Tableau what level of detail to aggregate to by defining the dimension declaration. Uncertainty is resolved by changing the structure of the viz to make only one tree active, thus telling Tableau what relationship paths it can consider to perform the analysis.

### Stitching vs resolving uncertainty

Both stitching and resolving uncertainty are ways of dealing with unrelatedness, but they have different outcomes:

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 50%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>Stitching</p>
                            </td>
                            <td>
                                <p>Resolving uncertainty </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_fields_stitching.png" alt="stitching A and X with S">
                                <p><span class="caption">Unrelated FieldA and FieldX stitched by DimensionS</span>
                                </p>
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_relatedness_fields_context_a.png" alt="Resolving S and T with A">
                                <p class="caption">FieldS and FieldT evaluated through the tree defined by base Table A</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Juxtaposes unrelated fields based on shared attributes</td>
                            <td>Narrows down which relationship path to use when there are multiple options (ambiguity or a shared measure), or establishes a relationship path when there wasn't one (not yet related). </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Uses multiple base table logic to calculate results</p>
                            </td>
                            <td>
                                <p>Uses single base table logic to calculate results</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Analysis involves unrelated tables</td>
                            <td>Analysis involves shared tables</td>
                        </tr>
                    </tbody>
                </table>

## How joins are used for each level of relatedness

After the field-level relatedness has been determined, Tableau has to evaluate the results to create the actual visualization. The queries used to calculate the values shown in a viz rely on joins. Whether fields are related, unrelated, or stitched has a different impact on what joins are performed. Remember, ambiguously related and not yet related fields are treated as unrelated in this context.

To explain relatedness and joins, this section covers tables and their fields, plus the values in those fields. Consider the following data model with two base tables, Classes and Clubs, and a shared table, Students.

![A data model with two base tables, classes and clubs, and a shared table, students](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_model.png)

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 34%;">
                    <col style="width: 33%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>Classes</p>
                            </td>
                            <td>
                                <p>Clubs</p>
                            </td>
                            <td>
                                <p>Students</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_ex_birds_table_classes.png" alt="view data for the classes table, showing the values for three fields">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_ex_birds_table_clubs.png" alt="view data for the clubs table, showing the values for three fields">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/mfr_ex_birds_table_students.png" alt="view data for the students table, showing the values for three fields">
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Fields:</p>
                                <ul>
                                    <li><b>Class</b>, a dimension with values of Nesting Basics, Advanced Songs, Flying for Fledglings, and Alarm Calls 101</li>
                                    <li><b>Length</b>, a measure</li>
                                    <li><b>Student</b>, a dimension used to relate to the Student table</li>
                                </ul>
                            </td>
                            <td>
                                <p>Fields:</p>
                                <ul>
                                    <li><b>Club</b>, a dimension with values of Photography, Travel, Juggling, Art, and First Aid</li>
                                    <li><b>Dues</b>, a measure</li>
                                    <li><b>Student</b>, a dimension used to relate to the Student table</li>
                                </ul>
                            </td>
                            <td>
                                <p>Fields:</p>
                                <ul>
                                    <li><b>Bus Rider</b>, a dimension with values of yes or no</li>
                                    <li><b>Student</b>, a dimension with values of Finch, Cardinal, Sparrow, Robin, and Jay. Used to relate to the other two tables</li>
                                    <li><b>Age</b>, a measure</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

This very simple model illustrates how the high-level join logic is calculated for multi-fact relationship data models. For more information about the basics of joins used in single base table data models built on relationships, see [How Analysis Works for Multi-table Data Sources that Use Relationships](https://help.tableau.com/current/pro/desktop/en-us/datasource_multitable_analysis_overview.htm).

Should this example be a data model with multiple base tables?

For this three table data model, it might be tempting to set it up as a single base table model, as Classes-Students-Clubs or Clubs-Students-Classes, or with Students as a base table. As a rule, multi-fact relationship data models are intended for specific kinds of data schemas or analysis scenarios. If your data model [has characteristics that are best suited to a multi-fact relationship data model](https://help.tableau.com/current/pro/desktop/en-us/datasource_mfr_when_to_use.htm), set it up that way to keep your base tables conceptually unrelated. However, if your data doesn't require this type of structure, a single base table model can be simpler to use.

![alternative data model structures for the classes-clubs-students example model](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_model_versions.png)

Models that could be built for these three tables: (1) Classes and Clubs as base tables with Students as a shared table, (2) linearly, starting with either Classes or Clubs, and (3) Students as a single base table with Classes and Clubs as downstream tables.

In this particular instance, there's nothing about these tables, the data, or the model that truly requires multiple base tables. We're using this model as an example to keep it simple so the focus can be on the join logic. Or you could imagine that there's another related table, Rooms, that we're simply ignoring to avoid over complicating the discussion.

![a version of the classes-clubs-students model with an additional shared table, rooms](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_model_withroom.png)

As a best practice, however, only use a multi-fact relationship model when your data requires it.

### Related dimensions use inner joins

Related dimensions are inner joined. Inner joins drop any dimension values that aren't shared across both tables.

- Tableau uses additional logic to ensure measure values aren't lost. This section uses only dimensions to demonstrate the basics of how Tableau applies inner joins to related dimensions.

The following example shows how related dimensions only return rows that are present in the data. No students are in the Alarm Calls 101 class, so it's not present in the results. Cardinal and Jay aren't in any classes, so they're not present in the results.

![A viz showing an inner join of Class and Student, with two rows for Finch (Advanced Songs, Nesting Basics), two rows for Robin (Flying for Fledgelings, Nesting Basics), and two rows for Sparrow (Advanced Songs, Nesting Basics)](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_relateddims_innerjoin.png)

### Unrelated dimensions use cross joins

Unrelated dimensions—on their own, without a stitching dimension—are cross joined.

In a cross join, every value from one dimension is combined with every value from the other dimension, even if a resulting combination doesn't actually exist in the data. In this example, the cross join adds a row for each possible combination of Class and Club.

![A viz showing a cross join of Class and Club with rows for every combination of Advanced Songs/Alarm Calls 101/Flying for Fledglings/Nesting Basics with Art/First Aid/Juggling/Photography. There is an unrelated icon shown on both dimension pills on the Rows shelf](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_unrelateddims_crossjoin.png)

It's important to recognize when a cross join is occurring in your analysis. Although there's a row for Advanced Songs + First Aid in the results table for the cross join, no students are actually in this combination of activities (we'll see proof of this in the stitching example in the next section).

Why is it important to recognize that not all cross join results are based in the data? Imagine you were trying to build a schedule for classes and clubs so there were no conflicts for any students. There aren't any students in Advanced Songs and First Aid, so you could ignore this result and schedule that class and club simultaneously. The cross join doesn't represent combinations of values that actually exist in the data.

Additionally, cross joins when there is high cardinality (a large number of unique values) can impact performance. Imagine cross joining every phone number with every email address in your contacts. That would be a huge explosion of combinations and a potentially costly operation.

### Stitched dimensions use outer joins

Unrelated dimensions—in the presence of a stitching dimension—are outer joined.

In this example, both the Classes table and Clubs table are related to the shared Students table but not to each other, so the fields Class and Club are unrelated. Adding the Student dimension lets Tableau know which values from Class and which values from Club should be juxtaposed in the analysis. We call this outer join behavior _stitching_.

![A viz showing the results of an outer join of the Student-Class inner join and the Student-Club inner join. There is an unrelated icon on the Class and Club pills on the Rows shelf. A pill for Student is on the Color property of the Marks card and does not have an unrelated icon. Not all combinations of classes and clubs are represented, and there are rows for students and clubs without a class](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_stitched_outerjoin.png)

Stitching is similar to data blending in that there are intermediate results that are brought back together for the overall results. Unlike blending, however, stitching is an outer join, not a left join, and doesn't drop values from either side. There's no concept of primary or secondary data sources when it's all one data source, so both of the unrelated fields are given equal precedence.

#### Intermediate results are outer joined

What goes into the outer join for stitched fields? An intermediate inner join is computed for the stitching field and each of the unrelated fields in turn, then those intermediate results are outer joined based on the values of the stitching dimension.

**Example**

An inner join for Student and Class...

![A results table for three values of students and three values of classes](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_stitched_inner1.png)

...and an inner join for Student and Club...

![A results table for four values of students and five values of clubs](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_stitched_inner2.png)

...are then outer joined on Student.

![A results table for four values of students, three values of classes, and five values of clubs](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_stitched_outerjoin.png)

### Additional joins to retain measures

In addition to the join logic for dimensions, measures can introduce additional joins. When relationships were first introduced in Tableau, one of the [core principles was that measure values aren't lost](https://www.tableau.com/blog/relationships-tableau-data-model). This is also maintained in multi-fact relationship data models.

The essential details are:

- Measure values are broken down only by related dimensions.
- Measure values repeat for unrelated dimensions.
- Dimension values that would be dropped in dimension-only vizzes may be returned if there are relevant measure values associated with them.

**Note**: Remember that measures are aggregations—they're computed at the level of detail (the granularity) set by the combination of dimensions in the viz. This is referred to as a measure being _broken down_ by a dimension. When a measure is used without any dimensions, it is said to be _table scoped_. This means the measure's value is the fully aggregated value. As soon as we use a dimension in the viz, the measure is broken down more granularly based on the dimension values. The value of a measure in an analysis therefore depends on the context of the dimensions.

#### Related measures

Consider the subset of dimension values that are returned for an inner join on the related dimensions **Student** and **Class.** There are _three_ student values, Finch, Robin, and Sparrow; and _three_ class values, Advanced Songs, Nesting Basics, and Flying for Fledgelings.

![a results table for an inner join between student and class](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_inner_student_class.png)

If we add the **Length** measure from the Class table, we see that all _four_ classes are shown and there's a null for Student. Every class **Length** is displayed, at the level of **Class**.

![A null value appears for student even though dimensions are inner joined](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_related_measurefrombase.png)

If we instead add the **Age** measure from the Student table, we see that all _five_ students are shown and there are two nulls for Class. The results preserve every student, even if they're not in a class. Every student **Age** is displayed, at the level of **Student**.

![A null value appears for classes even though the dimensions are inner joined](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_related_measurefromshared.png)

#### Unrelated measures

Measure values are repeated for unrelated dimension values.

If we look at the **Length** measure from the Classes table and the unrelated **Club** dimension, the measure is table scoped and repeated across all the dimension values of **Club**.

![a table scoped measure repeated across unrelated dimension values](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_unrelateddim-measure.png)

In the presence of a stitching dimension, measures can be both broken down and repeated.

Here, the measure **Age** is from the Students table and is broken down to the level of student. Each time a student is repeated based on the dimensions for **Class** and **Club**, the **Age** value is repeated.

![](/tableau/current/en-us/public/desktop/en-us/Img/mfr_ex_birds_unrelateddims_sharedmeasure.png)

## Troubleshooting

### Considerations when working with multi-fact relationship data models

**Per table extract filters**

All extract filters for a multi-fact relationship data model extract are per-table (not pervasive). Because of this, filtering results may be different between live and extract connection.

**Row level calculations**

Row level calculations can only refer to fields which share the same upstream base table. That is, row level calculations can't be performed across trees.

**Combined Fields**

All fields in a combined field must share an upstream table. That is, you can't create a combined field using fields that are in different trees.

**Sets**

Sets can only be created with a definition that involves fields that share the same upstream base table. However, in a viz, the option to Add to Set may be available from a mark when that mark is defined by fields unrelated to the fields used to define the set. If you choose Add to Set, Tableau will add only the related fields to the set definition. This is different from the behavior for Add to Set in single base table data sources, when Add to Set adds everything that defines the mark.

**Validate INCLUDE level of detail expressions**

INCLUDE LOD expressions can't be evaluated across unrelated fields. Because relatedness between fields is evaluated on a sheet-by-sheet basis, it's possible to have a valid LOD expression in the Data pane or calculation editor that becomes invalid in the context of a specific viz (in the presence of an unrelated dimension). When this happens, the LOD pill will turn red. You can update the LOD expression to remove unrelated field conflicts, change the structure of the viz, or remove the LOD expression from the viz.

**Updating Published Data Sources**

As a best practice, create a copy of an existing published data source if you plan to modify it to become a multi-fact relationship data model when not all of its connected workbooks need the new data model. Don't update the existing version of the data source unless all its workbooks need the new tables. Publish the modified data source as a new data source and create new workbooks from it. This will prevent the existing workbooks from being converted to use VDS instead of data server when they don't need the functionality, preventing the potential for a performance hit.

### Resolved issues

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 60%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Resolved Issue</b>
                            </td>
                            <td><b>Fixed as of</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><b>Extracts</b> </p>
                                <p><i>Local data source (in a workbook):</i>&nbsp;Attempting to extract a multi-fact relationship data source will give a "No such table"&nbsp;error. </p>
                                <p><i>Published data source:</i>&nbsp;Extracting a published multi-fact relationship data source appears to succeed, but field values can be swapped. </p>
                            </td>
                            <td rowspan="3">
                                <ul>
                                    <li><a href="https://www.tableau.com/support/releases/online">Tableau Cloud</a>:
Resolved as of mid July updates. This also applies to <a href="https://public.tableau.com/app/discover">public.tableau.com</a>.  </li>
                                    <li><a href="https://www.tableau.com/support/releases"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>: Resolved as of maintenance release 2024.2.1 released July 24th, 2024
            </li>
                                    <li><a href="https://www.tableau.com/support/releases/server">Tableau Server</a>:&nbsp;Resolved as of maintenance release 2024.2.1 released July 24th, 2024
</li>
                                </ul>
                                <p>If you still see these issues in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> or Tableau Server, upgrade to a version from July 24th, 2024 or later. </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><b>EXCLUDE Level of Detail expressions</b>
                                </p>
                                <p>Only INCLUDE LODs should be validated in the presence of unrelated fields. However, EXCLUDE LODs may also be incorrectly marked as not valid in the same conditions. </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><b>Nested user calculations</b>
                                </p>
                                <p>Nested user calculations are not available in published data sources with a multi-fact relationship data model.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Known issues

**Relatedness indicators with multiple Marks cards**

When a viz is built with multiple measures on the Rows shelf or on the Columns shelf, each measure gets its own Marks card. The logic used to determine relatedness indicators (the unrelated icon, the text in tooltips, and the relatedness warning dialog) may not give expected results depending on which Marks card is open. The viz itself, however, is correctly computed based on the relatedness of each pair of fields. There is a planned fix for this behavior.

**BatchQueryProcessor**

BatchQueryProcessor must be enabled to support multi-fact relationship data models. This is expected behavior with no currently planned fix.

**Tableau Pulse**

Tableau Pulse may not work with multi-fact relationship data models. You may be prevented from creating a metric definition, or any metrics that are created may be blank. This is not expected behavior but there is no currently planned fix yet.

**Changing dimensions with a parameter**

Tableau lets you [swap fields using a parameter](https://help.tableau.com/current/pro/desktop/en-us/parameters_swap.htm). However, with multi-fact relationships, swapping dimensions with a parameter will fail silently. The parameter and its calculation can be created, and the parameter control can be shown, but the field won't change when the parameter does. This is due to when dimensions are evaluated for relatedness and when parameters are evaluated in the order of operations.

## Other articles in this section