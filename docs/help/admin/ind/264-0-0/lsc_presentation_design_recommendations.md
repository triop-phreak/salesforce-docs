---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d39f36be42162d18faaa0a4f9e5bca70f05952b5e41d4df1615d9d7efa766b5
title: Design Recommendations for Presentations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_design_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_design_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ff4485fc733ffe66bb8210ee5195e04aea922162a5f1340cd735fff8fdf9339
description: Follow these design recommendations when you create presentation source files for Life Sciences Customer Engagement so that your content doesn't conflict with player controls during presentations.
products:
  - Life Sciences
release: "264"
---
# Design Recommendations for Presentations

Follow these design recommendations when you create presentation source files for Life Sciences Customer Engagement so that your content doesn't conflict with player controls during presentations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Reserved Regions in the Presentation Player

The presentation player reserves certain regions of the page for navigation controls, reaction capture, and menus. Avoid placing interactive content in these regions, because player controls can overlap content or intercept taps. The regions that are active depend on your Salesforce admin's presentation settings and presentation records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:36.36363636363637%">
          <col style="width:27.27272727272727%">
          <col style="width:36.36363636363637%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38599e74">Page Region</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38599e77">Approximate Size</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38599e80">Presentation Player Behavior</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Page Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e74 ">Top-left or bottom-left corner</td>

            <td data-label="Approximate Size" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e77 ">170 px wide</td>

            <td data-label="Presentation Player Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e80 ">
              <p>The icon that opens the player menu overlaps content in this corner.</p>
              <p style="margin-bottom:0;">When drawing
                tools are enabled, the paintbrush icon to open the drawing tools canvas can also appear in
                this area.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Page Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e74 ">Bottom of the page</td>

            <td data-label="Approximate Size" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e77 ">6% of player height</td>

            <td data-label="Presentation Player Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e80 ">When your Salesforce admin turns off the menu icon, users open the player menu by
              tapping or clicking the bottom of the page.</td>

          </tr>
          <tr class="">
            <td data-label="Page Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e74 ">Left or right sides, full height</td>

            <td data-label="Approximate Size" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e77 ">6% of player width</td>

            <td data-label="Presentation Player Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e80 ">When your Salesforce admin turns on feedback capture on this side of the page, taps or
              clicks record reactions instead of interacting with your content.</td>

          </tr>
          <tr class="">
            <td data-label="Page Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e74 ">Left and right sides, middle height</td>

            <td data-label="Approximate Size" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e77 ">5–15% from each edge</td>

            <td data-label="Presentation Player Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e80 ">Previous and next page arrows appear here.</td>

          </tr>
          <tr class="">
            <td data-label="Page Region" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e74 ">Bottom of the page</td>

            <td data-label="Approximate Size" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e77 ">300 px tall</td>

            <td data-label="Presentation Player Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d38599e80 ">When the player menu is open, it covers your content in this area.</td>

          </tr>
        </tbody>
      </table>