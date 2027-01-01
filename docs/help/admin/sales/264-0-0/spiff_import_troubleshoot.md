---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2173544f91634fff229a4f7bba50ee68f7b6671edff82c64616817a3939eb2d5
title: Troubleshoot Errors in Imported Data in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_import_troubleshoot.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_import_troubleshoot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68af619bd9d99059437e45bf8333e52b9563a59a789b2eee1dc925b454e3a736
description: If errors occur when you import data in Salesforce Spiff, download and review the error logs from the Import History tab in the Data Sources page.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Troubleshoot Errors in Imported Data in Salesforce Spiff

If errors occur when you import data in Salesforce Spiff, download and review the error logs from the Import History tab in the Data Sources page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65178e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65178e76 ">To navigate imported records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65178e76 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Data Sources: View</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Find your data import results.
    - Go to the Data Imports section of the Data Sources page and click the **Imported Tables** header.
    - Click **View Results** after your data imports successfully.
2. Click **Import History**.
3. For an import with errors, hover over the file, click the three dots next to the status, and select **Download Errors**.
4. In the downloaded errors file, review the error message column for information about the issue to fix.