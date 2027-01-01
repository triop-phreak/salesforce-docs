---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61a8b5d40083b8c13e18f8b2d1f3e8250a50fcfb221b565d3d52a5e3737e6b6a
title: Set Up a Quota Table
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_quotas_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_quotas_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef15d6f853e51b6c2fa3e691c74c356b3b2236fc97b80e11c76903774d137b5b
description: Specify how you want to format values in a quota table in Salesforce Spiff. Update the table's name or cadence.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up a Quota Table

Specify how you want to format values in a quota table in Salesforce Spiff. Update the table's name or cadence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47334e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47334e78 ">To edit a quota table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47334e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Quotas: Edit</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Quotas tab, select the Quota table you want to set up.
2. To change the value format to a different currency or to percentage or numeric values, click **Edit**, and then click the currency icon and select a value format.
3. To adjust quota details, such as the name or the cadence, click the gear icon.

If you update a quota table's name, the new name automatically updates the syntax within the quota or quotas function to prevent calculation errors due to name changes of quota tables. The default quota currency is USD. To use a different currency other, upload or sync the required currency rates.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_important.png)

Important If you change the cadence of a quota table, all existing data is deleted.

#### See Also

- [Currency in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_currency.htm&release=264.0.0&type=5 "If your company pays commission in multiple currencies, you can define a primary company currency in Salesforce Spiff and individual reps can specify a preferred currency. To do any calculations with currency amounts, convert amounts to the same currency first. Calculate all rules in the same currency.")
- [Import Currency Rates in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_import_currency.htm&release=264.0.0&type=5 "If you don't sync currency rates from Salesforce in Salesforce Spiff, you can specify your own conversation rate from your corporate currency setting in Spiff to other currencies. Download, modify, and upload a template currency rate file.")