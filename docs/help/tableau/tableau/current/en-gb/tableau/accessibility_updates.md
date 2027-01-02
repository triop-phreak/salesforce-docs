---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e071ce604e3b73e919770b0f34e2ad2ac00317b8b159ae3b1fad2257d2ae0522
title: Accessibility Improvements Added by Release
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/en-gb/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16b721ee8fb2e34148cd9cd04260d48bd12eb7e22cc7aa6fa7902d08761c6161
description: "Note: To see all the features added by Tableau by release, use the Tableau Release Navigator"
---
[Skip to main content](#main-content)

# Accessibility Improvements Added by Release

> [!TIP]
> 
> **Note**: To see all the features added by Tableau by release, use the [Tableau Release Navigator.](https://help.tableau.com/current/tableau/en-gb/whatsnew_all.htm)

## Accessibility improvements added in Tableau 2026.3

### Expanded Viewer Controlled Themes

Viewer controlled themes is expanding to include visualisations. Viewers can choose between light and dark mode, with visualisations automatically adapting to the dark mode version of the author’s chosen colours.

### Accessible Dashboard Authoring

Authors can now navigate containers and position canvas elements using a new alphanumeric grid designed for assistive technologies. This update enables screen reader users to understand spatial layout and track canvas changes in real time.

## Accessibility improvements added in Tableau 2026.2

### Viewer Controlled Themes

Customers can select whether Tableau’s viewing portal appears in dark or light mode. This first ship point applies only to the toolbar and navigation areas.

### Expanded Accessible Visualisation Authoring

In the visualisation authoring experience, authors can use a context menu on each item in the dashboard authoring pane to move items to the canvas without a mouse. This update adds support for additional drop targets across the dashboard canvas.

## Accessibility improvements added in Tableau 2026.1

### Accessible Visualisation Authoring

Authors can now build web-based visualisations and arrange pills using only a keyboard and screen reader. This update creates a consistent accessibility experience for our customers by allowing users to generate insights without the need for a mouse.

## Accessibility improvements added in Tableau 2025.3

### Alt text for filters

Authors can provide context on what a filter changes about a dashboard or visualisation to people using screen readers.

To add alt text to a filter:

1. From the toolbar, select Worksheet, then Accessibility.
2. From the Filter Alt Text dropdown, select the desired filter.
3. Enter the alt text in the provided box.
4. Select OK.

### Screen reader announcement selection

Tableau Cloud, Tableau Server and Tableau Public authors can now customise how assistive technology announces marks in a visualisation. They can choose to use either mark metadata or mark tooltips for these announcements. By default, screen readers announce mark metadata, a decision we made because not all visualisations include tooltips.

To select mark tooltips for screen reader announcements:

1. From the toolbar, select Worksheet, then Accessibility.
2. Tick the Use mark tooltip for alt text on marks box.
3. Select OK.  
      
    ![Accessibility dialog box with callouts for adding alt text for filters (1) and using mark tooltips for alt text on marks (2).](/tableau/current/en-gb/tableau/en-gb/Img/alt_text_for_filters.png)  
    (1) Use alt text for filters.
    
    (2) Change screen reader announcement selection.

## Accessibility improvements added in Tableau 2025.1

### Take actions in visualisations

Users can now keep, exclude and sort data in a tooltip. They can also select and highlight marks on a viz without a mouse.

The ability to take actions in a visualisation without a mouse makes it possible for more people to explore, understand and act on their data. By using the Space, Enter and Arrow keys, you can keep, exclude and highlight specific marks.  
  
![Using a keyboard to navigate a mark where you can choose to keep only or exclude a mark.](/tableau/current/en-gb/tableau/en-gb/Img/access_actions.png)  
  

### Data model accessibility

With this update, users can use their keyboard to move among tables and related fields in the data model with the Arrow and Tab keys. A screen reader will read out information in tooltips and information about the tables you selected. For relationships, the screen reader will provide context. It tells you which tables to navigate to, depending on the table origin of the relationship.  
  
![Using a keyboard to move through tables and fields in a Tableau relationship data model.](/tableau/current/en-gb/tableau/en-gb/Img/access_data_model.png)  
  

### Accessibility Settings: Customise when informational alerts are automatically dismissed

By default, alerts used to provide non-critical information are automatically dismissed after five seconds. With this update, you can change the setting to increase the time to automatically dismiss or not automatically dismiss non-critical alerts.  
  
![Accessibility setting in Tableau Cloud allowing a user to opt not to automatically dismiss non-critical alerts.](/tableau/current/en-gb/tableau/en-gb/Img/access_settings.png)  
  

- To change this setting, go to My Account Settings in Tableau Cloud.
- Select the Settings tab and go to the Accessibility section.
- Select or deselect the box to automatically dismiss non-critical alerts.
- Use the arrow keys to increase or decrease the time to dismiss non-critical alerts.

## Accessibility improvements added in Tableau 2024.3

### Viz navigation: all online visualisation types

Users can now navigate Marks on all online visualisation types on Tableau Cloud by using a keyboard and other assistive technologies.

To activate the experience, go to a visualisation and press Enter.

1. Select Enter again to navigate the Marks.
2. Use the Arrow keys to navigate between headers, columns and rows.

If your visualisation has a dual axis, or if it's a scatter plot or map, an additional navigation affordance appears. Use the Arrow keys to move the focus to a group of marks and select Enter to navigate the marks in the group.

1. To navigate out of the text table, press Esc.

## Accessibility improvements added in Tableau 2024.2

### Viz navigation: all linear visualisations

Users can now use the keyboard to navigate marks in some visualisations, including bar and line charts, combo charts, heat maps and so on. Visualisations not included are scatterplots and maps. A customer using a screen reader will hear the information for each tooltip.

Linear visualisations follow a natural reading order, such as a line graph.  
  
![ A linear visualisation of a line graph.](/tableau/current/en-gb/tableau/en-gb/Img/linegraph.png)

Non-linear visualisations don't follow a natural reading order, such as a scatterplot.  
  
![A non-linear visualisation of a scatterplot.](/tableau/current/en-gb/tableau/en-gb/Img/scatterplot.png)  

To activate the experience, simply go to a text table.

1. Select Enter to access the visualisation.
2. Select Enter again to navigate the marks.
3. From there, use the Arrow keys to navigate between the columns, rows and headers.

## Accessibility improvements added in Tableau 2024.1

### Viz navigation: text tables

Users can now use only a keyboard and assistive technology to navigate the marks of a text table. A customer using a screen reader will hear the information for each tooltip.

To activate the experience, simply go to a text table.

1. Select Enter to access the visualisation.
2. Select Enter again to navigate the marks.
3. From there, use the arrow keys to navigate between the columns, rows and headers.

We updated the View Data experience so it can be opened using Shift + Enter.

## Accessibility improvements added in Tableau 2023.3

### Editable alt text

Users now have three ingress points for editing alternative text “alt text” on Cloud and Server. This includes a viz context menu on a dashboard in addition to the worksheet and Data Guide.  
  
![A viz context menu accessed on a dashboard with the Accessibility menu item selected.](/tableau/current/en-gb/tableau/en-gb/Img/accessibility_dashboardcontext.png)

This feature is now available on Tableau Desktop, including all three ingress points.

Alt text only impacts visualisations rendered online.

## Accessibility improvements added in Tableau 2023.2

### Card Accessibility Improvements

We moved content metadata to a pop-over widget to make it easier to discover. We also added full keyboard navigation (including selection and batch actions) to the grid view. These actions are now available in the mobile browser. We fixed the focus indicator to allow customers to navigate confidently through content.

### Editable alt text

Users can now edit the auto-generated alternative text, or “alt text”, on Tableau Cloud and Server. This can be done through the Data Guide and the Worksheet menu.  
  
![Edit alt text dialog box accessed through the Data Guide.](/tableau/current/en-gb/tableau/en-gb/Img/accessibility_alttext.png)

## Accessibility improvements added in Tableau 2023.1

### Auto-generated alternative text

Visualisations now have automatically generated alternative text for customers using screen readers. The alternative text is generated from a formula including the title, visualisation type, and information about the columns and rows.

### Left Feature Navigation

We removed duplication of labels and added context.

## Accessibility improvements added in Tableau 2022.4

### Thumbnail card links

We replaced complex URLs on thumbnail cards with the name of the content. For example, instead of a screen reader reading "https://help.tableau.com/current/pro/desktop/en-gb/accessibility\_dashboards.htm", it will read "Build Accessible Dashboards".

## Accessibility improvements added in Tableau 2021.3

### Keyboard navigation order

We updated the default navigation for visualisations to move generally from left to right, top to bottom. We also added a manual process for updating the tab order. See this help document for instructions.

### High-contrast colour palettes

We added high-contrast colour palettes for visualisations.  
  
![Edit colours dialog with the Colour Blind palette selected.](/tableau/current/en-gb/tableau/en-gb/Img/access_colorblindpalette.png)