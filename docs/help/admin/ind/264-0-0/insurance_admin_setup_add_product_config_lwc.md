---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07a52f563f24c3ca541a19a991ccf9d887c35243756e814304053e282f314fb3
title: Add Insurance Product Configuration Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_setup_add_product_config_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_setup_add_product_config_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 272a7fc1587737423bd6aa604a6ea91ee09527ba412bdf16dd16966060ebe74b
description: Use OmniScript Designer to add the Product Selection Lightning web component and configure its side panel settings.
products:
  - Insurance
release: "264"
---
# Add Insurance Product Configuration Lightning Web Component

Use OmniScript Designer to add the Product Selection Lightning web component and configure its side panel settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the DigitalInsuranceProductAdministrationAddOn, DigitalInsurancePolicyAdministrationAddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181862e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d181862e46 ">To add Insurance Policy Lightning web component:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181862e46 ">DigitalInsuranceProductAdmin, Omnistudio User Permission</td>
          </tr>
        </tbody>
      </table>

1. In the OmniScript Designer, drag a Custom LWC to a Step.
2. Under **Lightning Web Component Name**, type the Product Selection component API Name: `industries_insurance_foundation:prodCfg`.
3. In the properties panel, map the input data. Since this LWC extends the `OmniscriptBaseMixin`, it can read directly from the OmniScript data JSON, but you should explicitly map the following custom properties if they aren't automatically picked up:
    - `ratingInputs`: Map this to the node in your data JSON containing the product configuration (attributes, product codes).
    - `contextId`: Map this to the Context ID (often `%ContextId%`).
    - `ratingOptions`: Map this to a JSON node specifying options like `pricingProcedure`.

#### See Also

- [Custom LWC Element](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_lwc_element_17587.htm&language=en_US)