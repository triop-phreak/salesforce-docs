---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e45ac7f066711bfd9acd5f8a46de4ab9cacc61b7af505a32aa5bece76def39a
title: Create Maps that Show Ratio or Aggregated Data in Tableau
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11186d8cfacd22cb3c59b057b8a8ff8af2c6ba7815b4f185a678e97844d99fcf
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Create Maps that Show Ratio or Aggregated Data in Tableau

You can create maps in Tableau Desktop that show ratio or aggregated data, similar to the example below. These types of maps are called choropleth maps, or filled maps.

Choropleth maps are best for showing ratio or aggregated data for polygons. These polygons can be counties, regions, states, or any area or region that can be geocoded in Tableau. They can even be custom territories created in Tableau. For more information, see [Create Territories on a Map](https://help.tableau.com/current/pro/desktop/en-gb/maps_custom_territories.htm).

![choropleth map](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps1.png)

Note: When using aggregated data, be careful when using counts. Counts are often related to size or population for regions. For example, you are likely to have a higher count for sales in regions with a higher count of people.

This topic illustrates how to create a choropleth map using an example. Follow the example in this topic to learn how to set up your data source and build the view for a choropleth map.

## Your data source

To create a choropleth map, your data source should include the following types of information:

- Quantitative or qualitative values.
- Location names (if recognised by Tableau), or custom polygons. For more information, see [Create Tableau Maps from Spatial Files](https://help.tableau.com/current/pro/desktop/en-gb/maps_shapefiles.htm).

The following table is a snippet of the countyObesity + (Obesity\_State\_County) data source, which is included in the [Create Choropleth Maps in Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) on Tableau Public. It contains columns for State, County, and Obesity Percent - 2012.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>State</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>County</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Obesity Percent - 2012</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Autauga County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30.9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Baldwin County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26.7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Barbour County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bibb County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Blount County</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alabama</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bullock County</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44.5000</td></tr></tbody></table>

## Basic map building blocks:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Columns shelf</b>:</td><td><i>Longitude</i> (continuous measure, longitude geographic role assigned)</td></tr><tr><td><b>Rows shelf</b>:</td><td><i>Latitude</i> (continuous measure, latitude geographic role assigned)</td></tr><tr><td><b>Detail</b>:</td><td>One or more <i>geographic units</i> (dimensions with geographic roles assigned)</td></tr><tr><td><b>Colour</b>:</td><td><i>Measure</i> or <i>dimension</i></td></tr><tr><td><b>Mark type</b>:</td><td><i>Automatic</i> or <i>Map</i></td></tr></tbody></table>

## Build the map view

To follow along with this example, download the [Create Choropleth Maps in Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) from Tableau Public, and open it in Tableau Desktop.

1. Open a new worksheet.
2. In the **Data** pane, under the State, County folder, double-click **State**.
    
    State is added to Detail on the Marks card and Longitude and Latitude are added to the Columns and Rows shelves. A map view is created with a data point for each state in your data source.
3. In the map view, select the **Alaska** and **Hawaii** data points, and then click Exclude on the tooltip that appears.  
      
    ![A closeup of a data point on a choropleth map of the United States for the state of Alaska, with the options to Keep Only or Exclude shown.](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps2.png)
4. On the Marks card, click the plus icon on the **State** field to drill down to the County level of detail.
    
    There is now a data point for every county in your data source.
5. From the Data pane, under the countyObesity$ folder, drag **Percent-2012** to Colour on the Marks card.
    
    The map view changes to a filled map mark type and the polygons are coloured green. Note that the default aggregation for the Percent-2012 measure is SUM by default.  
      
    ![A choropleth map of the United States with counties shaded by a percentage of sum value.](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps3.png)
6. On the Marks card, right-click the **Percent-2012** field and select Attribute.
    
    Since the data in this field is already a percentage, it does not make sense to aggregate it as a sum.
7. On the Marks card, click Colour and select Edit Colours.  
      
    ![Marks card with settings for colour, size, label and effects for marks.](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps4.png)
8. In the Edit Colour dialog box, click the colour drop-down, select Orange, and then click OK.
9. On the Marks card, click Colour and then, under Effects, click the **Border** drop-down and select None.  
      
    ![Marks card with the border colour options shown.](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps5.png)

Your choropleth map is now complete. There is an obesity percentage for each polygon (county) on the map view.  
![A choropleth map of the United States with counties shaded by a percentage of attribute value.](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps6.png)

### Add additional spatial context

You can add additional spatial context, such as state boundaries, by adding another layer to your map.

1. From the Data pane, drag State to the worksheet and drop it on to Add a Marks Layer.  
      
    ![State dimension dropped on to Add a Marks Layer.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_choropleth_layer.png)  
    Now you can see two layers on your Marks card: State and Country.
2. From the State layer on your Marks card, set the mark type to Map.
3. Click Colour, and then drag the opacity percentage from 80% to 0%.  
      
    ![Choropleth map of the United States.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_choropleth_layer_color.png)

Your map updates to show state boundaries for additional context over the county data.

### Note about colour distribution

The distribution you specify for the colour of the polygons highly affects how people interpret your data. For example, the map you created in the [Build the map view](#Build) section used the Tableau default colour distribution. Colour was distributed evenly across all values. The map view looked like this:  
  
![A choropleth map of the United States.](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps8.png)  

However, if you decide to distribute the values across five colours (stepped colour, in Tableau), the map view might look like this:  
  
![A choropleth map of the United States.](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps8.png)  

Or maybe you want to see quartiles. If you use percentiles in your data and then use stepped colours for four steps, each step will have 25% of the data and might look like this:  
  
![A choropleth map of the United States.](/tableau/current/en-gb/pro/desktop/en-gb/Img/choropleth_maps9.png)  

Notice how the high obesity rates in the South are more visible when you use quartiles?

The colour distribution you choose depends on the information you're trying to show.

For example, if you wanted to show that obesity rates are higher in the South, you might choose the quartile example. However, if you want to show that obesity rates are high in the United States in general, you might choose the first example, which distributed colour evenly. Neither map is right or wrong; they just tell different stories.

### Note about level of detail

The level of detail you specify in a choropleth map determines the patterns you want to see in the data. If you want to see a simplified pattern, consider aggregating up to a higher level of detail. If you want to dig in to find smaller trends, consider aggregating down to a lower level of detail.

For example, the map view you created in the [Build the map view](#Build) section was aggregated at the County level of detail. The county level of detail was the lowest level of detail in the data source. If It's appropriate for your dataset, you could aggregate to a higher level of detail, such as state.

## See also:

[Mapping Concepts in Tableau](https://help.tableau.com/current/pro/desktop/en-gb/maps_build.htm)

[Assign Geographic Roles](https://help.tableau.com/current/pro/desktop/en-gb/maps_geographicroles.htm)

[Create Maps that Show Quantitative Values in Tableau](https://help.tableau.com/current/pro/desktop/en-gb/maps_howto_symbol.htm)

[Create Territories on a Map](https://help.tableau.com/current/pro/desktop/en-gb/maps_custom_territories.htm)