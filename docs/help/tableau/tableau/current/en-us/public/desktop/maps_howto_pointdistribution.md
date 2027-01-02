---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5077f5a317cc8d5658d3aa1a65d1263916d5f59c6d705486da689c742370e55
title: Create Maps that Highlight Visual Clusters of Data in Tableau
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1043c45569e302fee9ef19e96b0485c991473704c11b8011509ff1898acd0e5c
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Create Maps that Highlight Visual Clusters of Data in Tableau

You can create maps in Tableau Desktop that help you spot visual clusters, similar to the example below. These types of maps are called point distribution maps.

Point distribution maps are great for showing the how locations of your data points are distributed.

This topic illustrates how to create a point distribution map using an example. Follow the example in this topic to learn how to set up your data source, and build the view for a point distribution map.

![A map with point data points clustered in the eastern United States.](/tableau/current/en-us/public/desktop/en-us/Img/pointdistribution_maps1.png)

## Your data source

To create a point distribution map, your data source should include the following types of information:

- Latitude and longitude coordinates for all of your locations

For example, the following table is a snippet of the Hail data source, which is included in the [Create Point Distribution Maps in Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) on Tableau Public. It contains columns for the latitude and longitude coordinates of hail storms across the United States from 1955 to the 2013.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101.5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38.5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92.5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89.6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39.2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39.5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90.0800</td></tr></tbody></table>

## Basic map building blocks

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col> <col></colgroup><tbody><tr><td><b>Columns shelf</b>:</td><td><i>Longitude</i> (continuous dimension, longitude geographic role assigned)</td></tr><tr><td><b>Rows shelf</b>:</td><td><i>Latitude</i> (continuous dimension, latitude geographic role assigned)</td></tr><tr><td><b>Mark type</b>:</td><td><i>Automatic</i></td></tr></tbody></table>

## Build the map view

To follow along with this example, download the [Create Point Distribution Maps in Tableau Example Workbook](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) from Tableau Public, and open it in Tableau Desktop.

1. Open a new worksheet.
2. Ensure that the **Latitude** geographic role is assigned to your latitude field, and the **Longitude** geographic role is assigned to your longitude field.
    
    For more information, see [Assign a geographic role to a field](https://help.tableau.com/current/public/desktop/en-us/maps_geographicroles.htm#AssignRole).
3. In the Data pane, double-click **Latitude** and **Longitude** to add them to the view.
    
    The Latitude and Longitude fields are added to the Columns and Rows shelves, and a map view with one data point is created.
    
    ![A map of the United States with a blue dot marking Missouri.](/tableau/current/en-us/public/desktop/en-us/Img/pointdistribution_maps2.png)
4. On the Columns shelf, right-click **Longitude** and select Dimension.
    
    ![A dropdown menu with options to filter, format, and change the dimension of the average longitude.](/tableau/current/en-us/public/desktop/en-us/Img/pointdistribution_maps3.png)
5. On the Rows shelf, right-click **Latitude** and select Dimension.
    
    The map view updates with every location in your data source.
    
    **Note**: You might need to filter some data points from the view.
6. On the Marks card, click Size, and then move the slider to the left.
    
    ![Marks card size slider bar.](/tableau/current/en-us/public/desktop/en-us/Img/pointdistribution_maps4.png)

Your point distribution map is now complete. A data point for every location in your data source is now plotted on the map (minus any you filtered from the view). You can now see that a majority of hailstorms occur in the eastern half of the United States.

![A map of the United States with blue markers indicating data points.](/tableau/current/en-us/public/desktop/en-us/Img/pointdistribution_maps5.png)

## See also:

[Mapping Concepts in Tableau](https://help.tableau.com/current/public/desktop/en-us/maps_build.htm)

[Create Maps that Show Quantitative Values in Tableau](https://help.tableau.com/current/public/desktop/en-us/maps_howto_symbol.htm)