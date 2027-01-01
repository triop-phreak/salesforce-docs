---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c75688d8bdbda4838304342e496ca5287f06598bf3d7c58ddada15eaeffdc767
title: Configure Billing and Payment Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_billing_prefs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_billing_prefs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21962d604121b5903581da6fe52b18361e6d9eec461a5210269eab3526628333
description: Turn on the billing settings that Inbound Payments requires, and then turn on Inbound Payments for your org.
products:
  - Public Sector
release: "264"
---
# Configure Billing and Payment Preferences

Turn on the billing settings that Inbound Payments requires, and then turn on Inbound Payments for your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34120e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34120e60 ">To configure billing and payment preferences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34120e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Inbound Payments setting depends on the billing settings, so complete the billing steps first. You also need billing permissions on your own user before the setting becomes available.

1. From Setup, in the Quick Find box, enter Billing, and then select **Billing Settings**.
2. Turn on **Billing**.
3. Turn on **Conversion of Negative Invoice Lines to Credit Memo and Credit Memo Lines**.
4. For **Credit and Payment Application Level**, select **Invoice**.
5. Turn on **Apply Credits to Posted Invoices**.
6. From Setup, in the Quick Find box, enter Payment, and then select **Payment Integration Settings**.
7. Select **Inbound Payments Settings**.
    
    The page lists the required billing prerequisites and keeps the Inbound Payments setting unavailable until each prerequisite is complete.
8. Turn on **Inbound Payments in Public Sector Solutions**.
    
    Turning on this setting also creates a default tax treatment that isn't taxable. If your agency requires taxable transactions, configure tax treatments separately.