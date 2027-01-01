---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5af2394d8e7c522e0fbcbf259c6b92fff490b8b27bec680f94b4579468dad23a
title: "Example: Create a User Profile-Based Rule"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_example_create_user_profile_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_example_create_user_profile_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ce604d56659b20a63272862c3a8e85a276be8c5b52407c2b34b6e2a5163719c
description: The admin creates a UserProfileRule to automatically set the Comprehensive Coverage Deductible to $250 when a user with the Broker profile selects Comprehensive Coverage.
products:
  - Insurance
release: "264"
---
# Example: Create a User Profile-Based Rule

The admin creates a UserProfileRule to automatically set the Comprehensive Coverage Deductible to $250 when a user with the Broker profile selects Comprehensive Coverage.

1. In the New Configuration Rule page, specify these details:
    
    |  |  |
    | --- | --- |
    | Name | UserProfileRule |
    | Start Date and Time | Current date |
    | Status | Active |
2. Click **Next**.
3. In the Rule Criteria page, specify these details: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d288599e52-option">
            </th><th style="vertical-align:bottom;text-align:left;" id="d288599e52-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d288599e52-option" id="d288599e57">Scope Details</th>
            <td style="vertical-align:top;" headers="d288599e52-desc d288599e57"><a name="insurance_admin_example_create_user_profile_rule__ul_cb2_nkr_ydc"><!-- --></a>
              <ul id="insurance_admin_example_create_user_profile_rule__ul_cb2_nkr_ydc">
                <li>Rule Scope: Bundle</li>
                <li>Product Bundle: Motor Vehicle Bundle</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d288599e52-option" id="d288599e66">Conditions</th>
            <td style="vertical-align:top;" headers="d288599e52-desc d288599e66"><a name="insurance_admin_example_create_user_profile_rule__ul_m2q_qkr_ydc"><!-- --></a>
              <ul id="insurance_admin_example_create_user_profile_rule__ul_m2q_qkr_ydc">
                <li>Resource: Product</li>
                <li>Operator: Equals</li>
                <li>Value: Comprehensive</li>
                <li>Field: UserProfile</li>
                <li>Operator: Equals</li>
                <li>Value: Broker</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d288599e52-option" id="d288599e83">Actions</th>
            <td style="vertical-align:top;" headers="d288599e52-desc d288599e83"><a name="insurance_admin_example_create_user_profile_rule__ul_kbx_wkrert"><!-- --></a>
              <ul id="insurance_admin_example_create_user_profile_rule__ul_kbx_wkrert">
                <li>Action: Set Attribute</li>
                <li>Product: Comprehensive</li>
                <li>Attribute: Comprehensive Deductible</li>
                <li>Operator: Equals</li>
                <li>Value: $250</li>
                <li>Message Type: Informational</li>
                <li>Message: The Comprehensive Deductible is set to $250 for the Broker profile.</li>
              </ul>
            </td>
          </tr>
        </tbody></table>
4. Save your changes.