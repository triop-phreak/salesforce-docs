---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d78a7bea90fb526190a1fbebd22bfae046b2f435c72d5576d7270391737ae01
title: Spatial Functions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/functions_functions_spatial.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/functions_functions_spatial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d72fb37963fd3ba95fc7611d2927c10ca3ecb53091adb64a362e1f2348c0b4ea
description: Reference for spatial functions such as BUFFER, DISTANCE, and INTERSECTS.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Spatial Functions

Spatial functions allow you to perform advanced spatial analysis and combine spatial files with data in other formats like text files or spreadsheets. For example, you might have a spatial file of city council districts, and a text file containing latitude and longitude coordinates of reported potholes. You can use a spatial calculation when creating your data source to join these files and analyze which district takes the longest to repair potholes.

You can also create a line that connects two data points for origin-destination maps. For example, you might have a spreadsheet of public transportation data that tells you where commuters began and ended their trips. You can use a spatial calculation to see what paths commuters are taking.

## Spatial functions available in Tableau

### AREA

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>AREA(Spatial Polygon, 'units')</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Number</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Returns the total surface area of a <code>&lt;spatial polygon&gt;</code>.</td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p>Supported unit names (must be in quotation marks in the calculation, such as <code>'miles'</code>):
                        </p><ul><li><i>meters</i>: meters, metres, m</li><li><i>kilometers</i>: kilometers, kilometres, km</li><li><i>miles</i>: miles, mi</li><li><i>feet</i>: feet, ft</li></ul><p></p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### BUFFER

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>BUFFER(Spatial point, distance, 'units')</code>
                                <p><code>BUFFER(Spatial linestring, distance, 'units')</code>
                                </p>
                                <p><code>BUFFER(Spatial polygon, distance, 'units')</code>
                                </p>
                                <ul>
                                    <li><i>meters</i>: meters, metres, m</li>
                                    <li><i>kilometers</i>: kilometers, kilometres, km</li>
                                    <li><i>miles</i>: miles, mi</li>
                                    <li><i>feet</i>: feet, ft</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Geometry</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>
                                <p>For spatial points, returns a polygon shape centered over a <code>&lt;spatial point&gt;</code>, with a radius determined by the <code>&lt;distance&gt;</code> and <code>&lt;unit&gt;</code> values.</p>
                                <p>For linestrings, computes the polygons formed by including all points within the radius distance from the linestring.</p>
                                <p>For polygons, calculates a polygon that is either an inset (negative distance) or outset (positive distance) of each given polygon.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p>Supported unit names (must be in quotation marks in the calculation, such as <code>'miles'</code>):
                        </p>
                                <ul>
                                    <li><i>meters</i>: meters, metres, m</li>
                                    <li><i>kilometers</i>: kilometers, kilometres, km</li>
                                    <li><i>miles</i>: miles, mi                           </li>
                                    <li><i>feet</i>: feet, ft</li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>DIFFERENCE(Spatial, Spatial)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Spatial Polygon</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Computes the portions of regions remaining when all regions in the second argument are carved out of the first argument in areas that overlap. Discards regions from the second argument in areas that don't overlap.</td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p>Supports spatial polygons and multipolygons, not spatial points or lines.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### DISTANCE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Number</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Returns the distance measurement between two points in the specified <code>&lt;unit&gt;</code>. </td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p>Supported unit names (must be in quotation marks in the calculation, such as <code>'miles'</code>):
                        </p>
                                <ul>
                                    <li><i>meters</i>: meters, metres, m</li>
                                    <li><i>kilometers</i>: kilometers, kilometres, km</li>
                                    <li><i>miles</i>: miles, mi</li>
                                    <li><i>feet</i>: feet, ft</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td>Database limitations</td>
                            <td>This function can only be created with a live connection but will continue to work if the data source is converted to an extract.</td>
                        </tr>
                    </tbody>
                </table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>Syntax</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>Output</td><td>Polygon</td></tr><tr><td>Definition</td><td>Computes and returns the portions of regions in the second argument that overlap regions in the first argument.</td></tr><tr><td>Example</td><td><tt>INTERSECTION (Spatial Polygon1, Spatial Polygon2)</tt></td></tr><tr><td>Notes</td><td>Supports spatial polygons and multipolygons, not spatial points or lines.</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"> <col></colgroup><tbody><tr><td>Syntax</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>Output</td><td>Boolean</td></tr><tr><td>Definition</td><td>Returns true or false indicating if two geometries overlap in space.</td></tr><tr><td>Notes</td><td>Supported combinations: point/polygon, line/polygon, and polygon/polygon.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>LENGTH(geometry, 'units')</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Number</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Returns the geodetic path length of the line string or strings in the <code>&lt;geometry&gt;</code> using the given <code>&lt;units&gt;</code>. </td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>The result is <code>&lt;NaN&gt;</code> if the geometry argument has no linestrings, though other elements are permitted. </td>
                        </tr>
                    </tbody>
                </table>

### MAKELINE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Geometry (line)</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Generates a line mark between two points</td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>Useful for building origin-destination maps.</td>
                        </tr>
                    </tbody>
                </table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>MAKEPOINT(latitude, longitude, [SRID])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Geometry (point)</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>
                                <p>Converts data from <code>&lt;latitude&gt;</code> and <code>&lt;longitude&gt;</code> columns into spatial objects.</p>
                                <p>If the optional <code>&lt;SRID&gt;</code> argument is added, the inputs can be other projected geographic coordinates. </p>
                            </td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre>
                            </td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p><code>MAKEPOINT</code> can't use the automatically generated latitude and longitude fields. The data source must contain the  coordinates natively. </p>
                                <p><code>SRID</code> is a spatial reference identifier that uses <a href="https://epsg.io/" target="_blank">ESPG reference system codes</a> to specify coordinate systems. If <code>SRID</code> is not specified, WGS84 is assumed and parameters are treated as latitude/longitude in degrees.</p>
                                <p>You can use <code>MAKEPOINT</code> to spatially-enable a data source so that it can be joined with a spatial file using a spatial join. For more information, see <a href="https://help.tableau.com/current/public/desktop/en-us/maps_spatial_join.htm" class="xref">Join Spatial Files in Tableau </a>.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>NO_CUTOUTS (spatial)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Corrected spatial polygon</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Returns a corrected spatial polygon if a flat-earth interpretation requires polygon inversions; otherwise, returns the original.</td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p>Spatial file formats like Keyhole Markup Language (.kml) require polygon boundaries to follow a specific coordinate direction. If a data set draws boundaries in reverse, Tableau interprets the exterior space as the shape. <code>NO_CUTOUTS</code> reorders these coordinates to restore the correct layout.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### OUTLINE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>OUTLINE(spatial polygon)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Geometry</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Converts a polygon geometry into linestrings. </td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p>Useful for creating a separate layer for an outline that can be styled differently than the fill.</p>
                                <p>Supports polygons within multipolygons.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>PARSE_WKT (String)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Spatial (Geography)</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Converts a text string field containing well-known text (WKT) representations of geographic entities (such as points, linestrings, or polygons) into a spatial value.
</td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p>Coordinates are assumed to use WGS-84 latitude and longitude.
For more information about WKT, see <a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">Well-Known Text Representation of Geometry</a>.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>SHAPETYPE(geometry)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>String</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Returns a string describing the structure of the spatial <code>&lt;geometry&gt;</code>, such as Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed, and unsupported.</td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre>
                            </td>
                        </tr>
                    </tbody>
                </table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>SYMDIFFERENCE(spatial, spatial)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Geometry</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Computes any portions of regions from the second argument that overlap regions in the first argument and discards from both. Returns the remaining portions of regions from both arguments.</td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td>
                                <p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### UNION

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>UNION(spatial 1, [spatial 2])</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Geometry</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Combines spatial geometries by dissolving adjacent or overlapping boundaries into a single spatial geometry.</td>
                        </tr>
                        <tr>
                            <td>Notes</td>
                            <td>
                                <p>When used with one argument (<code>UNION(spatial)</code>), <code>UNION </code>acts as an aggregate function that merges all spatial objects in a field across rows.</p>
                                <p>When used with two arguments (<code>UNION(spatial1, spatial2)</code>), <code>UNION </code>merges two distinct spatial fields or geometries.</p>
                                <p>For points and linestrings, <code>UNION </code>combines all elements into a single collection. For polygons, overlapping or touching shapes dissolve into a single polygon or multipolygon.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

### VALIDATE

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>Syntax</td>
                            <td><code>VALIDATE(spatial geometry)</code>
                            </td>
                        </tr>
                        <tr>
                            <td>Output</td>
                            <td>Geometry</td>
                        </tr>
                        <tr>
                            <td>Definition</td>
                            <td>Confirms topological correctness of the geometry in your spatial value. If the value cannot be used for analysis due to problems such as a polygon’s perimeter intersecting itself, then the result will be a null. If the geometry is correct, the result will be the original geometry.</td>
                        </tr>
                        <tr>
                            <td>Example</td>
                            <td>
                                <p><code>UNION(VALIDATE([Geometry]))</code>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Use a spatial calculation

### Create a spatial data source using MAKEPOINT

You can use MAKEPOINT to spatially-enable a data source so that it can be joined with a spatial file using a spatial join. To use MAKEPOINT, your data must contain latitude and longitude coordinates.

1. Open Tableau and connect to a spatial data source.
2. Under Connections, click Add to add a second, non-spatial data source.
    
    The two data sources are added to the canvas.
    
    > [!TIP]
    > 
    > Tip: To get the Join dialog box to appear, double-click (control click on Mac) a data source on the canvas.
3. Drag the non-spatial data source onto the Join dialog box.
4. Click the Join icon.
5. In the Join dialog box that appears, do the following:
    - Select a join type.
    - Under Data Source, select a spatial field from your spatial file to join by. Spatial fields have a globe icon next to them.
6. For the non-spatial data source, select Create Join Calculation as the join clause.  
    ![The join dialog box with option to Create Join Calculation.](/tableau/current/en-us/public/desktop/en-us/Img/maps_spatialcalcs_csvspatial.png)
    
    The calculation should look something like this:
    
    `MAKEPOINT(Latitude,Longitude)`
7. Seleck OK.
8. Select the Intersects join clause operator to create a data source for spatial analysis.
9. When finished, close the Join dialog box.

For more information on spatial joins, see [Join Spatial Files in Tableau](https://help.tableau.com/current/public/desktop/en-us/maps_spatial_join.htm) .

### Create a visualization using MAKELINE

In Tableau Desktop, download the Flight Path workbook from Tableau Public, [available here](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link).

1. Navigate to a new worksheet.
2. Select Analysis > Create Calculated Field.
3. In the calculation that opens, do the following:

- Name the calculated field Flight Paths
- Enter the following formula

`MAKELINE(MAKEPOINT([Lat],[Lng]),MAKEPOINT([Dest Lat],[Dest Lng]))`

This formula takes latitude and longitude coordinates from your origin and destination cities and turns them into geographic points for spatial analysis. Those coordinates are used to build to two-point lines between origin and destination.

7. When finished, click OK.

The new calculated field appears under Dimensions in the Data pane. Just like your other fields, you can use it in one or more visualizations.

9. From the Data pane, double-click Flight Paths to add it to your visualization, which should automatically render as a map.

![A map illustrating flight routes within the United States and Mexico.](/tableau/current/en-us/public/desktop/en-us/Img/maps_spatialcalcs_flight.png)

The calculation automatically produces curved geodesic lines when the lines span longer expanses of the globe.

### Visualize an area with BUFFER

In Tableau Desktop, download the Flight Path workbook from Tableau Public, [available here](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link).

1. Navigate to a new worksheet.
2. Right-click the Data pane and select Create Parameter.
3. In the Parameter dialog that opens, set the options below:
    
    - Name the parameter Buffer Distance
    - Set the Data Type to Integer
    - Set Allowable values to Range
    - Set the Minimum range to 100, the Maximum range to 1000, and the step size to 100.
    
    ![Create Parameter dialog box with the name set to buffer distance, data type set to integer, allowable values set to range, minimum range set to 100, maximum range set to 1000, and step size set to 100.](/tableau/current/en-us/public/desktop/en-us/Img/map_buffer_2.png)
4. When finished, click OK.

This parameter allows us to customize the radius of our buffer, ranging from 100 to 1000 miles. Right-click the parameter and select Show Parameter.

6. Select Analysis > Create Calculated Field.
7. In the calculation that opens, do the following:

- Name the calculated field Buffer
- Enter the following formula

`BUFFER(MAKEPOINT([Dest Lat],[Dest Lng]),[Buffer Distance],"miles")`

The BUFFER calculation takes point spatial data and converts it into shapes with a radius in miles determined by the Buffer Distance parameter.

Note: Because BUFFER can only be used with point spatial data, we're converting the latitude and longitude data into a point with Makepoint, as demonstrated in the previous example.

12. When finished, click OK.

The new calculated field appears in the Data pane. Just like your other fields, you can use it in one or more visualizations.

14. From the Data pane, double-click Buffer to add it to your visualization, which should automatically render as a map.
15. Drag Destination to the Color panel on the Marks card to complete the visualization.

![Buffer map with map type marks.](/tableau/current/en-us/public/desktop/en-us/Img/map_buffer_1.png)

**Note:** If your view does not look like the image above, make sure that the Mark type is set to Map and not Circle. For more information on Marks type, see [Change the Type of Mark in the View](https://help.tableau.com/current/public/desktop/en-us/viewparts_marks_marktypes.htm).