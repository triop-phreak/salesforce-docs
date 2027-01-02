---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d10896fbd4157b2f976a3914b15e152da2d4174ac48aa0464ed9713be00a2e63
title: Create Spatial Calculations and Joins
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_spatial_calculations_and_joins.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_spatial_calculations_and_joins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae15d6391083146832684879630cfd57bda91bfddc36cf870edfeb26a8701642
description: Create spatial calculations and spatial joins in Tableau Prep.
---
[Skip to main content](#main-content)

# Create Spatial Calculations and Joins

_Supported in Tableau Prep Builder version 2026.1 and later and on the web._

Today, you can connect to spatial files and spatial data sources in Tableau Prep Builder, and Tableau Prep on the web. Now, starting in version 2026.1, you can also clean and transform your spatial data using spatial functions for calculated fields. You can also create spatial joins in the Join step. This enables you to perform complex spatial tasks in Tableau Prep, making spatial data analysis in Tableau more accessible and efficient. For information about which spatial file formats and databases you can connect to, see "Connect to Spatial files and databases" in [Connect to Data](https://help.tableau.com/current/prep/en-us/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Tableau Prep supports many of the same spatial calculation functions as Tableau Desktop. For example, you can use the MAKEPOINT function to convert latitude and longitude field data into Tableau Point values in text files. Use the VALIDATE function to confirm topological correctness for point, polygon, or line field values. You can even ask Tableau Agent to create these calculations for you.

Joining spatial data in Tableau can consume valuable resources and impact your overall performance. By performing spatial joins in Tableau Prep you can front-load this process and streamline your viz authoring with clean, spatial data before beginning your spatial analysis.

## Limitations

While Tableau Prep supports many of the same spatial features and functions as Tableau Desktop, there are a few limitations.

- Tableau Agent can create spatial calculations, but can't yet create spatial joins.
- .mif and .shp files can't be uploaded to web authoring.
- Tableau Prep can't translate Tableau spatial values to WKT (well known text format), GeoJSON, or any other spatial data type format.
- Advanced spatial processing like removing holes from polygons or converting polygons to polylines isn't supported by this feature.
- Spatial joins in Tableau Prep only support joining on spatial field types. To join spatial data with non-spatial data like longitude and latitude fields in a text file, create a calculated field using the spatial functions for that data first. For example, use the MAKEPOINT spatial function to convert latitude and longitude field data to a point field.
- Flows that include spatial data can only be output to .hyper files or as a published data source. Other output types aren’t currently supported.
- Spatial unions can be performed in calculated fields using the UNION spatial function (Tableau Prep version 2026.3 and later), but direct spatial unions in the Union step are not currently supported.

## Create spatial calculations

You can use a Spatial function to convert longitude and latitude fields, or other fields that represent a location (like a ZIP code, or country name) into spatial field types. Tableau Prep supports the following spatial functions. For more information about these functions and syntax, see [Spatial Functions](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_spatial.htm) in the Tableau Desktop and Web Authoring help.

<table style="width: 100%;" class="table--plain">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>Function</b>
                            </td>
                            <td><b>Syntax</b>
                            </td>
                            <td><b>When to use this</b>
                            </td>
                        </tr>
                        <tr>
                            <td>AREA</td>
                            <td><code>AREA(Spatial Polygon, 'units')</code>
                            </td>
                            <td>
                                <p> Calculating land value</p>
                                <p>Example: Determine the total acreage of a real estate parcel to calculate price-per-square-foot.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>BUFFER</td>
                            <td><code>BUFFER(Spatial point, distance, 'units')</code>
                            </td>
                            <td>
                                <p>Trade area analysis </p>
                                <p>Example: Create a 10-mile "catchment area" around a new store location to identify which customers live within driving distance.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>DIFFERENCE</td>
                            <td><code>DIFFERENCE(Spatial, Spatial)</code>
                            </td>
                            <td>
                                <p>Excluding zones</p>
                                <p>Example: Take a sales territory polygon and "cut out" a protected forest area or a competitor's zone to find the true taxable area.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>DISTANCE</td>
                            <td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code>
                            </td>
                            <td>
                                <p> Delivery optimization</p>
                                <p>Example: Calculate how far a warehouse is from a shipping hub to flag any shipments that exceed a "local" shipping rate.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>INTERSECTION</td>
                            <td><code>INTERSECTION (spatial, spatial)</code>
                            </td>
                            <td>
                                <p>Finding shared space</p>
                                <p>Example: Identify the specific overlapping area where two different wildlife habitats meet to study species interaction.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>INTERSECTS</td>
                            <td><code>INTERSECTS (geometry1, geometry2)</code>
                            </td>
                            <td>
                                <p>Filtering data </p>
                                <p>Example: Returns True or False. Use this as a filter to keep only the store locations that fall inside specific "High Growth" school districts.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>LENGTH</td>
                            <td><code>LENGTH (geometry,'units')</code>
                            </td>
                            <td>
                                <p>Infrastructure planning</p>
                                <p>Example: Measure the total mileage of a fiber-optic cable route to estimate the cost of materials for a network expansion.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>MAKELINE</td>
                            <td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code>
                            </td>
                            <td>
                                <p>Logistics routing</p>
                                <p>Example: Create the shortened distance between an airport of origin and a destination to visualize global flight paths.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>MAKEPOINT</td>
                            <td><code>MAKEPOINT(latitude, longitude, [SRID])</code>
                            </td>
                            <td>
                                <p>Geocoding raw data</p>
                                <p>Example: Turn a spreadsheet of latitude and longitude coordinates into actual geographic points that Tableau can map.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>OUTLINE</td>
                            <td><code>OUTLINE(spatial polygon)</code>
                            </td>
                            <td>
                                <p>Highlighting boundaries</p>
                                <p>Example: Extract the border of a complex city shape to create a clean "perimeter" line for a map overlay.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>SHAPETYPE</td>
                            <td><code>SHAPETYPE(geometry)</code>
                            </td>
                            <td>
                                <p>Auditing data</p>
                                <p>Example: Identify if a spatial column contains Points, Lines, or Polygons to ensure your data set is consistent before joining it with other data.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>SYMDIFFERENCE</td>
                            <td><code>SYMDIFFERENCE(spatial, spatial)</code>
                            </td>
                            <td>
                                <p>Change detection</p>
                                <p>Example: Compare a map of a flood zone from 2020 and 2024 to find only the areas that were flooded in one year but not both.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>PARSE_WKT
(version 2026.3 and later)
</td>
                            <td>PARSE_WKT(wkt_string)</td>
                            <td>
                                <p>Converting a Well-Known Text (WKT) string representation into a valid spatial geometry object.</p>
                                <p>
Example: Convert boundary coordinates for daily vehicle GPS logs in a .csv file into a spatial object. 
</p>
                            </td>
                        </tr>
                        <tr>
                            <td>UNION
(version 2026.3 and later)
</td>
                            <td>
                                <p>UNION(geometry1, geometry2)</p>
                                <p>OR</p>
                                <p>UNION(UNION(geometry1, geometry2),geometry3) 
</p>
                            </td>
                            <td>
                                <p>Combining two spatial geometries into a single merged spatial geometry object. To combine three or more spatial geometries, nest the function.</p>
                                <p>Example: Merge separate territory polygon fields into one continuous geometry to get a unified outer boundary, eliminating interior duplicate boundaries so you can run downstream spatial joins or calculate total coverage area.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>VALIDATE</td>
                            <td><code>VALIDATE(spatial geometry)</code>
                            </td>
                            <td>
                                <p>Data cleaning</p>
                                <p>Example: Check if points, linestrings, and polygons (like zip code, city, state, etc.) are valid or broken. Use this to filter out corrupt shapes that might crash your flow. This calculation can take some time to run.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### Create a calculated field for spatial data

1. Connect to a data source that includes spatial data.
2. In the Profile pane toolbar click Create Calculated Field, or in a profile card or data grid, click the More options![The More Options menu represented by 3 dots.](/tableau/current/en-us/prep/en-us/Img/prep_moreoptions_icon.png) menu and select Create Calculated Field > Custom Calculation.
3. In the Calculation editor, enter a name for your calculation, and in the Reference field drop-down menu, select Spatial.
    
    ![The calculation editor dialog showing Spatial calculation options.](/tableau/current/en-us/prep/en-us/Img/prep_spatial_calc_editor_264.png)
4. Select the spatial function that you want to calculate, then enter your expression.

For example, if you have a file that includes latitude and longitude values and you want to calculate the number of people that live within 5 miles of a store, you can create a calculated field using the BUFFER function and the syntax shown below.

![Tableau Prep calculation editor showing the BUFFER spatial function and syntax example.](/tableau/current/en-us/prep/en-us/Img/prep_spatial_calc_editor_example_264.png)

## Create spatial joins

You perform joins on spatial data in the Join step just like any other join type. When your data sources include spatial data, where the fields that are assigned a geospatial data type ![A globe icon representing a geological or geographical data type.](/tableau/current/en-us/prep/en-us/Img/prep_spatial_geo_data_type_icon.png), you can now see a new operator in the join clause for Intersects. For spatial joins, Tableau Prep supports the same join functionality that exists today as well as some additional functionality. For more information about joining data in Tableau Prep, see [Join your data](https://help.tableau.com/current/prep/en-us/prep_combine.htm#join-your-data).

When Tableau Prep identifies geospatial fields in our data sets, by default it will apply an intersects join type to matching fields. Any additional geospatial field matches are shown in the Join Clause Recommendations section that you can add by clicking on them.

For spatial joins you can hover over the Intersects operator to see a visual tooltip about the join. Check your results in Tableau Desktop by clicking the Preview in Tableau Desktop button that appears in the Summary of Join Results section.

![Tableau Prep Join Settings pane showing join clauses and results, visual tooltips, and the Preview in Tableau Desktop button.](/tableau/current/en-us/prep/en-us/Img/prep_spatial_join_clause.png)

You can only join on spatial field types. If you need to join non-spatial data with spatial data, you can create a calculated field for the non-spatial data (such as longitude or latitude fields) using one of the spatial functions, then create the join.

Supported spatial joins include:

- Point to point
- Point to line
- Point to polygon
- Line to line
- Line to polygon
- Polygon to polygon

### Which join type do I need?

The join type you select will depend on the goal of your visualization.

- **Inner join**: Select this join type to filter both data sets and visualize only geometries that the data sets have in common.
- **Left or right join**: Select this join type to filter data from one data source and visualize all geometries from the other data source plus the points they have in common.
- **Outer join**: Select this join type to visualize all geometries from both data sources.

Spatial joins support all join types in Tableau Prep. For more information on Join types, see [Join your data](https://help.tableau.com/current/prep/en-us/prep_combine.htm).

### Join spatial data

To create a spatial join, do the following:

1. Add at least two tables to the Flow pane that include spatial data, then select and drag the related table to the other table until the Join option displays. This creates a new Join step in the flow.
    
    ![The Tableau Prep flow canvas showing drag and drop to join data sources.](/tableau/current/en-us/prep/en-us/Img/prep_spatial_join_drag_drop.png)
2. In the Join step Settings tab, review the Applied Join Clauses. By default, Tableau Prep creates a join clause using the Intersects operator for matching geospatial fields. Edit the join clause by clicking on the fields or operator. Hover over the Intersects operator to see a visual tooltip about the join.
    
    ![Tableau Prep Applied Join Clauses drop-down options to edit a join clause.](/tableau/current/en-us/prep/en-us/Img/prep_spatial_join_clause_dropdown.png)
3. In the Join Types section, click in the ven diagram to change the join type.
4. In the Summary of Join Results section, see the number of fields included and excluded as a result of the join type and join conditions. In the Join Clauses pane, you can see the values in each field in the join clause. The values that don't meet the criteria for the join clause are displayed in red text. You can also click Preview in Desktop to test your results in Tableau.
    
    ![Tableau Prep Spatial Join summary results.](/tableau/current/en-us/prep/en-us/Img/prep_spatial_summary_join_results.png)
5. In the Join Clause Recommendations section, you can view and add any recommended join clause matches to the Applied Join Clauses list.