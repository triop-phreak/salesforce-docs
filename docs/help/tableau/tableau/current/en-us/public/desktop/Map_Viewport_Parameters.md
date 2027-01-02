---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07b9a087c01c2102b2691d214a63c856e6f3ef1dffc1286dba55e2edb2d92954
title: Map Viewport Parameters
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9137ec49b9917985b36224dd2e71a797df69c37f11c1dc4364ed153c09bd391
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Map Viewport Parameters

## What is a map viewport?

A map viewport in Tableau is the area of the map that is currently visible. Each instance of a map, whether on a worksheet or a dashboard, has its own viewport. Think of a viewport as a window that can vary in size and shape, allowing you to see different portions of the map. For example, you can view a map zoomed in on a specific region, or you can view it zoomed out to show a larger amount of geography. It's the same map, but the area that you can see is different.

Map viewport zoomed in on a specific region.  
  
![Map Viewport zoomed in on Washington State.](/tableau/current/en-us/public/desktop/en-us/Img/Map_Viewport_zoomed_in.png)

Map viewport zoomed out to show a larger amount of geographic information.  
  
![Map viewport zoomed out to show the United States, Canada, and part of South America.](/tableau/current/en-us/public/desktop/en-us/Img/map_viewport_zoomed_out.png)

By understanding and using dynamic map viewport parameters, you can create more engaging and interactive map visualizations in Tableau.

## Why use dynamic map viewport parameters?

You can use ‌dynamic map viewport parameters in Tableau to set a spatial data value parameter to the rectangle that is your map viewport. This parameter updates automatically with every zoom and pan action on the map, not just when the workbook is opened. The viewport will also work when you use the map search functionality. This feature enables you to create more interactive and responsive map visualizations.

Here are some ways you can use dynamic map viewport parameters:

**Filter point**s: Use the [Intersects calculation](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_spatial.htm#intersects) to filter points that intersect with the current map viewport.

**Adjust mark sizes**: Use the [Area calculation](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_spatial.htm#area) to adjust mark sizes based on the size of your viewport.

**Create new map polygons**: Use [spatial operators](https://help.tableau.com/current/pro/desktop/en-us/spatial_parameters.htm#spatial-operators) to compare different map polygons, generating new polygons based on the current viewport.

**Visualize the parameter directly**: You can visualize the parameter by using it in a calculation to see the current viewport.

**Sync multiple maps**: Select one map as your viewport and use the viewport to filter the data of the other map. This makes sure that the second map updates based on the area shown in the first map.

In this image, one map is used as the viewport parameter. If you zoom and pan on the NY Subway map, the changes happen to the NY Schools map at the same time.  
  
![Two maps on a dashboard. One showing NY Schools and the other showing NY Subway. They are zoomed into the same level, and as the map viewport has synced the maps, when you use the map viewport parameter on one, the other pans and zooms too.](/tableau/current/en-us/public/desktop/en-us/Img/Map_Viewport_Parameter_sync_maps.png)

## How do you create a dynamic map viewport parameter?

1. In the Data pane, select the dropdown arrow in the upper right corner and select Create Parameter.
2. In the Create Parameter dialog box, name your parameter.
3. Set the data type to Spatial.
4. Set the Allowable values to All.
    
    Note: List is not compatible with dynamic map viewport parameters
5. Under Dynamic value, expand the Map Viewport menu and select the map that you'd like to use as a viewport.  
      
    ![Create a parameter dialog with options for data type set to spatial and allowable values set to all. The Dynamic value menu is expanded to show map viewports.](/tableau/current/en-us/public/desktop/en-us/Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> Tip: If you don't see the map that you'd like to use, go to the worksheet to initialize the viewport. Then, you can reopen the parameter dialog and you will see your map viewport listed.

Avoid setting the parameter value through a control or action. Parameter values change with every zoom and pan on the map. Any value set through controls or actions will be overwritten with the map viewport value.

To learn more about creating parameters and showing a parameter control on a viz, see [Create Parameters](https://help.tableau.com/current/pro/desktop/en-us/parameters_create.htm).

To learn more about spatial parameters and operators, see [Spatial Parameters and Operators.](https://help.tableau.com/current/pro/desktop/en-us/spatial_parameters.htm)