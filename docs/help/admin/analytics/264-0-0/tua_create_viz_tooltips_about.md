---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0e25376a652d83207290d4bcdc3a1421a4fd541dc7bdf7e8295d819bc8eb467
title: Tooltips in Tableau Next Visualizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_viz_tooltips_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz_tooltips_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a36b986fb6c00461112f77715643d54bdc71249f3da95353c1959e2168d0e26e
description: Gain deeper insights into your data by reviewing additional context for a data mark in a Tableau Next visualization with custom tooltips. By default, a tooltip includes information based on the fields in the visualization. Customize the tooltip to control its content and appearance.
products:
  - Tableau Next
release: "264"
---
# Tooltips in Tableau Next Visualizations

Gain deeper insights into your data by reviewing additional context for a data mark in a Tableau Next visualization with custom tooltips. By default, a tooltip includes information based on the fields in the visualization. Customize the tooltip to control its content and appearance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

This table describes the content, formatting, appearance, and display options that you can configure in a custom tooltip.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35459e59">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35459e62">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e59 ">Font</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e62 ">
              <p style="margin-bottom:0;">Select a font type and font size. Select a text color from the
                <strong class="uicontrol">Default</strong> palette, or define a custom color with the color
                picker or a Hex or RGB value.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e59 ">Text formatting</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e62 ">
              <p style="margin-bottom:0;">Apply bold, italic, or underline formatting to selected text. Click <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:20px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tooltip_clearformatting.png" alt="Clear formatting button in the Edit Tooltip dialog box"></span> to clear the formatting.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e59 ">Alignment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e62 ">
              <p style="margin-bottom:0;">Align text to the left, center, or right.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e59 ">Fields and parameters</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e62 ">
              <p style="margin-bottom:0;">Insert fields used in the visualization and parameters defined in the semantic data
                model.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e59 ">Background</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e62 ">
              <p style="margin-bottom:0;">Select a background color from the <strong class="uicontrol">Default</strong> palette, or
                define a custom color with the color picker or a Hex or RGB value. Adjust the
                background opacity.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e59 ">Settings</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e62 ">
              <p style="margin-bottom:0;">Choose whether to show the tooltip and command buttons. Command buttons allow you
                to include or exclude data directly from a mark.</p>
            </td>

          </tr>
        </tbody>
      </table>

Keep these factors in mind when reviewing the content of a default tooltip:

- When the Marks card is divided into sections, each mark’s tooltip includes fields from the section associated with its pane and from the All section.
- In a map that uses a combination of latitude and longitude fields to position marks, the tooltip includes the underlying latitude and longitude fields.

## Customize Tooltips in Tableau Next Visualizations

Customize a tooltip to give analysts useful context as they examine a data mark in a visualization. Choose which fields and parameters to include, format the content to make key details easy to scan, and add command buttons that analysts can use to include or exclude data directly from the mark.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35459e224">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e224 ">To customize tooltips in Tableau Next visualizations:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35459e224 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

              </tr>
            </tbody>
          </table>

1. In a visualization, click **Tooltip** on the **Marks** card.
2. In the **Edit Tooltip** dialog, customize the tooltip content.
    1. Add fields used in the visualization.
    2. Add parameters defined in the semantic data model.
    3. Add text to provide context about the displayed data.
3. Format the tooltip text by choosing a font and size, applying text styles, and setting the alignment.
4. Customize the text color, background color, and background opacity.
5. Choose whether to show the tooltip.
6. Choose whether to show the **Include** and **Exclude** command buttons.

![Visualization in Tableau Next with custom tooltip settings in Edit Tooltip dialog box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_viz_tooltip.png)