---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 485ec1e3bc9de1c92243fbb095548a6ed6d30a7f1fd874c7af00554e6c9e5e01
title: Author Views for Accessibility
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/accessibility_create_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/accessibility_create_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7cc6a1f3d8919714fbe32aed7a5aebb8596dfb0668cb4d29d4a70b34fcb33e0
description: Author and publish WCAG-compliant accessible views in Tableau, including descriptive alt text and titles.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Author Views for Accessibility

This article provides more detail on the design guidelines discussed in [Best Practices for Designing Accessible Views](https://help.tableau.com/current/pro/desktop/en-gb/accessibility_best_practice.htm), as well as steps on how to create these views in Tableau Desktop.

## General steps

As a content author, you can create views that help you align with Web Content Accessibility Guidelines (WCAG) following these general steps:

**Step 1:** Author views following accessibility best practices.

**Step 2:** Publish the views to Tableau Server or Tableau Cloud (version 10.2 and later).

**Step 3:** Share the link for users to access the content in Tableau Cloud or Tableau Server, or embed the views in a web page.

Creating views by using best practices guidelines can make them more accessible; they’re treated by screen readers as images with a title and a description. Users will be able to use keyboard navigation to open the View Data pane and access the underlying data for the view.

## Building the views

Many of the principles that apply to creating effective views in Tableau also apply to creating accessible views. The main difference in creating accessible views is that you should always provide other types of mark encoding when you use colour in the view. You also want to use text more liberally in the view to provide context for the view and its marks.

### Keep it simple

When creating accessible views, keep it simple. Simplicity helps people more easily see the relationships and intersections in your data.

How can you make a view more simple? Emphasise only the most relevant and important data. Reduce the number of marks in the view to show only what is needed. Limit the level of detail and granularity in the view to prevent cognitive overload.

When you design your views, bear in mind that your users will access the underlying data in the view. The data you include in the view is what screen readers read in the Summary tab of the View Data pane.

Guidelines that support simplicity:

- [Limit the number of marks in the view](#LimitMarks)
- [Orientate your views for legibility](#OrientForLegibility)
- [Limit the number of colours and shapes in a single view](#LimitColorsShapes)
- [Use filters to reduce the number of marks in the view at a given time](#UseFiltersInViews)

#### Limit the number of marks in the view

Keep the number of marks under 1,000 to ensure the view will be rendered in the browser and not on the server.

**Note**: Client-rendered views can be more accessible than server-rendered views. To ensure an embedded view is rendered in the browser, make sure the view has fewer than 1,000 marks, including items in legends and filters.

You can see the number of marks a view has when you're authoring the view in Tableau Desktop (bottom-left corner of the window).

Example of a view with too many marks

This example shows a view with over 20,000 marks. The view shows a more granular level of detail in the data (versus aggregated). Multiple dimensions (Region, Category, Sub-Category) and measures (Sales, Profit, Profit per Order, and Profit Ratio) have been added to the view. Product Name is on Detail, which adds a mark for every product included in the data set.

![visualisation with more than 2000 marks](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_toomanymarks.png)

**Example of a view with fewer marks**

The next example shows a more accessible view (fewer than 100 marks). The data is aggregated and shows a less granular level of detail in the data. Two dimensions (Region and Product Category) and one measure (Sales) are used in the view.

For more details about these concepts, see [Data Aggregation in Tableau](https://help.tableau.com/current/pro/desktop/en-gb/calculations_aggregation.htm) and [How dimensions affect the level of detail in the view](https://help.tableau.com/current/pro/desktop/en-gb/datafields_typesandroles.htm#DimLOD).

![visualisation with fewer than 100 marks](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_fewermarks.png)

There are several ways you can limit the number of marks:

- Create views of aggregated data rather than showing more granular levels of detail in the view. Don't place dimensions that contain thousands of values on the **Detail** shelf in the Marks card.
- If you want to use a dimension that is in a hierarchy without making the hierarchy available in the view, use a copy of that particular dimension. Copy the field you want to use and build the view with the copied version of the dimension.
    
    This prevents users from expanding the hierarchy in the embedded view, which might increase the number of marks in the view and result in the view being rendered on the server instead of in the browser.
    
    ![Menu process to duplicate a dimension](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_nonhierarch_dimension.png)
    
    1. Right-click a dimension in the hierarchy, and then select Duplicate. A copy of the dimension appears.
    2. Right-click the copied dimension, and then select Rename. Give the copied dimension a unique, meaningful name. Now use that dimension to build the view.
- Limit the number of measures and dimensions used to create the view.
    
    **Less accessible**: Three measures on Rows and four dimensions on Columns. More fields create a more complex view.
    
    ![A complex view with four measures on Rows and three dimensions on Columns](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_toomanyfields.png)
    
    **More accessible**: Two dimensions on Columns and one measure on Rows. Fewer fields in the view structure reduces cognitive overload.
    
    ![A simplified view with two dimensions on Columns and one measure on Rows](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_fewerfields_cbpalette.png)

#### Orientate your views for legibility

Horizontally oriented labels and headers are easier to read than vertically oriented labels.

**Less accessible**: In this example, the text appears vertically.

![A column chart with vertical labels](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_verticalmarklabels.png)

**More accessible**: In this example, space has been added to the view to allow the text to appear horizontally.

![A column chart with horizontal labels](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_horizontalmarklabels.png)

To change the orientation of the view and its headers and labels, you can click the **Swap** button on the toolbar, or you can resize the view to allow more room for horizontal labels. In this example, the table was resized. For details, see [Resize Tables and Cells](https://help.tableau.com/current/pro/desktop/en-gb/formatting_resizetable.htm).

![A column chart with the resize icon shown and magnified.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_resizeview.png)

#### Limit the number of colours and shapes in a view

If you're showing a dimension on Colour or Shape, don't use more than 10 colours and shapes in one view so that users can distinguish each colour and shape and see important patterns.

**Don't do this**: In the following example, the line colours have started repeating after the 10th mark applied to Product type.

![A complex line chart with more than 10 marks where the colours begin to repeat after 10 marks](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_toomanyshapesandcolors.png)

**Do this**: In the next example, filters have been used to limit the number of marks that can be shown at a time. As a result, the number of colours and shapes in the view is never more than ten.

![A view with filtered marks so that no more than 10 marks show at a time](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_lessthan10marks.png)

#### Use filters to reduce the number of marks in a view

Filters help to focus the number of marks in the view to only what you want users to see. For more details about creating filters, see [Filter Data from Your Views](https://help.tableau.com/current/pro/desktop/en-gb/filtering.htm).

You can also show the following filter modes to allow users to control what data is in the view. The filter modes that support more accessible views in Tableau are:

- **Single Value (list)**: a filter with radio buttons. Only one item can be selected at a time. Giving your users single-value filters is a great way to reduce the number of marks in the view.
- **Multiple Values (list)**: a filter with a list of items (with tick boxes) that can be selected at the same time. Multiple-value filters will allow more marks to be shown at the same time.
    
    ![a single value list with radio buttons followed by a multiple values list with tick boxes](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_filters_list.png)
- **Single Value (dropdown)**: a filter with a dropdown list of items. Only one item can be selected at a time. Giving your users single-value filters is a great way to reduce the number of marks in the view.
- **Multiple Values (dropdown)**: a filter with a dropdown list of items that can be selected at the same time. Multiple-value filters allow more marks to be shown at the same time.
    
    ![A single value drop-down list followed by a multiple value drop-down list with tick boxes](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_filters_dropdown.png)

To show a filter, right-click the field you want to use as a filter, and then select Show Filter.

![A sub-menu for Order Date with the option to show filter](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_showfilter_date.png)

To select the filter mode, in the drop-down menu for a filter, select a Single Value (list), Single Value (dropdown), Multiple Values (list), or Multiple Values (dropdown) filter.

![drop-down menu with single value list, single value drop-down, multiple values list and multiple values drop-down options highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_selectfiltertype.png)

For a Single Value (list) or Single Value (dropdown filter), you can remove the All option from the filter. In the drop-down menu for the filter, select Customise and then clear the Show "All" Value option.

The following image shows the **Customise** option in a filter.

![A filter drop-down menu with a submenu for customise shown with the option to show all values.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_hideshowall.png)

When you're using multiple filters in a worksheet, keep the following guidance in mind:

- When you're creating a view, test the browser zoom up to 200% to make sure all of the components in the view display as intended.
- Avoid positioning filters horizontally in a worksheet. In instances where the browser window isn't wide enough, components in the view (such as filters) will overlap with the visualisation.
- Don't reposition the filters after you have added them to the view. If you reposition the filters or change their order, the tab order may change.

This example shows a view with a Single Value (list) filter for the Product category and a Multiple Values (list) filter for Product order date. The Single Value (list) filter only allows one product type to be shown at a time (All is hidden).

![ A view with a Single Value list filter for the Product category and a Multiple Values list filter for Product order date.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_filtertolimitmarks.png)

### Show more text and make it helpful

In your views, make sure you show titles, captions, and mark labels. You can edit titles and captions to provide more context and details to help users understand the view.

- Be precise and consistent in how you name every object in the view.
- Provide text that explains how components of a visualisation relate.
- Simplify text to remove redundancies.

You can also rename measures and dimensions in the Data pane to make sure field names in the view are meaningful.

Here are the different elements in a view that you can show and edit:

- **Titles (worksheet, filters, and legends)**. Show titles for the worksheet, filters, and legends. The default title text is the sheet name or field name referenced by the filter or legend. You can edit any title to provide more context.
- **Captions (in worksheets)**. Show the caption in the worksheet. The default caption text gives a summary of what is shown the view. You can add to this text to provide more context.
- **Labels (Marks card, Label button)**. By default, labels aren't shown in a view, so you must select the option to show them.

**Less accessible**: This example shows a view with limited text. Many text elements aren't shown: the worksheet caption, mark labels, a descriptive title and additional text about the view in the Title area. Also, the filter and legend titles haven't been edited to provide more context.

![A bubble chart with limited text.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_lackoftext.png)

**More accessible**: This example shows the same view with multiple text elements shown to provide more detail and context. Titles and captions are shown in the worksheet. The worksheet title was edited to include text that describes how data is indicated in the view. The worksheet caption includes the default summary text that is automatically generated by Tableau. The legend titles have been edited to make more sense in this view. Mark labels show Profit values so that users don't rely only on the colour.

![A bubble chart with titles and captions added to provide detail.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_helptextbulbblechart.png)

You also can build views that show only text, such as this example of a Text Table view that shows similar data.

![A text table with 6 columns and a filter.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_table.png)

To show and edit titles and captions for the worksheet

1. Select Worksheet > Show Title, and then select Worksheet > Show Caption.
    
    ![The worksheet drop-down menu with ticks next to show title and show caption](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_showtitlescaptions.png)
2. In the Title box at the top of the view, click the drop-down menu, and then click **Edit title**.
    
    ![The title drop-down box with Edit title highlighted](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_editworksheettitle.png)
    
    Type text in the text area and format it, and then click **OK**. You can add text in addition to markup text, or replace the markup text.
3. In the Caption box, click the drop-down menu, and then click **Edit caption**.
    
    ![The caption drop-down box with Edit caption highlighted](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_editcaption.png)
    
    Type text in the text area and format the text, click the drop-down menu, and then click **OK**. You can add text in addition to the default text, or replace the default text.

To show mark labels in the view

- Click **Label** in the Marks card, and then click **Show mark labels**.
    
    ![The marks card with the label menu menu expanded and the show mark labels box ticked](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_showmarklabels.png)

To edit field names in the Data pane

1. Right-click the dimension or measure, and then click **Rename**.
    
    ![A field option menu showing the option to rename the field.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_renamefield.png)
2. Edit the name, and the press Enter.
    
    For more details, see [Rename fields](https://help.tableau.com/current/pro/desktop/en-gb/datafields_dwfeatures.htm#Rename).

To edit filter or legend titles

The text associated with legends and filters should clearly describe their purpose. Edit titles for filters and legends to indicate function. Refer to filters by name in any instructions that you provide in the worksheet title or caption.

1. Click the drop-down menu for the filter, and then click Edit Title.
    
    ![The drop-down menu for a filter showing option to edit title of filter.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_editfiltertitle.png)
2. Edit the text, and then select **OK**.
    
    ![The edit title formatting box with options to change title, font, size and font style.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_editfiltertitle2.png)

#### Font Size  

Increasing the font size of your text can make it more accessible. Select Format > Workbook to change the default text sizes for the entire workbook. For more details, see [Format Your Work](https://help.tableau.com/current/pro/desktop/en-gb/formatting.htm).  
  
![The workbook formatting menu found in Tableau](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_wkbkformat1.png) ![The format font menu found at the workbook level in Tableau Desktop](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_wkbkformat2_defaults.png)  

You can also change the font size at the worksheet level.

### Edit alt text to make it more descriptive (Tableau Cloud and Tableau Desktop)

Starting in Tableau Cloud 23.2 and Tableau Desktop 23.3, you can customise the alt text auto-generated by Tableau, which can help make it more descriptive and meaningful to your audience. Alt text describes the appearance or function of images on web pages, and is read aloud by screen readers. It’s implemented within a web page’s code, and isn’t shown on the viz.

In a dashboard, you can access the alt text editor through the context menu.

1. Tap the viz to select it, expand the More Options menu and select Accessibility.
2. Update the alt text in the alt text description box, and then select OK.  
      
    ![Process in dashboard to add alt text to viz](/tableau/current/en-gb/pro/desktop/en-gb/Img/accessibility_dashboard_alttext.gif)

In a worksheet, you can access the alt text editor through the toolbar or the Data Guide pane.

From the toolbar:  

1. Select Worksheet and select Accessibility.
2. Update the alt text in the alt text description box, and then select OK.

From the Data Guide pane:

1. In authoring mode, open the Data Guide pane by clicking the Data Guide ![Data guide icon, depicted by a sign on a signpost.](/tableau/current/en-gb/pro/desktop/en-gb/Img/dataguideicon.png) icon.
2. Under Accessibility, select Edit alt text.  
      
    ![accessibility box in the data guide pane to edit alt text](/tableau/current/en-gb/pro/desktop/en-gb/Img/accessibility_alttext.png)
3. Update the alt text in the alt text description box, and then select OK.

**Note:** You must be in authoring mode to edit alt text. If you don't have access to the Data Guide, check with your administrator. They may have hidden the Data Guide for your organisation.

## Control mark announcements

You can choose what information is read by screen readers when a user navigates the marks in a view. This allows you to customise the level of detail and provide a more tailored experience for your audience.

### Announce mark metadata (default)

By default, screen readers announce the mark metadata, which includes the field names and their corresponding values for the selected mark. This setting ensures that data is accessible even if you haven’t configured tooltips for the view.

### Announce tooltip content

You can change this setting so that the screen reader announces the content of the tooltip instead of the raw metadata. This is often the best choice if you have customised your tooltips to provide a narrative or specific context that is easier to understand than a list of fields.

For example, tooltip announcements are easier to understand for map views. Map metadata often includes latitude and longitude coordinates, which can be difficult to follow when read aloud by assistive technology. Even if you haven’t customised the tooltip, selecting this option usually provides a more readable and meaningful experience for map users.

In a worksheet, you can change what is read aloud by the screen reader through the toolbar or the Data Guide pane.

From the toolbar:  

1. Select Worksheet and select Accessibility.
2. Tick the box next to Use mark tooltip for alt text on marks, and then select OK.  
      
    ![An accessibility dialog box showing options to customise visualisation alt text and a tick box to use mark tooltips for alt text on marks.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_mark_tooltips.png)

From the Data Guide pane:

1. In authoring mode, open the Data Guide pane by clicking the Data Guide ![Data guide icon, depicted by a sign on a signpost.](/tableau/current/en-gb/pro/desktop/en-gb/Img/dataguideicon.png) icon.
2. Under Accessibility, select Edit alt text.
3. Tick the box next to Use mark tooltip for alt text on marks, and then select OK.

**Note**: If the option to use tooltips is unavailable (greyed out) in the accessibility settings, it means tooltips are disabled for that worksheet. To allow assistive technology to announce tooltip content, you must first enable tooltips for the visualisation.

## Use colour thoughtfully and provide contrast

Different colour palettes are available depending on the type of field being placed on Colour in the Marks card. For any colour palette that you use, make sure that you’re providing enough contrast and assign colours that differ from each other on the light-dark spectrum.

- For dimensions (discrete), a suggested practice is to use the Colour Blind palette. You may need to adjust the colours assigned to different dimension values. Try to provide enough contrast and assign colours that differ from each other on the light-dark spectrum. For monochromy, try the **Seattle Greys** palette with **Stepped Colour** set to 5.
- For measures (continuous), try the Blue or Orange-Blue Diverging palette with the Stepped Colour option set to 5. You may need to adjust the number of steps used. For monochromy, consider the **Grey** palette with **Stepped Colour** set to 5.

For text colour, general guidelines are that the visual presentation of text and images of text has a contrast ratio of at least 4.5:1 (large text 3:1). Tableau's default colour formatting follows these prescribed contrast ratios. You can use a [contrast analyser](https://www.paciellogroup.com/resources/contrastanalyser/) tool to test the contrast ratios of text colours and backgrounds.

**Important**: When you use colour in the view, you must also provide other types of encoding for marks, such as labels, size, shape, and position. Don't rely on colour alone to communicate differences in marks.

#### Dimension on Colour

**Less accessible**: This view shows an example of a discrete dimension being placed on Colour, which is set to the Tableau 20 palette. The line path provides helpful position information, but the colours don't provide a clear distinction between the line marks.

![A view with a discrete dimension placed on Colour on the marks card, which is set to the Tableau 20 palette](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_confusingcolor.png)

**More accessible**: In the next example, the Colour Blind palette is being used. Shape is also being used to reinforce what is being shown in colour.

![A view with a discrete dimension placed on Colour on the marks card, which is set to the Colour Blind palette. The dimension is also placed on shape to reinforce what is being shown in colour.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_lessthan10marks.png)

#### Measure on Colour

**Less accessible**: This view shows an example of a continuous measure placed on Colour, which is set to the Blue-Teal palette with gradient colours. The view doesn't provide enough contrast between colours and there's insufficient contrast on the light-dark spectrum. The use of size helps this view, but this colour palette can make it hard for people with colour vision deficiencies to see contrast differences between marks.

![A bubble chart using the Blue-teal palette.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_bubble_notgoodcolor.png)

**More accessible**: This view uses the Orange-Blue Diverging palette with stepped colours. This palette provides improved contrast between marks.

![A bubble chart using the orange-blue diverging palette with stepped colours.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_bubble_goodcolor.png)

To select a palette

You must already have a measure or dimension on Colour in the view for this option to be available.

1. Click **Colour** in the Marks card, and then click Edit Colours.
2. For Select Colour Palette, click the drop-down arrow and select the palette.
    
    This example shows selecting the Colour Blind palette.
    
    ![The Colour-blind palette shown in the edit colours menu on the marks card.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_colorblindpalette.png)
    
    For the Colour Blind palette, click **Assign Palette** and then click OK. Otherwise, click **OK**.
    
    To change the colour of a value:
    
    1. Click a value on the left, under Select Data Item.
    2. Click a new colour in the palette on the right. Hover over a swatch to identify the colour. Repeat for many values that you want to change.
    3. Click OK to exit the Edit Colours dialog box.
    
    The following example shows the Orange-Blue Diverging palette with Stepped Colour set to 5 steps.
    
    ![the Orange-Blue Diverging palette with Stepped Colour set to 5 steps.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_orangebluepalette.png)
3. For the Colour Blind palette, click **Assign Palette** and then click OK. Otherwise, click **OK**.
    
    For details about colours and palettes, see [Colour Properties](https://help.tableau.com/current/pro/desktop/en-gb/viewparts_marks_markproperties.htm#ColorProp).

### Provide visual cues beyond colour: position, size, and shape

When you use colour for field values, you must also provide other types of encoding for marks, [such as labels](#UseText), and position, size, and shape. Use position, size, or shape for the same field values to reinforce the differences between marks. These mechanisms all communicate information about the data to your users.

If you're using colour to show measure or dimension values, make sure that you provide enough light-dark spectrum contrast for the colours that you assign to different marks.

**Less accessible**: This example shows the same scatter plot with no use of colour, shape, or size to create contrast. The position of the marks provides meaningful information, but the view could make use of more visual cues.

![A scatter plot with no use of colour, shape or size to create contrast](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_suboptimal_scatterplot.png)

**More accessible**: This example shows a calculated field named Quadrant being used on colour and shape. Position, colour, and shape are used to distinguish each mark. The axes also clarify the mark position and meaning.

![A scatter plot with f colour, shape and size used to create contrast and an axes used to clarify position.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_scatterplotstructure.png)

### Putting it all together

This next example shows how text, shape, colour, and size can all work together to create an accessible view. Sales are represented by the size of each circle (mark). Profit is represented by colour and text. The title and caption for the view are shown. These have been edited to provide more context. The filter and legend titles have also been edited to provide more context.

![A bubble chart with text, shape, colour and size working together to create an accessible view.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_allinone.png)

## Walkthrough: The journey from less accessible to more accessible

Let's convert a viz that isn't very accessible into one that is. The data in this starting view has a more granular level of detail and a structure that could contribute to cognitive overload with a screen reader.

![A horizontal bar chart with numerous marks, minimal text and very little contrast in colour.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_walkthru_originalview.png)

This view is designed to show total sales for each sales region, along with the profit ratio, to determine which types of products seem to be selling well but aren't actually profitable. Profit and Profit per Order are also shown.

We'll make changes to it [based on the concepts and best practices](#BuildAccViews) mentioned previously in this article.

### Step 1: Reduce the level of detail in the view.

Because the Product Name dimension is on Detail, every product in the data set is being represented with a mark in the view.

- Remove Product Name from Detail. This change reduces the number of marks in the view from over 20,000 to 272.

Reducing the number of marks in the view helps to ensure the embedded view will be rendered on the browser instead of the server.

![A horizontal bar chart with 272 marks](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_walkthru_limitdetail.png)

### Step 2: Create a more aggregated view of the data.

1. Reduce the number of measures on Columns and the number of dimensions on Rows.
2. Remove Region (we can use a filter for Region). The number of marks changes to 68.
3. Replace Category and Sub-Category (both dimensions that are part of the Product hierarchy) with copies (not part of a hierarchy) that have been renamed Product category and Product type. Remove the Sub-Category filter.
    
    This will prevent users from expanding the hierarchy in the embedded view, which could increase the number of marks in the view and result in the view being rendered on the browser instead of the server.

![A horizontal bar chart with 68 marks.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_walkthru_limitdimensions.png)

The view is already more aggregated and simplified, but we'll keep going.

- Move the Profit, Profit per Order, and Profit Ratio from the Columns shelf to **Tooltip**.

The number of marks is now 17. The underlying details in the data will still be available in the View Data window, but the reduced number of marks ensures the view will be more accessible because it will be rendered in the browser.

![A horizontal bar chart with 17 marks.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_walkthru_limitmeasures.png)

### Step 3: Check the colour palette settings.

The palette is set to Orange-Blue Diverging.

- Set **Stepped Colour** to 5.

![A horizontal bar chart with 17 marks using an orange-blue diverging palette with stepped colour set to 5.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_walkthru_steppedcolor.png)

### Step 4: Update and show text in the view.

1. Change the Title to make sense with the new view.
2. Show the worksheet Caption.
3. Show Mark labels.
4. Drag Profit Ratio to Label in the Marks card.
5. Edit the filter and legend titles.

![A horizontal bar chart with 17 marks using an orange-blue diverging palette with stepped colour set to 5, and a title, marks label and worksheet captions.](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_walkthru_text.png)

### Step 5: Open the View Data window to the Summary tab.

This is the text that screen readers will read for this view. The four measures are included in the underlying data for each product type.

![Summary tab of the View Data window showing a table of underlying data for a viz](/tableau/current/en-gb/pro/desktop/en-gb/Img/access_walkthru_viewdata_summary.png)

## Publish and share the view

After you create your views, to make them more accessible, you can:

- Publish views to Tableau Server or Tableau Cloud and share the link, or embed the view in an accessible web page. For information about how to publish a view, see [Comprehensive Steps to Publish a Workbook](https://help.tableau.com/current/pro/desktop/en-gb/publish_workbooks_howto.htm).
- Make sure users have permissions to access to the views and are able to view the underlying data in the View Data window.

### Publishing to Tableau Public

After creating your workbook and saving to Tableau Public, the "Allow workbook and its data to be downloaded by others" option must be enabled in order for the end user to be able to open the View Data window.

![Tickbox for toolbar setting "Allow workbook and its data to be downloaded by others".](/tableau/current/en-gb/pro/desktop/en-gb/Img/accessibility_public.png)

### Turn off Web Edit permissions

To prevent your users from seeing the Edit option in the view toolbar, set the Web Edit permission to Deny when you publish your workbook. You should also let your Tableau Cloud administrator know when you publish workbooks that they should not allow users to access web editing mode.

1. In Tableau Desktop, select Server > Publish Workbook.
2. Under Permissions, select Edit, select All Users, and then select Edit again.
    
    ![The web edit permissions box with all users ticked.](/tableau/current/en-gb/pro/desktop/en-gb/Img/accessibility_web_edit_allusers.png)
3. For the Web Edit permissions, select Deny. Click Apply, then click Ok.
    
    ![The web edit radio button set to dent for all users.](/tableau/current/en-gb/pro/desktop/en-gb/Img/accessible_web_edit_permissions.png)

### Share or embed the view

When you're ready to share, go to the view in Tableau Server or Tableau Cloud and click the Share button in the view toolbar to copy the link or share with a user on the site. The view toolbar and navigation panel are supported for conformance, and include a "Skip to Content" option for keyboard navigation as well as a focus indicator.

Alternately, views can be embedded in the HTML code of a WCAG-conformant web page. For more information about how to embed views, see [Embed Views into Webpages](https://help.tableau.com/current/pro/desktop/en-gb/embed.htm).

#### Sample embed code

<script type='text/javascript' src='http://_Your\_Server_/javascripts/api/viz\_v1.js'></script>
<div class='tableauPlaceholder' style='width: 1256px; height: 818px;'>
  <object class='tableauViz' width='1256' height='818' style='display:none;'>
    <param name='host\_url' value='http%3A%2F%2F_Your\_Server_%2F' /> 
    <param name='site\_root' value='' />
    <param name='name' value='_name of the visualization_' />
    <param name='tabs' value='yes' />
    <param name='showShareOptions' value='true' />
  </object>
</div>

In a view URL:

`https://myserver/t/Sales/views/MyCoSales/SalesScoreCard?embed=y`

Embedded views must be rendered on the browser (not the server)

Server-rendered views are less accessible than client-rendered views. To ensure an embedded view is rendered in the browser, make sure the view has fewer than 1,000 marks, or set _render_ to _true_ in the URL for the embedded view.

For example:

`http://localhost/views/Supplies/MyView?:render=true`

Client-side rendering is enabled (_true_) by default.

### About permissions

Users who need access to the underlying data will need the proper site role and permissions to view and interact with your embedded views. This includes having access to the projects and workbooks that contain the views. At the minimum, your users need View and Download Summary Data permissions. The ability to view the underlying data is necessary for users who use screen readers.

Users viewing the embedded view should have:

- Site role of Explorer, Viewer or Guest.
    
    **Note**: The Viewer site role is more limited and won't be able to use filters or view the Full Data tab.
- **View** permission for the project that the workbook is in.
- **View** permissions for the workbook and its views.
- **Download Summary Data** permission to read the underlying data in the view on the Summary tab of the View Data window.
- **Download Full Data** permission if the user needs to be able to read all of the available data in the data source on the Full Data tab of the View Data window.

For information about how to set permissions for workbooks and views, see [Set Content Permissions](https://help.tableau.com/current/online/en-gb/permissions.htm#set-permissions) in the Tableau Cloud help.

### Test the view

Test your embedded view using [keyboard shortcuts for embedded views](https://help.tableau.com/current/pro/desktop/en-gb/access_keyboard_navigation.htm). Provide your users with this information in your user documentation.