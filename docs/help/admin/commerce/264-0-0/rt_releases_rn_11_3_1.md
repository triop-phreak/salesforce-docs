---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5954f534c12297c0c4dc98dd5b96883027131bc1391d9b796fa30d03438ef166
title: Release Notes for Modern POS Version 11.3.1
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_releases_rn_11_3_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_releases_rn_11_3_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84c25ca0ca97598a36e1abbdeed59f20a62883fb1ef0a44c379c7a173082e19b
description: Release notes for Modern POS Version 11.3.1, including new features, bug fixes, and known issues.
products:
  - Commerce
release: "264"
---
# Release Notes for Modern POS Version 11.3.1

Release notes for Modern POS Version 11.3.1, including new features, bug fixes, and known issues.

## Features

- Streamline Register Provisioning ([POS Activation and Register Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_activate_pos_app.htm&release=264.0.0&type=5 "Activate your iOS device and register it as an in-store Point of Sale (POS) register. First, install the POS app by using your organization's approved distribution method."))
- Apply Conditional Logic to Printed Receipts ([Receipt Layouts](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_layouts_templates_receipt.htm&release=264.0.0&type=5 "Customize Point of Sale receipts to enhance customer experiences. Configure store-level print receipts and use templates for order returns. The Receipt Layout editor allows you to tailor headers, footers, and item details. Understand common challenges and best practices for clear and readable receipts, including managing returns and exchanges."))
- Enable Batch Editing for Cycle Counts ([Performing Cycle Count (Associate Experience)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_perform_cycle_count_as_associate.htm&release=264.0.0&type=5 "As an associate, you can create and use batches to perform cycle counts for store inventory in Point of Sale CMS."))
- Expand Inventory Restrictions to Sales and Returns ([Inventory, Sale, and Returns Restrictions](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_inventory_restrictions.htm&release=264.0.0&type=5 "Configure rules that block specific products from being sold, returned, or included in inventory processing at selected store locations."))
- Create Merchant Regions with Multi-Language Support ([Managing Merchant Configuration and API Integration](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_pay_gate_merch_config.htm&release=264.0.0&type=5 "Merchants in the CMS have key properties such as their name, locale, region, and currency support. Using Cloud configuration details, Point of Sale connects to the merchant's e-commerce platform. View the merchant's developer credentials, API keys, and related API usage details for efficient API management. You can also determine if the environment is active and if it's a store merchant."))
- Schedule Inventory Event Exports ([Exporting Inventory Events](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_exporting_inventory.htm&release=264.0.0&type=5 "Create an inventory export event in the CMS to export inventory data from the Retail Cloud Backend via Secure File Transfer Protocol (SFTP)."))
- Add Fulfillment Type to Return Screens

## Bug Fixes

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105447e112">Product Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d105447e115">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e112 ">Payments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e115 ">
              <ul>
                <li>Improved stability when switching between Verifone terminals.</li>

                <li>Fixed incorrect payment method set for non-Synchrony credit card tender flows.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e112 ">Receipts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e115 ">
              <ul>
                <li>Fixed Japanese character support for sales report prints.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e112 ">Offline</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e115 ">
              <ul>
                <li>Triggered offline feed downloads when the store ID in the login response differs from the register’s store ID.
                </li>

                <li>Fixed TLOG mismatches between online and offline for Size and Color.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e112 ">UI</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e115 ">
              <ul>
                <li>Fixed UI overlap in BOFIS, BOPIS, and ROPIS cancellation flows.
                </li>

                <li>Fixed incorrect navigation from cart screen that directed to a punchout webview again.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e112 ">Stability</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e115 ">
              <ul>
                <li>Improved app stability when triggering offline downloads.
                </li>

                <li>Prevented app crashes when Google Maps integration is not configured.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e112 ">Miscellaneous</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d105447e115 ">
              <ul>
                <li>Fixed issue where the phone number field was not populated in new customer sign-up.
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>