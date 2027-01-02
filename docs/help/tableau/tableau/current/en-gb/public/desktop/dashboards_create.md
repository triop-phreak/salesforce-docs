---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bde6145bdeff9f91e156b65acf1fb314a9e1663ff192d008de65f3436a7070c7
title: Create a Dashboard
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/dashboards_create.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/dashboards_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8efdca313efeb7a0f51a2d75dd9dd4f7dbbd5cf37aa7745378f1051a75ed9e0
description: Create a dashboard by combining sheets, adding objects, and setting interactivity.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Create a Dashboard

After you've created one or more sheets, you can combine them in a dashboard, add interactivity and much more. For a step-by-step demonstration of this process, watch the [Building Dashboards in Tableau Desktop](https://www.tableau.com/en-gb/node/106947?playlist=509089) training video (4 mins).

**Tip:** To quickly get up and running, see [Use Accelerators to Quickly Visualise Data](https://help.tableau.com/current/public/desktop/en-gb/accelerators.htm).

For related resources and videos, see [Building Dashboards in Tableau Desktop](https://www.tableau.com/en-gb/node/106947?playlist=509089).

## Create a dashboard, and add or replace sheets

You create a dashboard in much the same way you create a new worksheet.

1. At the bottom of the workbook, click the New Dashboard icon:
    
    ![The New Dashboard icon.](/tableau/current/en-gb/public/desktop/en-gb/Img/web_author_new_dashboard_icon.png)
2. From the Sheets list at left, drag views to your dashboard at right.
    
    ![Viz with the Forecast sheet highlighted and an arrow indicating that it can be dragged into the view.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_create.png)
3. To replace a sheet, select it in the dashboard at right. In the Sheets list at left, hover over the replacement sheet, and click the Swap Sheets button.
    
    ![Option to swap sheets in Tableau Dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_swap_sheets.png)
    
    **Note:** When you replace a sheet, Tableau retains any padding, border or background colour. However, you may need to adjust sheet size if content differs significantly. You may also need to delete dashboard items specific to the previous sheet, such as filters, which become blank.

## Add interactivity  

You can add interactivity to dashboards to enhance users' data insights. Try these techniques:

- In the upper corner of sheet, enable the Use as Filter option to use selected marks in the sheet as filters for other sheets in the dashboard.
    
    ![A map of the Northeastern United States in Tableau Cloud with states colour-coded in blue and orange shown with the option to use as filter.](/tableau/current/en-gb/public/desktop/en-gb/Img/action_dashboards4_web.png)
- When authoring in Tableau Desktop, add actions to use multiple sheets as filters, navigate from one sheet to another, display web pages and more. For details, see [Actions and Dashboards](https://help.tableau.com/current/public/desktop/en-gb/actions_dashboards.htm).

## Add dashboard objects and set their options  

In addition to sheets, you can add dashboard objects that add visual appeal and interactivity. Here is some guidance about each type:

- Horizontal and Vertical objects provide [layout containers](https://help.tableau.com/current/public/desktop/en-gb/dashboards_refine.htm#Use_a_layout_container) that let you group related objects together and fine-tune how your dashboard resizes when users interact with them.
- Text objects can provide headers, explanations and other information.
    
    **Note:** Rich text formatting supporting live hyperlinks in a text box is supported only on the web.
- Image objects add to the visual flavor of a dashboard, and you can link them to specific target URLs. (While Web Page objects can also be used for images, they are better for complete web pages. The Image object provides image-specific fitting, linking and alt-text options.)
- Web Page objects display target pages in the context of your dashboard. Be sure to review [these web security options](#Be_security-savvy), and be aware that some web pages don't allow themselves to be embedded – Google is one example.
    
    **Note:** For security reasons, your Tableau administrator may prevent Web Page and Image objects from displaying target URLs.
- Blank objects help you adjust spacing between dashboard items.
- Navigation objects let your audience navigate from one dashboard to another, or to other sheets or stories. You can display text or an image to indicate the button's destination to your users, specify custom border and background colours and provide informational tooltips.
- Download objects let your audience quickly create a PDF file, PowerPoint slide or PNG image of an entire dashboard, or a crosstab of selected sheets. Formatting options are similar to Navigation objects.
    
    **Note:** Crosstab download is possible only after publishing to Tableau Cloud or Tableau Server.
- [Extension](https://help.tableau.com/current/public/desktop/en-gb/dashboard_extensions.htm) objects let you add unique features to dashboards or integrate them with applications outside Tableau.
- [Pulse Metric](https://help.tableau.com/current/online/en-gb/pulse_create_metrics.htm#dashboard-object) objects let you embed existing metric cards in your dashboard. The metrics that you can add are connected to the same published data sources that are used by the workbook.

### Add an object

From the Objects section at left, and drag an item to the dashboard on the right:

![Arrow showing how to add a web page to a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_object_drag1.png)

### Copy objects

You can copy and paste objects either within the current dashboard or from dashboards in other sheets and files. You can even copy objects between Tableau Desktop and Tableau in your web browser.

You can't, however, copy the following:

- Sheets in a dashboard
- Items that rely on a specific sheet, such as filters, parameters and legends
- Layout containers with something you can't copy inside them, like a sheet or filter
- Objects on a device layout
- Dashboard titles

**Tip:** In addition to the menu commands described below, you can also use the standard keyboard shortcuts for copying and pasting on your operating system.

1. Select a dashboard object, and from the object menu, select Copy Dashboard Item. Or from the main menu, select Dashboard > Copy Selected Dashboard Item.
    
    ![Dashboard object context menu expanded with the Copy Dashboard Item option selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_copy_object.png)
2. Go to the dashboard where you want to paste the object. Then either select nothing to paste in the upper-left corner of the dashboard, or select an existing item to paste next to.
3. In Tableau Desktop, choose File > Paste. In a browser, either choose Edit > Paste or use the keyboard shortcut for pasting.
4. The object is pasted 10 pixels below and to the right of the upper-left corner of the dashboard or the selected object. To move the pasted object, drag the handle at the top.
    
    ![Copy or move bar highlighted in a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_copy_move.png)

**Note:** Copied Show/Hide buttons may target the original object or be disabled. For instructions on how to fix this, see [Show and hide objects by clicking a button](#Show).

### Set options for objects

Click the object to select it. Then click the arrow in the upper corner to open the shortcut menu. (The menu options vary depending on the object.)

![Viz context menu on a dashboard.](/tableau/current/en-gb/public/desktop/en-gb/Img/ds-editobject.gif)

### Detailed options for Image objects

With the Image object, you can either insert image files into dashboards or link to images posted on the web. In either case, you can specify a URL the image opens when clicked, adding interactivity to your dashboard.

**Notes:** URLs for web-based images require the HTTPS prefix for improved security. For image URLs with other prefixes, use the Web Page object.  
Tableau blocks the loading of SVG files that contain scripts for security reasons. If your image object contains a script, remove the script from the SVG file or save the image in a different format, such as .png or .jpeg.

1. From the Objects section at left, drag an Image object to your dashboard at right. Or, on an existing Image object in a dashboard, click the pop-up menu in the upper corner, and choose Edit Image.
2. Click either Insert Image File to embed an image file into the workbook or Link to Image to link to a web-based image.
    
    Consider linking to a web-based image when:
    
    - The image is very large and your dashboard audience will view it in a browser. (Unlike web-based images, inserted images must be downloaded every time a sheet opens, slowing performance.)
    - The image is an animated GIF file. (Inserted images don't support animated GIFs.)

![Edit image object dialog box.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_web_image.png)

4. If you're inserting an image, click Choose to select the file. If you're linking to an image, enter its web URL.
5. Set remaining image fitting, URL linking and alt text options. (Alt text describes the image in screen-reading applications for improved accessibility.)

### Detailed options for Navigation and Download objects

Navigation and Download objects have several unique options that help you visually indicate a navigation destination or file format.

![Example of a dashboard text button that overlaps a map of the United States with the following text: open the flight delays viz.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_button_text.png)

A navigation button using text for the button style

1. In the upper corner of the object, click the object menu and choose Edit Button.
    
    ![Button menu expanded and the Edit Button option selected.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_button_edit.png)
2. Do one of the following:
    - From the Navigate to menu, choose a sheet outside the current dashboard.
    - From the Export to menu, choose a file format.
3. Choose image or text for Button Style, specify the image or text you want to appear, and then set related formatting options.
4. For Tooltip text, add explanatory text that appears when viewers hover over the button. This text is optional and typically best used with image buttons. (For example, you might enter "Open Sales viz" to clarify the destination for a navigation button that appears as a miniature sales chart.)

**Note:** When viewing a published dashboard, simply clicking a button navigates or exports. When authoring a dashboard, however, you need to Alt-click (Windows) or Option-click (macOS).

### Show and hide objects by clicking a button

Show/Hide buttons let dashboard viewers toggle the visibility of dashboard objects, revealing them only when necessary.

#### How hidden objects affect layouts

When a floating object is hidden, it simply reveals any objects beneath it. Show/Hide buttons can be particularly helpful when you want to temporarily hide a floating group of filters to reveal more of a visualisation.

![A floating dashboard container hidden to show more of the visualisation.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_showhide.png)

When a tiled object is hidden, the results depend on the object's level in the layout hierarchy.

- In most cases, you'll want to place objects you plan to hide in a Horizontal or Vertical layout container, because hidden objects will have their space filled in by other objects in the container.
- By contrast, in the Tiled layout container at the very top of the layout hierarchy, a hidden object leaves blank space behind.

#### Add and configure a Show/Hide button

1. Select a dashboard object.
2. From the pop-up menu in the upper corner of the object, select Add Show/Hide Button.
    
    ![Dashboard container context menu with option to Add Show/Hide Button.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_showhide_add.png)
3. From the button menu, choose Edit Button.
    
    ![Context menu with option to Edit Button.](/tableau/current/en-gb/public/desktop/en-gb/Img/dashboard_showhide_edit.png)
4. Set these options:

- Dashboard Item to Show/Hide specifies the target object. (An object can be the target of only one Show/Hide button at a time. Choose None if you want to target the object with another Show/Hide button.)
- Button Style specifies whether image or text displays for the button.
- Button Appearance specifies how the button looks when the item is both shown and hidden. Click Item Shown and Item Hidden to choose different images or text for each state.
- Tooltip text provides explanatory text that appears when viewers hover over the button. (For example, you might enter "Show or hide filters" for a container with filter menus.)

6. If necessary, drag the button to a different location or resize it to better fit your layout.

**Note:** When viewing a published dashboard, simply clicking a Show/Hide button toggles object visibility. When authoring a dashboard, however, you need to Alt-click (Windows) or Option-click (macOS).

### Security for Web Page objects

If you include Web Page objects in your dashboard, you can optimize security by doing the following.

#### Use HTTPS protocol when possible

As a best practice, use HTTPS (https://) in your URLs. This ensures that the connection from your dashboard to the web page is encrypted. Also, if Tableau Server is running HTTPS and you use HTTP in the URL, your users' browsers won't be able to display the web page that the URL points to. If you don't specify a protocol, HTTP will be assumed.

#### Security options for Web Page objects (Tableau Desktop only)

Choose Help \> Settings and Performance > Set Dashboard Web View Security, and set the options below. (In some organisations, these options are controlled across all machines by a Tableau administrator.)

Note: Any changes you make to these security options apply to both existing and newly created web page objects.

- **Enable JavaScript** Allows JavaScript support in the web view. Clearing this option may cause some web pages that require JavaScript to function improperly in the dashboard.
- **Enable Plug-ins** Enables any plug-ins the web page uses, such as an Adobe Flash or QuickTime player.
- **Block Pop-ups** When selected, blocks pop-ups.
- **Enable URL Hover Actions** Allows URL hover actions. For more information, see [URL Actions](https://help.tableau.com/current/public/desktop/en-gb/actions_url.htm).
- **Enable Web Page Objects and Web Images** Allows the display of target URLs in Web Page and Image objects. If you deselect this option, Web Page objects and Image objects that link to the web remain in the dashboard but show no content.