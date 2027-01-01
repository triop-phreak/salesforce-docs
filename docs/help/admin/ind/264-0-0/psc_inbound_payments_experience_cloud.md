---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 502516ee1a18b957146846ad7a53b940e678e68b1500b72aad3458c8489221f5
title: Configure Inbound Payments in Experience Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 689b07e58a66d07d75dcd256c53a3ce58bf12dd1c8c0061606224e735e5d093e
description: Add the payment experience to your Licenses and Permits site so that constituents can pay fees online.
products:
  - Public Sector
release: "264"
---
# Configure Inbound Payments in Experience Cloud

Add the payment experience to your Licenses and Permits site so that constituents can pay fees online.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15134e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15134e60 ">To configure an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15134e60 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

Build a site from the Licenses and Permits template. For information about the template and its preconfigured pages, see [Build a License and Permit Experience Cloud Site in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_use_pre_configured_public_sec_lightning.htm&release=264.0.0&type=5 "Create an Experience Cloud site where constituents can apply for licenses and permits, and view and manage their applications, inspections, and fees.").

New Licenses and Permits sites include the payment workflow. If an existing site doesn't have the payments navigation tab, add the tab in Experience Builder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note If your org uses multiple currencies, generate and share invoices in the currency that's defined on the Payment Checkout page. A currency mismatch between the invoice and the checkout page blocks payment processing.

1. Open your Licenses and Permits site in Experience Builder.
2. Open the page where constituents pay fees, such as a Checkout page.
3. Drag the **Payment Form** component onto the page.
4. Select the Payment Form component.
5. For **Merchant Account ID**, paste the ID of the merchant account that you configured.
    
    A merchant account connects your org to a payment gateway provider, such as Stripe, to process transactions. To add a merchant account, see [Set Up Native Payment Gateways By Using Salesforce Payments](https://help.salesforce.com/s/articleView?id=ind.billing_setup_payments_merchant_accounts.htm&type=5&language=en_US).
6. Publish your changes.