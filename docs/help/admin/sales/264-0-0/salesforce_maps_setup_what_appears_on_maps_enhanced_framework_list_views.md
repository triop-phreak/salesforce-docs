---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: daa1c4c62d7cf98d062da1edf8252a9df6f3efc05c3e36246beb59cea196fcf8
title: List Views in the Enhanced User Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_what_appears_on_maps_enhanced_framework_list_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_what_appears_on_maps_enhanced_framework_list_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fed5238642796f26db9814a36a5b5e1558dc92a03649e035f7685252149d27c
description: Act on specific markers in a modernized list view experience. Identify how list views differ from the legacy Salesforce Maps framework so that you can better support your reps as they become accustomed to the enhanced framework.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# List Views in the Enhanced User Experience

Act on specific markers in a modernized list view experience. Identify how list views differ from the legacy Salesforce Maps framework so that you can better support your reps as they become accustomed to the enhanced framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:15.94896331738437%">
        <col style="width:84.05103668261563%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5587e58">List View Function</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5587e61">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="List View Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e58 ">General functionality</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e61 ">Salesforce inactivated duplicate locales for Finland, France, Germany, Ireland, and
            Spain. The enhanced user experience complies with this standard.</td>

        </tr>
        <tr class="">
          <td data-label="List View Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e58 ">Selected markers</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e61 ">
            <ul>
              <li>The Selected tab is Selected Markers in the enhanced framework and always appears in
                list views.</li>

              <li>In addition to replacing selected markers, reps can add markers within Selected
                Markers.</li>

              <li>To remove markers from Selected Markers, select those markers and click <strong class="uicontrol">Clear
                  Markers</strong>.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="List View Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e58 ">Reference points</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e61 ">
            <ul>
              <li>After reps set a reference point, they can calculate distances from the reference point
                for up to 10,000 markers.</li>

              <li>Calculating distances requires list views to include distance fields, such as Drive
                Distance and Drive Time, or just Distance.</li>

              <li>When reps set a reference point from a marker in list views, that marker’s row appears
                highlighted.</li>

              <li>When driving directions aren’t available, such as when a body of water separates start
                and end locations, a warning message appears.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="List View Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e58 ">Filters</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e61 ">
            <ul>
              <li>Advanced Search is Filters in the enhanced framework. Improved filter functions exclude
                redundant search functions.</li>

              <li>When list views include compound fields that store overlapping details, such as Address
                and Street fields, filter options include just one of those fields.</li>

              <li>Field filter operators correspond with field types.</li>

              <li>Groups of fields help reps filter more efficiently.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="List View Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e58 ">Mass actions</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e61 ">
            <ul>
              <li>Mass Action buttons, including Export, remain in a disabled state until your reps select a row. To add the checkbox field, configure the Maps list view settings. See <a href="https://help.salesforce.com/s/articleView?id=000381362&amp;type=1&amp;language=en_US" target="_blank">Configure the Maps List View</a> in <cite>Salesforce Knowledge</cite>.</li>

              <li>If your reps select markers and then apply filters or perform a search, they lose their
                selections.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="List View Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e58 ">Formula and text area fields</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d5587e61 ">
            <ul>
              <li>Details in Formula, Text Area, Rich Text Area, and Long Text Area fields appear in single lines
                with a maximum column width of 500 pixels.</li>

              <li>Images in rich text area fields don’t appear.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>