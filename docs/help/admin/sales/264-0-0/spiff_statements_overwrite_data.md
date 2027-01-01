---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2016444d124474ab935770428ed1215073eedb724574e906fa97612c7b733530
title: Overwrite Commission Data in Data Sources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_overwrite_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_overwrite_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff7dff8cf6d3f76d1f07f8ea99b506c953d15afa4a6d00ba64782d2369e51e29
description: If you're updating only commission data for a statement and want to apply the change to your entire organization, overwrite the statement record within Data Sources.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Overwrite Commission Data in Data Sources

If you're updating only commission data for a statement and want to apply the change to your entire organization, overwrite the statement record within Data Sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47797e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47797e78 ">To overwrite statement data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47797e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Data Sources: View</li>

                <li>Overwrites: Edit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Overwrites made inside Salesforce Spiff do not write back to your CRM.

1. Click **Data Sources**.
2. Find the record you want to overwrite, hover over the row or field, and double-click the Overwrite column.
    
    ![Overwriting a row or field in Data Sources.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statements_data_sources_overwrite.png)
3. Enter or select the new value. To commit the changes, click out of the Overwrite text box.
    
    When overwriting a currency value, enter the numeric value without the currency code.
4. Confirm the ovewrite.
    
    The overwrite entry appears in the Overwrite field, with an indicator (1).
    
    ![Clear overwrite in Data Sources.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statements_data_sources_overwrite_clear.png)
5. To view additional details, hover over the overwrite. You can also clear the overwrite.

If you upload or sync a value after you add an overwrite, the overwrite supersedes the new value. The value on the underlying record is updated behind the scenes, but for calculations the value is ignored in favor of the overwrite value. To resume using the true field value in calculations, clear the overwrite.