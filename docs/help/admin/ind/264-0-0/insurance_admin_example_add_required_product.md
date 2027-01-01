---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4789b167c2c4faf45a8ce675afd335eaba0e893bcb8ed0d29bb5c9e59700d832
title: "Example: Automatically add a Required Product"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_example_add_required_product.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_example_add_required_product.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd3cb0d41c0d741741188da3bbd400281ad739f5118be6ee814749320240bdff
description: The admin wants to automatically add comprehensive coverage to the quote if the driver belongs to the state of Texas and prevent users from removing it.
products:
  - Insurance
release: "264"
---
# Example: Automatically add a Required Product

The admin wants to automatically add comprehensive coverage to the quote if the driver belongs to the state of Texas and prevent users from removing it.

To meet this requirement, the admin creates a RequiredCoverage rule that uses the Auto-Add action and enables the Lock option in the Rule Criteria instead of using the Require action.

1. In the New Configuration Rule page, specify these details:
    
    |  |  |
    | --- | --- |
    | Name | RequiredCoverage |
    | Start Date and Time | Current date |
    | Status | Active |
2. Click **Next**.
3. In the Rule Criteria page, specify these details: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d141941e55-option">
            </th><th style="vertical-align:bottom;text-align:left;" id="d141941e55-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d141941e55-option" id="d141941e60">Scope Details</th>
            <td style="vertical-align:top;" headers="d141941e55-desc d141941e60"><a name="insurance_admin_example_add_required_product__ul_cb2_nkr_ydc"><!-- --></a>
              <ul id="insurance_admin_example_add_required_product__ul_cb2_nkr_ydc">
                <li>Rule Scope: Bundle</li>
                <li>Product Bundle: Auto</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d141941e55-option" id="d141941e69">Conditions</th>
            <td style="vertical-align:top;" headers="d141941e55-desc d141941e69"><a name="insurance_admin_example_add_required_product__ul_m2q_qkr_ydc"><!-- --></a>
              <ul id="insurance_admin_example_add_required_product__ul_m2q_qkr_ydc">
                <li>Resource: Product</li>
                <li>Operator: Equals</li>
                <li>Value: Driver</li>
                <li>Attribute: AccountState</li>
                <li>Operator: Equals</li>
                <li>Value: Texas</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d141941e55-option" id="d141941e86">Actions</th>
            <td style="vertical-align:top;" headers="d141941e55-desc d141941e86"><a name="insurance_admin_example_add_required_product__ul_kbx_wkrert"><!-- --></a>
              <ul id="insurance_admin_example_add_required_product__ul_kbx_wkrert">
                <li>Action: Auto-Add</li>
                <li>Product: Comprehensive</li>
                <li>Lock: Selected</li>
                <li>Message Type: Informational</li>
                <li>Message: Auto-Added the Comprehensive coverage.</li>
              </ul>
            </td>
          </tr>
        </tbody></table>
4. Save your changes.