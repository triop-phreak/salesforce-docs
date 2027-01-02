---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70919199f35978eadc1b4cf8065ce703f3e962cfc13aabbbb228b944e660b56e
title: Create Maps that Show Quantitative Values in Tableau
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9584568c44cfda9c02d9ab5bf82c992e255262aa4871c4dc281334618678ea74
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Create Maps that Show Quantitative Values in Tableau

You can create maps in Tableau Desktop that show quantitative values. These types of maps are called proportional symbol maps.

Proportional symbol maps are great for showing quantitative values for individual locations. They can show one or two quantitative values per location (one value encoded with size, and, if necessary, another encoded with colour). For example, you can plot earthquakes recorded between 1981 to 2014 around the world, and size them by magnitude. You can also colour the data points by magnitude for additional visual detail.

![A map that displays earthquake epicentres and plate boundaries.](/tableau/current/en-gb/public/desktop/en-gb/Img/maps_symbol6.png)

This topic illustrates how to create a proportional symbol map using an example. Follow the example to learn how to set up your data source and build the view for a proportional symbol map.

## Your data source

To create a proportional symbol map, your data source should include the following types of information:

- Quantitative values
- Latitude and Longitude coordinates or location names (if recognised by Tableau)

It's also recommended that your data contain a large variation of values; otherwise, your symbols will appear approximately the same size in the view.

The following table is a snippet of the Earthquake data source, which is included in the [Create Proportional Symbol Maps in Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) on Tableau Public. It contains columns for earthquake magnitude and magnitude to the power of ten, and columns for latitude and longitude vales. It also contains a column for the date and earthquake ID for added clarity and organisation.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Earthquake Date Time</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17,488,747.04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35.570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">02/01/1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25,329,516.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9.854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">03/01/1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,492,506.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1.548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126.305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">04/01/1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3,405,062.89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29.272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">05/01/1973</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,259,913.22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0.683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80.018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">06/01/1973</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4.90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7,979,226.63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22.354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69.310</td></tr></tbody></table>

## Basic map building blocks:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Columns shelf</b>:</td><td><i>Longitude</i> (continuous measure, longitude geographic role assigned)</td></tr><tr><td><b>Rows shelf</b>:</td><td><i>Latitude</i> (continuous measure, latitude geographic role assigned)</td></tr><tr><td><b>Detail</b>:</td><td>One or more dimension fields</td></tr><tr><td><b>Size</b>:</td><td>A measure field (aggregated)</td></tr><tr><td><b>Mark type</b>:</td><td><i>Automatic</i></td></tr></tbody></table>

## Build the map view

To follow along with this example, download the [Create Proportional Symbol Maps in Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) from Tableau Public, and open it in Tableau Desktop.

1. Open a new worksheet.
2. In the Data pane, double-click **Latitude** and **Longitude**.
    
    Latitude is added to the Rows shelf, and Longitude is added to the Columns shelf. A map view with one data point is created.
3. From the Data pane, drag **ID** to Detail on the Marks card. If a warning dialog appears, click Add all members.
    
    A lower level of detail is added to the view.
    
    ![A global map displaying the locations of earthquakes.](/tableau/current/en-gb/public/desktop/en-gb/Img/maps_symbol1.png)
4. From the Data pane, drag **Magnitude^10** to Size on the Marks card.
    
    Note that the Magnitude^10 field is used to encode size instead of the Magnitude field. This is because Magnitude^10 contains a wider range of values, so the differences between values can be seen visually.
    
    ![A point map of the United States.](/tableau/current/en-gb/public/desktop/en-gb/Img/maps_symbol4.png)
    
    You now have a proportional symbol map. The larger data points represent earthquakes with larger magnitudes, and the smaller data points represent earthquakes with smaller magnitudes.
    
    In most cases, this is as far as you need to go to show quantitative values for single locations. However, in this case, since there are so many data points in the view, more visual detail is needed to help you differentiate between the earthquake magnitudes and to help you spot any trends.
5. From the Data pane, drag **Magnitude** to Colour on the Marks card.
6. On the Marks card, click Colour \> Edit Colours.
7. In the Edit Colours dialog box, do the following:

- Click the colour drop-down and select the Orange-Blue Diverging palette from the list.
- Select Stepped Colour, and then enter 8.
    
    This creates eight colours: four shades of orange, and four shades of blue.
- Select Reversed.
    
    This reverses the palette so that orange represents a higher magnitude than blue.
- Click Advanced, select Centre, and then enter **7**.
    
    This shifts the colour palette and ensures that any earthquake over 7.0 magnitude will appear orange in colour, and any earthquake under 7.0 magnitude will appear blue in colour.
- Click OK.

9. On the Marks card, click Colour again, and then do the following:

- For **Opacity**, enter **70%**.
- Under Effects, click the **Border** drop-down menu and select a dark blue border colour.

The map view updates with new colours. The dark orange data points represent earthquakes with higher magnitudes, while the dark blue data points represent earthquakes with lower magnitudes. The opacity of the marks is at 70% so you can see where the data points overlap.

![A world map with marks encoded with size and colour to show earthquake magnitudes.](/tableau/current/en-gb/public/desktop/en-gb/Img/maps_symbol2.png)

13. On the Marks card, right-click the **ID** field and select Sort.
14. In the Sort dialog box, do the following:

- For Sort By, select Field, and then click the drop-down and select **Magnitude**.
- For Sort Order, select Descending.
- Click OK.

This sorts the data points in the view so that the larger magnitudes appear on top.

Your proportional symbol map is now complete.

![A world map with marks encoded with size and colour to show earthquake magnitudes.](/tableau/current/en-gb/public/desktop/en-gb/Img/maps_symbol3.png)

## Point location and attribute meaning

It's important to note that symbols on a map can sometimes be misinterpreted as representing actual ground area. For example, if you have a map view that plots earth impact craters across North America, and sizes each symbol by the diameter (in kilometres) of the impact area, you might get a map view that looks like this:

![A point map of the United States with Marks encoded by size.](/tableau/current/en-gb/public/desktop/en-gb/Img/maps_symbol5.png)

In this particular case, it could be very easy to interpret the size of these data points as representing the actual ground area of the craters. Your audience might assume that most of southwestern Montana, a state in the US, was destroyed by a crater, which is not accurate. In reality, the crater in Montana was simply one of the larger craters in the data source and has been sized accordingly.

To avoid misinterpretations, it might be helpful to include annotations or explanations of what the size actually represents. Even if it seems obvious.

## See Also:

[Mapping Concepts in Tableau](https://help.tableau.com/current/public/desktop/en-gb/maps_build.htm)

[Assign Geographic Roles](https://help.tableau.com/current/public/desktop/en-gb/maps_geographicroles.htm)