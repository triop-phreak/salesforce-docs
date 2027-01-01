---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3234445f8c4335917e935b0929153b0bef1d87b71f5f7723195de9d7a81be8e
title: Add or Modify Tooltips for Column Headers in Summary Tab or Location and Subscriber Tables (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_or_modify_tooltips_for_column_headers_in_summary_tab_or_location_and_subscriber_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_or_modify_tooltips_for_column_headers_in_summary_tab_or_location_and_subscriber_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9189968f0d7897f693882b26783d472e53be763a4f3d641a19ecbc828176cb1e
description: Enable tooltips for column headers in Enterprise Sales Management quote Summary tab or Location and Subscriber tables. When you add custom text to specific column definitions in an integration procedure, a help icon appears, providing users with contextual information on hover. For Location and Subscriber tables, the specific configuration step within the integration procedure varies between Classic and Guided journeys.
products:
  - Communications
release: "264"
---
# Add or Modify Tooltips for Column Headers in Summary Tab or Location and Subscriber Tables (Managed Package)

Enable tooltips for column headers in Enterprise Sales Management quote Summary tab or Location and Subscriber tables. When you add custom text to specific column definitions in an integration procedure, a help icon appears, providing users with contextual information on hover. For Location and Subscriber tables, the specific configuration step within the integration procedure varies between Classic and Guided journeys.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63298e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63298e81 ">To configure Location and Subscriber tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63298e81 ">Communications Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Integration Procedures, and then select **Integration Procedures**.
2. Open the active version of the integration procedure that controls the table view.
    
    - ESM\_CustomViewSetup (typically for quote-related tables)
    - ESM\_CustomViewSetupForOrder (typically for order-related tables)
3. Go to the specific step within the integration procedure that defines the columns for your target table.
    
    - For the Quote Summary table: Go to the ReadOnlyFields step.
    - For Location and Subscriber tables (in Classic journey): Go to the CustomQMFieldMapper step.
    - For Location and Subscriber tables (in Guided journey): Go to the GuidedCustomQMFieldMapper step.
4. In the JSON configuration of the selected step, locate the JSON object for the column where you want to add the tooltip.
5. Add or modify the `info` key within that column's JSON object. Set its value to the tooltip text.
    
    Here's an example for the Quantity field on the ReadOnlyFields step.
    
    ```json
    
          "Quantity": {
          "align": "center",
          "isEditable": false,
          "isSearchable": false,
          "isVisible": true,
          "label": "Quantity",
          "type": "Number",
          "info": "This column holds the quantity of the Product in the quote/order" // Tooltip text
          }
    ```
    
    Here's an example for the City field (for example, in CustomQMFieldMapper or GuidedCustomQMFieldMapper).
    
    ```json
    
          {
          "label": "City",
          "name": "vlocity_hran__City__c",
          "topic": [
          "Serviceability",
          "Address Validation"
          ],
          "info": "This column holds the city for which the quote/enterprise order is being made." // Tooltip text
          }
    ```
6. Save and activate the integration procedure.