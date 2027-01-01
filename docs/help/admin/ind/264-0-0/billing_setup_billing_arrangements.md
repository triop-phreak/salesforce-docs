---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a4111d5bdadf823a7ce33346efa6978e30d2df4a22c6de788aa21eb7bd3b79c
title: Configure Billing Arrangements for Billing Schedule Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_billing_arrangements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_billing_arrangements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b1ef745c3392cd18323a5d705ef74c10c6b89376b19a47fafaa40ed89ae876d
description: Route invoices with the appropriate allocated charges to the correct billing accounts by configuring billing arrangements on billing schedule groups.
products:
  - Revenue Cloud
release: "264"
---
# Configure Billing Arrangements for Billing Schedule Groups

Route invoices with the appropriate allocated charges to the correct billing accounts by configuring billing arrangements on billing schedule groups.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23143e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23143e75 ">To configure billing arrangements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23143e75 ">
              <p>Billing Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

[Enable field-level security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_fls.htm&type=5&language=en_US) on the PaymentTerm and BillToContact fields of the Billing Account object.

1. Go to the Billing Schedule Group record.
2. In the Billing Arrangements tab, click **Manage Billing Arrangements**.
3. Enter a name for the billing arrangement.
4. Click **Add Account** to add a new billing arrangement line.
5. Select a billing account.
6. Optionally, select **Remainder** to indicate whether to bill the remainder percentage to the billing account.
7. Repeat steps 4 and 5 to add up to five billing arrangement lines.
8. Optionally, select **Bill Remainder to Owning Account** to allocate any remainder percentage to the owning account.
    
    Any percentage of the billing amount that isn’t assigned to any of the billing accounts is displayed as remainder billing percentage.
9. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the remainder percentage isn’t allocated to the owning account or any of the billing accounts, then the same is automatically allocated to the first billing account in the billing arrangement.