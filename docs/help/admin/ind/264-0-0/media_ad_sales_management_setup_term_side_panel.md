---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c0b1711992ba8041a4d511f9c38549ce1e902fab47a824544f0f1bc41cc9e05
title: Configure Side Panel for Term-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_term_side_panel.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_term_side_panel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb97c04a0bfe80a11a3e481700ea1dbf6f6e90f8a764aa5edb4a6bdef43f55b5
description: To show sales reps the relevant information for term-based products, configure the Line Item Details and Attributes tabs. These tabs appear in a side panel when a sales rep opens a term-based product line item in a media plan.
products:
  - Media
release: "264"
---
# Configure Side Panel for Term-Based Products

To show sales reps the relevant information for term-based products, configure the Line Item Details and Attributes tabs. These tabs appear in a side panel when a sales rep opens a term-based product line item in a media plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11341e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11341e38 ">To configure media type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11341e38 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Ad Availability View Configurations**.
2. On the ad availability view configurations records page, click **New**.
3. Create a record with these details: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d11341e83-option" id="d11341e87">Configuration Type</th>

            <td style="vertical-align:top;" headers="d11341e83-desc d11341e87">Screen</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d11341e83-option" id="d11341e96">Is Active</th>

            <td style="vertical-align:top;" headers="d11341e83-desc d11341e96">Yes</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d11341e83-option" id="d11341e105">Media Type</th>

            <td style="vertical-align:top;" headers="d11341e83-desc d11341e105">Subscription Services</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d11341e83-option" id="d11341e114">Configuration Key</th>

            <td style="vertical-align:top;" headers="d11341e83-desc d11341e114">Sidepanel</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d11341e83-option" id="d11341e123">Configuration Value</th>

            <td style="vertical-align:top;" headers="d11341e83-desc d11341e123">
              <p><code>{ "tabsMetadata": [ { "label": "Line Item Details", "isVisible": true,
                  "flowApiName": null, "key": "lineitemdetails", "isSelected": true }, </code></p>
              <p><code>{ "label": "Attribute", "isVisible": true, "key": "attributes",
                  "flowApiName": null, "isSelected": false } ]}</code></p>
            </td>

          </tr>
        </tbody></table>
4. Save your changes.