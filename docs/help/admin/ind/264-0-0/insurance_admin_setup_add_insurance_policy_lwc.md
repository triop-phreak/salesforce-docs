---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 523a976b93564917c91099886ec71b62bbbfa234a102b4143531281383ec8b0d
title: Add Insurance Policy Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_setup_add_insurance_policy_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_setup_add_insurance_policy_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28af449d23cbbbf2cf52016eb7084826e5a9b82c02085dee3409cf365f2fe711
description: Use Lightning App Builder to add the Insurance Policy Lightning web component and configure its side panel settings.
products:
  - Insurance
release: "264"
---
# Add Insurance Policy Lightning Web Component

Use Lightning App Builder to add the Insurance Policy Lightning web component and configure its side panel settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the DigitalInsuranceProductAdministrationAddOn, DigitalInsurancePolicyAdministrationAddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d193974e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193974e46 ">To add Insurance Policy Lightning web component:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193974e46 ">DigitalInsuranceProductAdmin, DigitalInsuranceProductAdminRunTime,
              DigitalInsurancePolicyAdmin, FSCInsurance</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The Insurance Policy Lightning web component data grid includes these default columns: Policy Line Item, Product, Effective Date, Expiration Date, Total Standard Premium, and Total Term Premium. You can’t modify these columns and the corresponding fields through Lightning App Builder. You can only add the Insurance Policy Lightning web component and customize the side panel settings.

1. On the Insurance Policy details page, from Setup, select **Edit Page**.
2. Add a new custom tab and give your tab a unique, descriptive label.
3. In Lightning App Builder, drag the Insurance Policy component on to the new tab in the page layout.
4. To show the side panel settings, select the component.
5. Select **Show side panel when the user selects a policy line item**.
    
    This setting is selected by default. If you disable this setting, the side panel doesn’t appear when a user selects an insurance policy line item. Instead, the user is redirected to the details page of the line item.
6. Select the side panel fields for Insurance Policy, Insurance Policy Asset, Insurance Policy Coverage, and Insurance Policy Participant.
    
    You can choose from both standard and custom fields for each policy line item. By default, users see the predefined fields. If you configure or modify the side panel fields, your selected fields replace the predefined fields.