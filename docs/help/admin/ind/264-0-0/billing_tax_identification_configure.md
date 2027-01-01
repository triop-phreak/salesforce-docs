---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f53b208794421944c023b3e4fb315381310aee89616a0a79473609567150140b
title: Configure Additional Tax Identification Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_tax_identification_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_tax_identification_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca22d53c4c6d9442fac30017b913a20f1e7e342652eb9c8ac5df143e24df3f2b
description: Send additional tax identification details to your external tax engine. Meet regional tax compliance requirements by storing tax identification and exemption information on the Billing Account and passing it to the tax engine.
products:
  - Revenue Cloud
release: "264"
---
# Configure Additional Tax Identification Details

Send additional tax identification details to your external tax engine. Meet regional tax compliance requirements by storing tax identification and exemption information on the Billing Account and passing it to the tax engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44755e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44755e74 ">To define tax details in a picklist:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44755e74 ">Billing Admin permission set</td>

          </tr>
        </tbody>
      </table>

For more information, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US) and [Know Your Incoterms](https://www.trade.gov/know-your-incoterms).

1. In Setup, find and select **Object Manager**.
2. Open Billing Accounts.
3. Select **Fields & Relationships**.
4. Click **Tax Exemption Status**.
    1. In the Tax Exemption Status Picklist Values section, click **New**.
    2. Enter the values that align with your tax engine, such as Exempt, Not Applicable, and Partial.
    3. Save your changes.
5. Return to Fields & Relationships, click **Delivery Terms**, and repeat the same steps.
6. Go to Page Layouts.
7. Open the **Billing Account Layout**, add the additional tax identification details, and save the changes.
    
    Only Tax Exemption Status and Delivery Terms are picklists. Add all six tax identification fields to the layout.
    
    - Tax Identification Number
    - Tax Identification Details
    - Tax Exemption Number
    - Tax Exemption Status
    - Exemption Expiration Date
    - Delivery Terms

After adding the required fields, you can open a Billing Account and verify the changes. When Billing calculates taxes, it automatically retrieves additional tax identification details from the default Billing Account associated with the Account. This information is passed to the configured external tax engine as part of the tax calculation request.

Tax identification support applies only to invoices, credit memos, and debit memos. Tax identification information isn’t used during tax calculation for quotes or orders.