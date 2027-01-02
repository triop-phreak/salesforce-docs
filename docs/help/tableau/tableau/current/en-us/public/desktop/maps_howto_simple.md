---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4d2acd31f75c007f86b90fc7f83d9f6ec93d05add2b1584dd264673ec4b97e6
title: Build a Simple Map
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d03e561959d2e61a50a8a75da1663d68a6cb90101c1540cf61b22ec0a46d7d69
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Build a Simple Map

You can build several different types of maps for your geographic analysis in Tableau. If you're new to maps, or simply want to take advantage of the built in mapping capabilities that Tableau provides, you can create a simple point or filled (polygon) map similar to the examples below.

**Prerequisites**: To build a simple map, your data source must contain location data (for example, location names or latitude and longitude coordinates). If your data source doesn't contain location data, see the [Map Data](https://help.tableau.com/current/public/desktop/en-us/maps_data.htm) section for ways you can connect to location data.

<table>
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/maps_simple6.png" alt="A point map of the United States with sales data by state encoded in the Mark size.">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/en-us/Img/maps_simple5.png" alt="A simple filled map of the United States.">
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                        </tr>
                    </tbody>
                </table>

This topic illustrates how to create a simple map using an example. To follow along with the example below, open Tableau Desktop and connect to the **Sample-Superstore** data source, which comes with Tableau.

## Build a simple point map

1. Navigate to a worksheet.
2. In the **Data** pane, open the Location folder and double-click State.
    
    A map view is automatically created because the State field is a geographic field. To learn more about geographic fields and how to create them, see [Assign a geographic role to a field](https://help.tableau.com/current/public/desktop/en-us/maps_geographicroles.htm#AssignRole).
    
    ![A simple point map.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple1.png)
3. From the Orders table in the Data pane, drag **Sales** to **Size** on the Marks card.
    
    The data points on the map update to show the amount of sales proportionally.
    
    ![A point map of the United States with sales data by state encoded in the Mark size.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple2.png)
4. Select **Maps** > **Background Layers**.
5. In the Background pane, click the Style drop-down and select Normal.
6. Under Background Map Layers, clear Country/Region Names. The background map updates with the new settings.  
    ![A point map of the United States with sales data by state encoded in the Mark size and the Background Layer pane showing.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple7.png)

## Build a simple filled (polygon) map

1. Navigate to a new worksheet.
2. In the **Data** pane, open the Location folder and double-click **State**.
    
    A map view is automatically created.
    
    ![A simple point map.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple1.png)
3. On the Marks card, click the Mark Type drop-down and select **Map**.
    
    ![The Marks type dropdown menu.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple3.png)
    
    The map view updates to a filled (polygon) map.
    
    ![A map of the United States, delineating state boundaries.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple4.png)
4. From the Orders table in the Data pane, drag **Sales** to **Color** on the Marks card.
    
    The polygons on the map update to show the amount of sales using color.
    
    ![A simple filled map of the United States.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple5.png)

## Build a heatmap (density map)

Heatmaps, also known as Density Maps, help you identify locations with greater or fewer numbers of data points. Heatmaps are most effective when working with a data set containing many data points where there is substantial overlap between the marks on the map.

To learn more about Heatmaps and find out how to create and customize them, see [Create Heatmaps that Show Trends or Density in Tableau](https://help.tableau.com/current/public/desktop/en-us/maps_howto_heatmap.htm).

To follow along with this example, download the [heatmap\_taxi\_howto example workbook.](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/en-us/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag) (Click Download in the upper right hand corner) and open it in Tableau Desktop.

1. Navigate to a new worksheet.
2. From the Data pane, drag both Pickup Latitude and Pickup Longitude onto the canvas.

A map view is automatically created.  
![A map of New York City with a single blue dot representing a taxi pickup location.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple10.png)

Note: Because Tableau is averaging the latitude and longitude of the data, there is only one mark on the canvas. This will update when you add a measure.

1. Drag a measure field, such as ID, to Detail on the Marks card.
2. On the Marks card, click the Mark Type drop-down and select Density.  
    ![The Marks type dropdown menu.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple3.png)

The marks update on the map to show the concentration of taxi pickups per location. The

darker colors indicate locations with more pickups, and the lighter colors indicate locations with fewer pickups.  
![A density map of taxi pickups in New York City.](/tableau/current/en-us/public/desktop/en-us/Img/maps_simple9.png)

## See also:

[Mapping Concepts in Tableau](https://help.tableau.com/current/public/desktop/en-us/maps_build.htm)

[Build Maps in Tableau](https://help.tableau.com/current/public/desktop/en-us/maps_build2.htm)

[Customize How Your Map Looks](https://help.tableau.com/current/public/desktop/en-us/maps_options.htm)