---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f033b8f01af23bb641a548a8509dbc9f45bb153a1756005a269df9aa611c750
title: Create a Map Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_element_map_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_element_map_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c48231f0ef56bd84c353dc87e4d855cfc021779c4eb6eff8d120bf2ca6d7b7d2
description: Map widgets illustrate the geographical location of a data variable. Color progression or bubble size is used to represent value in each region of the map—the darker the color, or the bigger the bubble, the higher the value. You can use map widgets to illustrate which areas within selected locations have the most or least data. For example, where in the world do you gain the most page views.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Map Widget

Map widgets illustrate the geographical location of a data variable. Color progression or bubble size is used to represent value in each region of the map—the darker the color, or the bigger the bubble, the higher the value. You can use map widgets to illustrate which areas within selected locations have the most or least data. For example, where in the world do you gain the most page views.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d75772e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d75772e38 ">To create a widget </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75772e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

1. Navigate to **Visualize**.
2. Select the dashboard and then the page you want to add a widget to.
3. To edit the selected page, click the pencil icon.
4. To add a new widget, click the **+** icon.
5. Within the **Charts** section, click **Maps**.

A new map widget is added to your page. These editing options are available within the **Data** tab:

- **Name** — Name your widgets so that you can easily find your widget when using other features in the system, such as Advanced Export. You can click the eye icon next to the widget name to hide your widget title from displaying on the page. Select the type of map you want to use. To see additional options, such as different regions or countries, click **More**.
- **Map** — Alternatively, you can select or search for the country or region you want to display.
- **Additional Granularity** — Add further granularity to the map by breaking it down by City or Zip Code. If selected, these options are available:
    - **Load when zoomed** — Selecting this checkbox aggregates the data at the city or ZIP code level when zoomed in to an area. You can select to load all the granularity levels even when you’re not zoomed in. However, this selection adds a limit of up to 400 measurement values to ensure that the widget’s performance stays intact.
    - **Include Partially Mapped Data** — By default, Marketing Cloud Intelligence cleans unknown data. When you select this checkbox, you add this data back in and include the data in the map widget.
- Add data to the map widget. You can add one measurement and one dimension. Select the measurement you want to display by clicking the + icon. A dimension is automatically selected depending on the map you add. However, you can remove the selected dimension and add a different one.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note When you select a regional map, a filter is automatically added to the widget to filter the data to the countries within the region. You can add or remove countries within the filter tab.

After you finish configuring the **Data** tab, you can configure the **Design** tab. These options are available:

- **Show Legend** — Select this checkbox to display a bar in the Y axis that illustrates the meaning of the color gradient within the map widget.
- **Floating Legend** — Select this checkbox to make the legend float on top of the map. When this checkbox isn’t selected, the legend appears static underneath the map.
- **Legend Position** — Select where you want your legend to appear within the widget. You can position the legend horizontally or vertically.
- **Data Layer Style** — Select how the geolocations you have data for are displayed. These suboptions are available:
    - **Area** — Colors the entire area that has data. The more data you have in the geolocation, the stronger the color is.
    - **Bubbles** — Bubbles appear in the center of the area you have data. The more data you have in the geolocation, the larger and more opaque the bubble is.

After you finish customizing your map widget, these options are available while viewing the widget:

- You can double-click an area on the map to zoom in to that area. There are also zoom in and zoom out buttons in the widget.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note If an admin user saves the page while the widget is zoomed in, the widget remains zoomed in.
- You can search for specific areas within the search bar in the widget. The results in the dropdown list are sorted by the measurement value, so you can always find the most impactful regions fast.

#### See Also

- [Design Your Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_design.htm&release=264.0.0&type=5 "The Design tab provides capabilities to further tailor the appearance of specific widgets on your page. You can make the widget stand out more by modifying the background and changing fonts. Widget design is based on your pre-determined page theme, so your page’s design is always cohesive and put together.")