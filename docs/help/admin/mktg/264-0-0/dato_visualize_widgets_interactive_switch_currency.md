---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40183e7504882ef2ba310006dc30d58202cdc7e05410e14c762358c4c2c2dfe8
title: Create a Switch Currency Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_interactive_switch_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_interactive_switch_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6173c48cac5736fa334e02d4130d9d1a89f6fdfdb3d8fa79bd3e13db88b1d1d4
description: A switch currency widget is a type of interactive filter widget available in the widget library. With this widget you can switch the currency for all currency-metrics on the page.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Switch Currency Widget

A switch currency widget is a type of interactive filter widget available in the widget library. With this widget you can switch the currency for all currency-metrics on the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90492e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90492e38 ">To create a switch currency widget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90492e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. Navigate to **Visualize**.
2. Select the dashboard, and then select the page you want to add a widget to.
3. To edit the selected page, click the pencil icon.
4. To add a new widget, click the **+** icon.
5. Scroll down to the **Interactive** section and click **Switch Currency**.

A new switch currency widget is added to your page from which you can preview any change that is made to the widget. These options are available in the **Data** tab:

- **Source Currency** — The default source currency is the currency setup in your workspace.
- **Target Currencies** — These are the currencies you want to switch to. The default target currency is the source currency. You can remove it once other currencies are added.
- **Set Default Values** — Define the default currency used each time the page loads.
- **Apply to Specific Widgets** — Apply the switch currency widget selections to specific widgets on the page. If no widgets are selected, then the switch currency widget is applied to all the widgets on the page.
- **Retain User Selection** — This checkbox is selected by default. It automatically saves the switch currency widget settings that are applied per user to a page or dashboard. Then, when switching between dashboards or pages, the same settings appear. If you don’t want to save the switch widget selections per user, clear this checkbox.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Currency conversions only apply to mapped currency type measurements. Therefore, for the conversion to work on calculated measurements, they must contain mapped currency type measurements.

After you finish configuring the **Data** tab, configure the **Design** tab. These options are available:

- **List Display** — If you selected List as the filtering display, select how to display the list:
    - **Vertical** — Lists the filter selections on individual rows.
    - **Horizontal** — Lists the filter selections one after the other, on the same row.
- **Show Search Box** — Select to insert a search box into the widget so that you can search for specific currencies to filter by.

You can further tailor the appearance of the switch currency widgets on your page with the options available in the design tab.

Watch this video for more information about the switch currency widget:

#### See Also

- [Design Your Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_design.htm&release=264.0.0&type=5 "The Design tab provides capabilities to further tailor the appearance of specific widgets on your page. You can make the widget stand out more by modifying the background and changing fonts. Widget design is based on your pre-determined page theme, so your page’s design is always cohesive and put together.")
- [Video: Switch Currency Widget](https://salesforce.vidyard.com/watch/nzs9XhwKPnfU1EM3mii2S2)