---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02b79bf25f5ad5e1a2d4093545abba3a338f5e31adcc0a888c47c03fca28150c
title: Create Geographic Layers for Maps
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/maps_marks_layers.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/maps_marks_layers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 122bbe6d6bd4e74581dfb870a5049b3d25ae5dfb5693bb8d45ce79417df87dd6
description: Create geographic marks layers to overlay multiple layers of data on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Create Geographic Layers for Maps

When you need to add multiple layers of geographic data to a map, use marks layers in the Marks card. Marks layers act like transparent overlays. Each layer functions independently and can have its own mark type, captions and colour.

Note:

- Marks layers can be used only with geographic data.
- Fields can be shared between marks layers, but any filters that you apply to a field will apply to all marks layers

## Build a view using marks layers

As you build a map, options for creating marks layers become available when you add more geographic fields to the view.

### Add a marks layer

1. Build your first map in the view. Think of this as the base layer.
2. Drag a geographic field into the view. Notice the Add a Marks Layer control becomes available in the top-left corner of the view.
3. Drop the geographic field on the Add a Marks Layer control. A new marks layer is added to the Marks card and the layer is displayed in the view.
    
    ![Add a Marks layer to a map.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_3.gif)

### Example: Working with mark layers

The following walk through uses the sample workbook [Marks Layers Example](https://help.tableau.com/samples/en-us/map_layers/Marks_Layers_Example.twbx).

1. Open the Marks Layers Example workbook. It uses a connection to a geographic data source.
2. Drag the Neighbourhood Geometry field to the view. This creates a map in the view.
3. Drag the Neighbourhood Names field to Colour on Marks card.
4. Drag the Building Geometry field to the view. The Add a Marks Layer drop target displays in the top-left corner of the view.
    
    ![Add a Marks layer to a map.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_3.gif)
    
    Notice that the Marks card now includes two layers labelled Boston\_Buildings.Building Geometry and Boston\_Neighbourhoods.Neighbourhood Geometry.
    
    ![A second mark layer on the Marks card.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_5_250x361.png)
5. Add another layer of data to the view. Drag Community Centres Geometry to the view. Note: As a shortcut, you can right-click on a geographic field and click Add to New Layer in the drop-down menu.
    
    ![A menu that displays options to add a layer or a sheet, rename a layer, hide a layer and create a layer.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_4_250x291.png)
6. In the sample workbook, click the new layer to open its Marks options, and then drag the Community Centres Name field to Colour.
7. To change the mark type, click on the mark type drop-down arrow, and then select Shape. Click on the Shape field on the Marks card for this layer, and then select the heavy 'X'.
    
    ![A dual-axis map of Boston's neighbourhoods.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_6_600x422.png)

Each layer’s mark type, colour and formatting can be configured independently. To change the look of any layer, click on that layer to expand its Marks card, and then drag a geographic field to one of the Marks card properties such as Colour.

## Control mark selection in layers

After you add layers to the view, you may want to control how the user interacts with the layers. With one layer, it is easy to select a single mark to get extra information, such as a caption or text label. However, with multiple layers, it might not be the best user experience to allow your audience to select all marks on all layers. You can control how your users interact with layers in the marks layers settings.

There are two ways to control how a user selects layers in the view.

### Disable mark selection

In the Marks card, click on the drop-down arrow for a layer, and then select Disable Selection. This prevents users from selecting marks from that layer in the view.

![Images showing the "Disable Selection" option in the drop down menu.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_7_250x394.png)

### Hide a layer

To hide all marks on a layer

1. In the Marks card, click on the Control Layer Visibility icon to the left of the layer name.
    
    The icon becomes visible when you select the layer in the Marks card, and stays visible when layer visibility is disabled.
2. To show a layer, click on the icon again.

![Animation depicting hiding a layer.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_8.gif)

## Change layer settings

After you create a map with multiple layers, you can change layer order, rename layers, remove layers or hide layers.

### Change layer order

Tableau renders the layers based on their order in the Marks card. Marks in layers at the top of the list will be displayed over marks in layers that are lower in the list. To change the layer order

1\. In the Marks card, click on a layer name and drag it until the orange indicator arrow appears. Orange indicates where the layer can be moved to.

2\. Drop the layer in the new order location. Note: To cancel the move while you are dragging the layer, drop the layer in a different part of the view (wherever the orange indicator arrow isn’t displayed).

![An animation depicting the reordering of layers in the marks menu.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_9.gif)

### Rename layers

When a new layer is created, Tableau assigns a name automatically based on the table name and field name. With large data sources, it can become difficult to manage many different layers. You can make this easier by renaming the layers and giving each layer a distinct name. To rename a layer

1\. In the Marks card, click on a layer, and then click on the drop-down arrow to the right of the layer name.

2\. Select Rename, type the new name and then press Enter.

![An image depicting the "Rename" option from the drop down menu.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_10_250x392.png)

### Remove layers

If a layer is not useful anymore, you can remove it.

To remove a layer:

1. In the Marks card, click on a layer.
2. Click on the drop-down arrow to the right of the layer name, and then select Remove.

![An image depicting the "Remove" option from the drop down menu.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_11_250x392.png)

### Add to Zoom Extent

By default, when you add a new layer to a map, Tableau will include all marks in the view. If there is a large difference between the scale of marks – for example, one layer showing all streetlights in a neighbourhood and the other layers showing the whole country’s electrical grid – the desired detail can be lost.

To resolve this, we can disable this feature on a per-layer basis by selecting the drop-down arrow on the layer name, then unselect Add to Zoom Extent.

![An animation depicting the view changing focus on elements when Add to Zoom Extent is deselected.](/tableau/current/en-gb/pro/desktop/en-gb/Img/maps_marks_layers_12.gif)

## Let users customise views with the Layer Control

With the advent of Geographic Layers for Maps, you have the ability to create dense and information-rich views. However, these views may become difficult to navigate as the number of layers and marks increases.

The Layer Control is a panel that expands in the view when selected, displaying all the geographic data layers, and giving you quick access to each marks layer.

![View of the Map Widget](/tableau/current/en-gb/pro/desktop/en-gb/Img/Marks_Layers_Widget_01.png)

By using the Layer Control, you can hide or disable interactions on each layer, as well as save that selection as a custom view if you are working with a published workbook.

### Enable the Layer Control

As the author, you can enable the Layer Control prior to publishing the workbook.

- Select Maps \> Map Options > Tick or Untick “Layer Control”

By default, Layer Control is ticked, so when a workbook is published, users will be able to access the panel and hide or show mark layers.

![The map options menu with tick boxes for showing map search, layer control, view toolbar, and pan and zoom. The tick box for showing the map scale is unticked.](/tableau/current/en-gb/pro/desktop/en-gb/Img/Marks_Layers_Widget_02.png)

### Using the Layer Control

If the Layer Control is enabled, the Layer Control icon will appear in the Map Controls on the upper left-hand side of the view. Clicking on the icon will expand a panel where we can see all of the mark layers in the view.

![Marks Layer control.](/tableau/current/en-gb/pro/desktop/en-gb/Img/Marks_Layers_Widget_03.gif)

The Layer Control can be dragged around the view freely, but the position will reset each time the view is reloaded.

Each layer in the panel has a pair of icons next to it: the Interaction icon and the Visibility toggle. Any changes you make using the Control will be reflected in the Marks Layers. Hiding a layer using the Control functions is exactly the same as hiding a layer in the Marks Layers card.

Selecting the Interaction icon will turn off the ability to select or interact with marks on that layer. This can be very useful for keeping background elements from being selected when doing a lasso selection, for example.

![Marks Layer control.](/tableau/current/en-gb/pro/desktop/en-gb/Img/Marks_Layers_Widget_04_500x360.gif)

Toggling Visibility off will hide all the marks on a layer, while toggling it on will show all the marks in the layer. Note that marks that are hidden are also removed from any selections.

![Marks Layer control.](/tableau/current/en-gb/pro/desktop/en-gb/Img/Marks_Layers_Widget_05_500x357.gif)

### Custom views with the Layer Control

When you publish a view with the Layer Control enabled, any changes a user makes to the layers with the Layer Control won’t be retained. However, the user can [Use Custom Views](https://help.tableau.com/current/pro/desktop/en-gb/customview.htm) to keep their changes intact.