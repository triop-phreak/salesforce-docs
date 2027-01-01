---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c96acc1b91fc1b88190524d64ec1e8e9724473229ff19a8f897a3e9175c4597
title: Load Scope 3 Procurement Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_procurement_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38cd304e2c554750a6ab0b44b3af52a9a4e45ccf0fe4cc1b7a65afc578da52ab
description: To measure your scope 3 emissions impact, create your scope 3 procurement summary.
products:
  - Net Zero
release: "264"
---
# Load Scope 3 Procurement Summary

To measure your scope 3 emissions impact, create your scope 3 procurement summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21125e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21125e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21125e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Scope 3 Hub, click **Procurement Data Management**.
2. To create a scope 3 procurement summary record, in the Scope 3 Procurement Summary section, click **New**.
3. Enter a record name.
4. To adjust emissions factor rates for inflation, select the year.
5. Select the currency code.
6. Select a value for Scope 3 Carbon Footprint.
7. Enter information for any optional fields.
8. Save your changes.
9. To view the updated list of scope 3 procurement summary records, refresh the Scope 3 Procurement Summary section in Scope 3 Hub, Procurement Data Management.

#### See Also

- [Manage Suppliers](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_suppliers.htm&release=264.0.0&type=5 "Add supplier information to aggregate supplier emissions data.")
- [Create a Scope 3 Procurement Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_procurement_item.htm&release=264.0.0&type=5 "Create a record for the procurement (corporate spending) entry records. Procurement is considered as the amount that the organization spends on goods and services.")
- [Upload Data by Using CSV Data Management for Industries](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_upload_data_using_csv_data_management.htm&release=264.0.0&type=5 "Use CSV File Import to upload environmental, social, and governance (ESG) data such as energy use information in bulk into Net Zero Cloud objects. After you upload a file, select the matching object, match CSV column headers to Salesforce fields, validate, and upsert or insert records.")