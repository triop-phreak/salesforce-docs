---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e93474701d0a59b4669052add988fb951252cfff4a4ea0c47e9978277a63bd55
title: Maps that Show Density or Trends
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/maps_howto_heatmap.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/maps_howto_heatmap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b051ec2ec20a86c0d47fa6c423ddd9bc306006b6f269b9fe648df2621b564912
description: Create density maps (heatmaps) that reveal concentration of overlapping marks.
---
[Skip to main content](#main-content)

# Create Heatmaps that Show Trends or Density in Tableau

You can create maps in Tableau that reveal patterns or relative concentrations that might otherwise be hidden due to overlapping marks on a map. One common map type for this is a density map, also called a heatmap. Tableau creates density maps by grouping overlaying marks and color-coding them based on the number of marks in the group.

Density maps help you identify locations with greater or fewer numbers of data points. They are most effective when working with a data set containing many data points where there’s substantial overlap between the marks on the map.

## Your data source

To create a density map, your data source should contain point geometry, latitude and longitude coordinates, or location names (if recognized as location names by Tableau).

Tableau can recognize location names and create a density map using the point locations assigned to Tableau geocoding locations, but density maps are most effective when the location data is very precise, such as location coordinates in a limited space. Density marks work best where the specific locations change continuously and smoothly across space, rather than values constrained to discrete locations like borough or neighborhood.

## Basic map building blocks:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col> <col></colgroup><tbody><tr><td><b>Columns shelf</b>:</td><td><i>Longitude</i> (continuous dimension, longitude geographic role assigned)</td></tr><tr><td><b>Rows shelf</b>:</td><td><i>Latitude</i> (continuous dimension, latitude geographic role assigned)</td></tr><tr><td><b>Detail:</b></td><td>One or more fields with many underlying data points</td></tr><tr><td><b>Mark type</b>:</td><td><i>Density</i></td></tr></tbody></table>

## Build the map view

You can choose Density from the mark type drop-down and Tableau will compute a density surface on your view. The density surface recomputes as you zoom or filter data on the remaining marks. When using Pages or a small multiples view, the Density is computed across the full domain of the data for comparative analysis.

To follow along with this example, download the [Create Heatmaps in Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/heatmap_taxi_howto/TaxiPickups) (click Download in the upper right hand corner), and open it in Tableau Desktop.

1. Open a new worksheet and connect to your data source.
    
    In the data source used in this example, the fields are named Pickup Latitude and Pickup Longitude. Ensure that the Pickup Latitude geographic role is assigned to your latitude field, an the Pickup Longitude geographic role is assigned to your longitude field.
    
    For more information, see [Assign a geographic role to a field](https://help.tableau.com/current/pro/desktop/en-us/maps_geographicroles.htm#AssignRole).
2. In the Data pane, select both Pickup Latitude and Pickup Longitude and drag them onto the canvas.
    
    The Latitude and Longitude fields are added to the Columns and Rows shelves, and a map view with one data point is created.
    
    ![One small blue data point on New York City. Map is zoomed out to show several East Coast states.](/tableau/current/en-us/public/desktop/en-us/Img/maps_density_avg.png)
3. Next, add distinct marks to the view. Right-click (Control-click on Mac) ID and drag it onto Detail on the Marks card. Because each pickup has its own ID, this action breaks up the marks and distinguishes one pickup from another on our map.
    
    There will be a warning letting you know that the field added may contain more than the recommended maximum of 1000. Select Add all members.
    
    ![A density map.](/tableau/current/en-us/public/desktop/en-us/Img/density_ID.png)
    
    The map view updates to show marks for every pickup location in your data source. Since every location is within Manhattan, the map will zoom to focus on Manhattan in New York City.
    
    **Note**: You might need to filter some data points from your view to create the level of zoom desired.
4. On the Marks card, change the mark type to density by selecting the drop-down menu to the right of Automatic and select Density.  
    ![Mark type dropdown showing an array of mark types, from automatic to specialized options like bar, line, area, and more,](/tableau/current/en-us/public/desktop/en-us/Img/marktypes_3.png)
5. Your basic density map is created.  
    ![Blue density map of taxi pickups in Manhattan.](/tableau/current/en-us/public/desktop/en-us/Img/maps_density_density.png)  
    You can see that midtown is the most popular area for taxi pickups, and you can adjust the focus further by using the zoom tool. Density will recompute as you zoom in or out.
    
    You can select an individual data point from anywhere in your density map. These marks have size (10 pixels) and color (blue) applied by default. Size and color are not adjustable for underlying marks.  
    ![A map of Manhattan displaying a heatmap of taxi pickups.](/tableau/current/en-us/public/desktop/en-us/Img/maps_density_identifyPoint.png)
    
    Zoom around the map to analyze your data. Selection, tooltips, labels, and hovering all work based on the marks in the zoom of the view. Density maps have no fixed or constant display and will always recompute as you zoom.

## Adjust the appearance  

You can adjust the color, intensity, and size of your marks to help you analyze the data on your density map.  

**Color**: Adjust the colors of your density map by selecting Color from the Marks card. Choose from ten density color palettes or any of the existing color palettes. The density color palettes are tailored for working on either light or dark base maps.

![Color palette dropdown showing Density color palettes.](/tableau/current/en-us/public/desktop/en-us/Img/maps_density_color.png)

**Note:** If your data source contains negative values, those values will also appear when a measure field is added to Color. Use a diverging color palette to make a clear distinction between positive and negative values.

Intensity: In the Color menu, use the Intensity slider to increase or decrease the vividness of your map. For example, increasing density lowers the "max heat" spots in your data, so that more appear.

In the following image, the low intensity map is set at 50%, and the high intensity map is set at 75%.  
![Two density maps side by side: one with low intensity and one with high intensity.](/tableau/current/en-us/public/desktop/en-us/Img/maps_density_intensity.png)  

**Size**: You can use the Size shelf to adjust the size of the density marks. Click the Size to show the size slider. Adjust the slider to increase or decrease the size of the marks group that makes your density map.