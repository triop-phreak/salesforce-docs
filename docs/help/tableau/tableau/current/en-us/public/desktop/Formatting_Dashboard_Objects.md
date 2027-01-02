---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5110642799f996bb61b4b6411a9f4a3a78de2cc26cd6496ed48a8924c6ffc3be
title: Format Dashboard Objects
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/Formatting_Dashboard_Objects.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/Formatting_Dashboard_Objects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 214609c652221472fd4d5c182f4fc76f3686e1c3e92c01e1a9fa4f9785889e7a
description: Format dashboard objects with padding, borders, background shading, and rounded corners.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Format Dashboard Objects

You can format your dashboard objects to create a modern, polished look for your dashboards. Use padding to add white space in and around your dashboard objects. Use borders and background shading to help distinguish and group related items, making your dashboard easier to navigate. Starting in Tableau 2026.1, you can use the corner radius setting to apply rounded corners to individual items like worksheets, text boxes, and images.

![A dashboard object with rounded corners applied. A: Top left and top right corner radius set to 12 and bottom left and bottom right corner radius set to 0. B: All corners equal and set to 12. C: All corners equal and set to 300.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_roundedcorners.png)  
A dashboard object with rounded corners applied.  
**A:** Top left and top right corner radius set to 12 and bottom left and bottom right corner radius set to 0. **B**: All corners equal and set to 12. **C**: All corners equal and set to 300.

![Padding, borders, and background colors around dashboard containers.](/tableau/current/en-us/public/desktop/en-us/Img/dashboard_spacing_concepts.png)  
A dashboard object with border and padding styling.  
**A**: Outer padding, **B**: blue border, and **C**: inner padding with a light blue background (shading) applied.  

## Round the corners of a dashboard item

1. Open a dashboard in Tableau. If you're using Tableau Desktop, make sure you're using Tableau version 2026.1 or later.
2. Select the dashboard object that you want to format.
3. In the Layout pane, locate the Corner Radius settings.

Expand the dropdown menu and enter a value for the corner radius or use the arrows to increase or decrease the values.

- To give all corners the same rounding, select All corners equal.
- To specify different values for each corner, deselect All corners equal and enter individual values for the top-left, top-right, bottom-left, and bottom-right corners.  
      
    ![The Corner Radius dropdown menu with options to edit values for top left, top right, bottom left, bottom right, or keep all corners equal.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_cornerradiusmenu.png)
    
    Tableau clips the content of the object so it stays within the rounded corners, ensuring a clean appearance.

### Design tips for rounded corners

- **Keep it simple:** For most dashboards, a consistent moderate corner radius across all objects looks best.
- **Check your containers:** Items within vertical or horizontal containers won't get clipped by the container's rounded corners. Apply rounding directly to the individual items inside the container.
- **Add inner padding to clipped content:** If the rounded corners cause too much content to be clipped, you can add inner padding to restore some space.
- **Prioritize dashboard-level styling:** Use the Dashboard formatting menu rather than the object-level styling. This ensures a cleaner, more unified look across your entire layout.
- **Verify your exports**: When you export your dashboard to a PDF or image, check to make sure the rounded corners match what you see in the browser or on your desktop.

## Add padding to a dashboard item

Outer Padding creates space between dashboard objects to help visually separate your visualizations and reduce dashboard clutter.

Inner Padding creates space between the container's border and the visualization. This helps ensure that marks are not cut off or obscured by the border.

1. Open a dashboard in Tableau.
2. Select the dashboard object that you want to modify.
3. In the Layout pane, locate the Outer Padding and Inner Padding settings.
4. Enter a value for the padding or use the arrows to increase or decrease the values.

- To give all sides the same padding, expand the dropdown menu and select All sides equal.
- To specify different values for each side, deselect All sides equal and enter individual values for the top, bottom, left, and right sides.  
    ![An Outer Padding menu with an All sides equal checkbox and numeric input fields for top, bottom, left, and right padding.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_paddingsettings.png)

### Design tips for spacing your dashboard items

- **Customize side padding for precision:** Deselect All sides equal to adjust padding for a single side, allowing you to align objects with pixel-perfect accuracy.
- **Eliminate gaps for seamless designs**: Set outer padding to zero for adjoining items to create a unified, continuous look between layout elements.

![](/tableau/current/en-us/public/desktop/en-us/Img/formatting_innerpadding0.png)  
Inner padding set to 0.  

![Dashboard object with inner padding set to 50.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_innerpadding20_299x390.png)  
Inner padding set to 50.

![Dashboard objects side by side with both outer padding set to 0.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_outerpadding0.png)  
Outer padding with all sides for both dashboard objects set to 0.

![Outer padding with all sides for both dashboard objects set to 20.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_outerpadding20_-_Copy.png)  
Outer padding with all sides for both dashboard objects set to 20.

## Add borders and background shading to a dashboard item

While padding helps to precisely space items on the dashboard, borders and background colors help to visually highlight them.

**Note**: If you can't change the border or background color for a particular dashboard item, change its [formatting at the worksheet level](https://help.tableau.com/v0.0/pro/desktop/en-us/formatting_worksheet.htm).

1. Open a dashboard in Tableau.
2. Select the dashboard object that you want to modify.
3. In the Layout pane, locate the Border and Background settings.
    
    - Select the desired border style, weight, and color.
    - Select the desired background color and opacity.
    
    ![Dashboard layout formatting option for Border and Background.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_dashboard_border_background.png)
    
    To learn more about sizing your dashboard objects and creating a polished, professional dashboard, see [Size and Lay Out Your Dashboard.](https://help.tableau.com/v0.0/pro/desktop/en-us/dashboards_organize_floatingandtiled.htm)