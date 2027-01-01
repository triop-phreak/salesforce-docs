---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 762efe85097ce60e2ee97cacef60f897faebcc8a2b03b985279ae497e175c4e2
title: Override Addresses on Invoice Lines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_address_invoice_line_override.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_address_invoice_line_override.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3b7122a9af0d7504857197f1428ce969afd51be0d2b329c497530abbf724174
description: When you separately bill certain order products of an account, you can specify different tax addresses on the invoices of those order products. This flexibility ensures accurate tax calculations and compliance with regional tax regulations because the tax address is important for calculating tax. Also, your customers benefit from the enhanced accuracy in their financial documentation.
products:
  - Revenue Cloud
release: "264"
---
# Override Addresses on Invoice Lines

When you separately bill certain order products of an account, you can specify different tax addresses on the invoices of those order products. This flexibility ensures accurate tax calculations and compliance with regional tax regulations because the tax address is important for calculating tax. Also, your customers benefit from the enhanced accuracy in their financial documentation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184195e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184195e75 ">To modify billing schedule groups and set history tracking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184195e75 ">Billing Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Change Addresses of Billing Schedule Groups

The addresses of your accounts appear as addresses on the related billing schedule groups. The addresses of your billing schedule groups appear as addresses on the related invoice tax lines. So, to specify different tax addresses on the invoices of order products that you’re billing, change the shipping and billing addresses of the billing schedule groups that are related to the order products.

1. From the App Launcher, find and select **Billing Schedule Groups**.
2. Open the Billing Schedule Group record that you want to modify.
3. Change the shipping address and billing address.
4. Save your changes.

When invoice runs process the billing schedule groups, the invoice runs generate invoices with invoice line taxes that show the changed addresses of the billing schedule groups.

## Track Changes to Billing Schedule Group Addresses

Your Billing admin can enhance the accountability of your billing processes by enabling field history tracking for the Billing Schedule Group object’s address fields. Billing specialists can then monitor and audit any modifications made to these fields.

1. From the object management settings for billing schedule groups, go to Fields & Relationships.
2. Click **Set History Tracking**.
3. Select **Billing Address** and **Shipping Address** from the list of fields.
4. Save your changes.

Customize the Billing Schedule Group’s page layout to [include the History related list](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd_elements.htm&language=en_US). All the changes that you make to the Billing Schedule Group address fields are added to the History related list on the Billing Schedule Group records.