---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ece5949c05868ef5d8ee5ac4333177f5a2f1324affca4c79b1a0f836e53e641
title: Spatial Parameters and Operators
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3aa3490b9db0405a4ae47319b56453e978e76172eaff3d1a896b0f43faf192ae
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Skip to main content](#main-content)

# Spatial Parameters and Operators

## Spatial parameters

You can create a spatial parameter to use in calculations from spatial data. You can load spatial parameters from a data source, or you can use well-known text (WKT) to create spatial parameters in Tableau. A spatial parameter can be a point, polygon, multipolygon, line, or a homogenous collection of these types. Use spatial parameters the same way you use other parameters in Tableau, such as parameter controls, parameter actions, and dynamic values.

As of Tableau 25.2, you can use a dynamic map viewport parameter to set a spatial data value parameter to the rectangle that is your map viewport. This feature enables you to create more interactive and responsive map visualizations. To learn more, see [Map Viewport Parameters.](https://help.tableau.com/current/pro/desktop/en-us/Map_Viewport_Parameters.htm)

**Note:** Spatial parameters can only be created with fields from spatial data, such as latitude and longitude coordinates. They can’t be created with text string fields. For example, a country field is a text string that has a geographic role applied, but it’s still a text string.

### Create a spatial parameter

To create a parameter from the Data pane:

1. Click the dropdown arrow in the upper right corner and select Create Parameter.
    
    Alternatively, you can right-click a field and select Create Parameter.  
      
    ![Dialog box to create a parameter.](/tableau/current/en-us/public/desktop/en-us/Img/parameter_create.png)
2. In the Create Parameter dialog box, name your spatial parameter.
3. Open the Data Type dropdown, and select Spatial.  
      
    ![Data type dropdown in dialog to create a parameter with Spatial type highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/spatialtype_parameter.png)
4. Under Allowable Values, select All or List.  
    Select List to populate the values by using WKT or from a field. For List domain parameters, we recommend that you use an alias when naming your parameter. For example, instead of naming your spatial parameter POINT(–73.9856 40.7484079), name it Empire State Building. The use of an alias is only available for List domain parameters.
5. Open the dropdown menu next to Add values from and select a field. You can also type the WKT values directly into the grid.
6. Select OK.

The spatial parameter appears at the bottom of the Data pane under the Parameters section.

### Visualize your spatial parameter

To visualize the spatial parameter, use the parameter in a calculation.

1. Select Analysis > Create Calculated Field.
2. In the Calculation Editor that opens, name your calculated field.
3. In the Calculation Editor, drag your parameter and drop it in the formula.
4. Select OK.

The new calculated field is added to the Data pane. It has an = in front of the data type icon to show it’s a calculated field. You can now visualize your parameter by dropping onto a map layer or double-clicking the pill.

You can change the parameter values by using a parameter control, a parameter action, or a dynamic parameter.

### Show a spatial parameter control on the viz

A parameter control is a worksheet card that modifies the parameter's value. They’re similar to filter cards in that they contain controls that modify the view.

To show the spatial parameter control, right-click (Control-click on Mac) the parameter in the Data pane and select Show Parameter.  
  
![Parameter context menu with option to Show Parameter highlighted.](/tableau/current/en-us/public/desktop/en-us/Img/parameter_save.png)  

The spatial parameter control can be used in several different ways. As a type-in control, you can type in WKT to set your parameter value, or you can type in ‌the parameter’s alias. You can also use list or dropdown controls to view your spatial parameter.

To learn more about parameters and how to use them, see [Create Parameters](https://help.tableau.com/current/pro/desktop/en-us/parameters_create.htm).

## Spatial operators

Starting in Tableau version 24.3, you can use spatial operators in a calculation.

To learn more about calculated fields and how to use them, see [Create a Simple Calculated Field in Tableau](https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_formulas.htm).

### Create a calculated field using a spatial operator

1. In a worksheet in Tableau, select Analysis > Create Calculated Field.
2. In the Calculation Editor that opens, name your calculated field.
3. In the Calculation Editor, use a spatial operator in the formula.
    
    For example: UNION(\[Geometry\])
4. Select OK.

The new calculated field is added to the Data pane with an ![Equals sign and globe icon to indicate a spatial calculated field.](/tableau/current/en-us/public/desktop/en-us/Img/spatialcalculatedfieldlogo_28x15.png)icon preceding the data type icon, signifying it's a calculated field used with a spatial operator.

### Spatial operators available in Tableau

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0">
                    <colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definition</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Computes the portions of regions remaining when all regions in the second argument are carved out of the first argument in areas that overlap. Discards regions from the second argument in areas that don't overlap.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Example</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/spatialoperator_difference.png" alt="Venn Diagram with only the left side filled and not the middle, next to two geographic areas showing only the difference between the two.">
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0">
                    <colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definition</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Computes and returns the portions of regions in the second argument that overlap regions in the first argument.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Example</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/spatialoperator_intersection.png" alt="">
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0">
                    <colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definition</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Computes any portions of regions from the second argument that overlap regions in the first argument and discards from both. Returns the remaining portions of regions from both arguments.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Example</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/spatialoperator_symdifference.png" alt="Venn Diagram with middle portion discarded next to a map of two sets of spatial data with overlapping area discarded.">
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0">
                    <colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operator</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definition</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p><strong>Monadic union (one parameter)
</strong>
                                </p>
                                <p>Syntax: <code>Union (Spatial)</code></p>
                                <ul>
                                    <li>
                                        <p>
Points and linestrings: Returns the original input.
</p>
                                    </li>
                                    <li>
                                        <p>Polygons: Computes the spatial union, dissolving all the distinct polygons in a multipolygon into larger polygons wherever they overlap. Returns a multipolygon (which sometimes consists of one polygon).
</p>
                                    </li>
                                </ul>
                                <p><strong>Dyadic union (two parameters)
</strong>
                                </p>
                                <p>Syntax: <code>Union (Spatial, Spatial)
</code></p>
                                <ul>
                                    <li>
                                        <p>Points and linestrings: Combines all elements of each type from both parameters.
</p>
                                    </li>
                                    <li>
                                        <p>Polygons: Performs the spatial union, dissolving all polygons from both parameters into larger polygons wherever they overlap. Returns a multipolygon (which sometimes consists of one polygon).</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Example</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                <p>
                                    <img src="https://help.tableau.com/current/public/desktop/en-us/Img/spatialoperator_union.png" alt="A map of Washington state with all cities indicated by their own polygon next to an outline of Washington state after the union spatial operator was used in a calculated field.">
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>