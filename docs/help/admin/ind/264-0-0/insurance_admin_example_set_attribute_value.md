---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d6e68e2afc66cc9d9e3c2436e8b51d5cebd7ba8882c8cd2ef1f41b6f939879
title: "Example: Set an Attribute Value"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_example_set_attribute_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_example_set_attribute_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 445f0515721de29867673a63789b016a6854b20b9a5a2b40b5ed29bf6627e4bf
description: The admin creates a SetAttribute rule to set the Collision Coverage Deductible to $500 when the Collision Coverage BI Person Limit exceeds $10,000.
products:
  - Insurance
release: "264"
---
# Example: Set an Attribute Value

The admin creates a SetAttribute rule to set the Collision Coverage Deductible to $500 when the Collision Coverage BI Person Limit exceeds $10,000.

1. In the New Configuration Rule page, specify these details:
    
    |  |  |
    | --- | --- |
    | Name | SetAttribute |
    | Start Date and Time | Current date |
    | Status | Active |
2. Click **Next**.
3. In the Rule Criteria page, specify these details: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d280095e52-option">
            </th><th style="vertical-align:bottom;text-align:left;" id="d280095e52-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d280095e52-option" id="d280095e57">Scope Details</th>
            <td style="vertical-align:top;" headers="d280095e52-desc d280095e57"><a name="insurance_admin_example_set_attribute_value__ul_cb2_nkr_ydc"><!-- --></a>
              <ul id="insurance_admin_example_set_attribute_value__ul_cb2_nkr_ydc">
                <li>Rule Scope: Bundle</li>
                <li>Product Bundle: Motor Vehicle Bundle</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d280095e52-option" id="d280095e66">Conditions</th>
            <td style="vertical-align:top;" headers="d280095e52-desc d280095e66"><a name="insurance_admin_example_set_attribute_value__ul_m2q_qkr_ydc"><!-- --></a>
              <ul id="insurance_admin_example_set_attribute_value__ul_m2q_qkr_ydc">
                <li>Resource: Product</li>
                <li>Operator: Equals</li>
                <li>Value: Collision</li>
                <li>Attribute: BI Person Limit</li>
                <li>Operator: Greater Than</li>
                <li>Value: $10000</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d280095e52-option" id="d280095e83">Actions</th>
            <td style="vertical-align:top;" headers="d280095e52-desc d280095e83"><a name="insurance_admin_example_set_attribute_value__ul_kbx_wkrert"><!-- --></a>
              <ul id="insurance_admin_example_set_attribute_value__ul_kbx_wkrert">
                <li>Action: Set Attribute</li>
                <li>Product: Collision</li>
                <li>Attribute: Collision Deductable</li>
                <li>Operator: Equals</li>
                <li>Value: $500</li>
                <li>Message Type: Informational</li>
                <li>Message: Collision Coverage Deductible is set to $500 because the Collision Coverage BI
                  Person Limit exceeds $10,000.</li>
              </ul>
            </td>
          </tr>
        </tbody></table>
4. Save your changes.