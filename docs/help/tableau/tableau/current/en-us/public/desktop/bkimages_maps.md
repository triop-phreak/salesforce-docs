---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 257db39bd79b9a0962620025295a68e47d13e336c501221fb6a51e6e3e9cb807
title: Add Images of Google Maps and OpenStreetMap  as Background Images in Tableau
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/bkimages_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/bkimages_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71cec83e4104e7a2d39817b72b9d38c609b10939ab9a4fc4196dd95f6bafd948
description: Add Google Maps or OpenStreetMap images as static backgrounds and plot data using coordinates.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Add Images of Google Maps and OpenStreetMap as Background Images in Tableau

You can add images of Google Maps or OpenStreetMap as static background images in Tableau, and then plot data points onto them. To plot data points onto a background image of GoogleMaps or OpenStreetMap, you need both latitude and longitude coordinates of your data.

This topic describes how to obtain latitude and longitude coordinates for Google Maps and OpenStreetMap, as well as how to plot them on a background image in Tableau.

## Step 1: Find your map coordinates

Follow the steps below to find map coordinates for Google Maps or OpenStreetMaps.

### Option 1: Map data points onto Google Maps

1. Go to [http://www.gorissen.info/Pierre/maps/googleMapLocation.php](http://www.gorissen.info/Pierre/maps/googleMapLocation.php) and locate the geographic area that you want to plot data points.
2. Once you have located the area you want, hover over the easternmost side of the area and write down the longitude coordinate (displayed in the bottom-right corner of the map). Do the same for the westernmost side of the area.
3. Hover over the northernmost part of the area and write down latitude coordinate. Do the same for the southernmost part of the area.
    
    You should now have two latitude coordinates (one top and one bottom) and two longitude coordinates (one east and one west).
    
    ![Four boxes display map coordinates.](/tableau/current/en-us/public/desktop/en-us/Img/bkimages_maps1.png)
    
    You will use these coordinates to define the scale of your background image in Tableau, and to ensure that you can plot data points onto the image using latitude and longitude coordinates.
4. Take a screenshot of your map and save it to your computer.
5. Follow the steps in "[Step 2: Add your map image as a background image](#Step2) " to add the image as a background image in Tableau.

### Option 2: Map data points onto a map in OpenStreetMap

1. Go to [http://www.openstreetmap.org](http://www.openstreetmap.org/#map=11/47.6076/-122.5484) and zoom in on the geographic area you want to plot data points.
2. On the top menu bar, click **Export**.
    
    The Export pane provides the latitude and longitude coordinates of the area in the view. You can edit these coordinates to select a different area.
3. Write down the coordinates displayed in the box.
4. On the right side of the page, click the share icon, and then click the **Download** button.
5. Follow the steps listed in "[Step 2: Add your map image as a background image](#Step2) " to add the image as a background image in Tableau.

## Step 2: Add your map image as a background image

1. Open Tableau Desktop and connect to the data you want to plot on the map image.
2. Select Maps\> Background Images, and select the data source you want to use to plot data on your background image.
3. In the Background Images dialog box, click Add Image.
4. In the Add Background Image dialog box, click Browse, and then navigate to the location of the map image you created earlier in Step 1: Find your map coordinates.
5. In the Add Background Image dialog box, do the following:
    
    - For the **X Field** drop-down list, select Longitude (generated).
    - In the **Left** box, type the easternmost longitude in your map image.
    - In the **Right** box, type the westernmost longitude in your map image.
    - For the Y Field drop-down list, select Latitude (generated).
    - In the Bottom box, type the southernmost latitude in your map image.
    - In the Top box, type the northernmost latitude in your map image.
6. When finished, click OK in both the Add Background Image and Background Images dialog boxes.
7. Select Maps\>Background Maps\>None.
    
    The background image shows up only if there is no background map.
8. From the Measures pane, drag **Latitude (generated)** to the Rowsshelf and **Longitude (generated)** to the Columnsshelf.
    
    Your background image should appear in the view. If it does not, or if it appears at the wrong scale, complete the following steps to fix your axes.
9. In the view, double-click the Y axis.
10. In the Edit Axis dialog box, under Range, select **Fixed**.
11. In the **Fixed start** text box, enter the bottom most longitude in your map image.
12. In the **Fixed end** text box, enter the top most longitude in your map image.
13. Click **OK**.
14. Repeat steps 9 - 13 for the other axis.

To learn how to plot your data on the background image, see steps 1, 2, and 4 in [Find Background Image Coordinates](https://help.tableau.com/current/public/desktop/en-us/bkimages_coordinates.htm).

## See also:

[Use Background Images in Your Views](https://help.tableau.com/current/public/desktop/en-us/bkimages.htm)

[Find Background Image Coordinates](https://help.tableau.com/current/public/desktop/en-us/bkimages_coordinates.htm)

[Use Mapbox Maps](https://help.tableau.com/current/public/desktop/en-us/maps_mapsources_mapbox.htm)

[Use Web Map Service (WMS) Servers](https://help.tableau.com/current/public/desktop/en-us/maps_mapsources_wms.htm)

[Select Background Maps](https://help.tableau.com/current/public/desktop/en-us/maps_mapsources.htm)