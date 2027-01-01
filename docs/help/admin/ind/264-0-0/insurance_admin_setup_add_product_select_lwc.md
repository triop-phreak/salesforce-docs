---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 566b961b2dac678f4bfedd4a579f3cbe447a6b08136f5b083d2f7472b792b525
title: Add Insurance Product Selection Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_setup_add_product_select_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_setup_add_product_select_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0832386c43fd0f905d1e5c55f89d87057ff42f7ef82700944e572165bfce831
description: Use Omnistudio Designer to add the Product Selection Lightning web component and configure its side panel settings.
products:
  - Insurance
release: "264"
---
# Add Insurance Product Selection Lightning Web Component

Use Omnistudio Designer to add the Product Selection Lightning web component and configure its side panel settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the DigitalInsurancePlatform and Omnistudio licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127919e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127919e46 ">To add Insurance Product Configuration Lightning web component:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127919e46 ">DigitalInsuranceProductAdmin, Omnistudio User Permission</td>
          </tr>
        </tbody>
      </table>

This component enables users to rate multiple root products simultaneously, view them side-by-side, and compare their details before making a selection.

1. In the OmniScript Designer, drag a Custom LWC to a Step.
2. Under **Lightning Web Component Name**, type the Product Selection component API Name: `industries_insurance_foundation__prodSel`.
3. In the properties panel, map input data such as user inputs from previous steps to the component properties.
4. To show the side panel settings, select the component.

#### See Also

- [Custom LWC Element](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_lwc_element_17587.htm&language=en_US)