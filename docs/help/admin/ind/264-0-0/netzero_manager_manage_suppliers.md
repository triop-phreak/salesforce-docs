---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9fd4532e40218b4e576bdf90cc561f20a412a71c9dca16eafc47da53e4e95a4
title: Manage Suppliers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_manage_suppliers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_suppliers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5dcbdf4f7e41a6e49a2aed9642a7de2a2012aa215da646dc49ffead55ac6115
description: Add supplier information to aggregate supplier emissions data.
products:
  - Net Zero
release: "264"
---
# Manage Suppliers

Add supplier information to aggregate supplier emissions data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39745e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39745e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39745e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

If your procurement data has supplier information, load supplier records before loading the procurement data. For procurement datasets over 10,000 records use the Data Loader tool to load the supplier records. Before loading the data into Net Zero Cloud, aggregate the data into one row per supplier per unique set of spending categories.

To create a supplier record:

1. From the Scope 3 Hub, click **Manage Suppliers**.
2. Click **New**.
3. Enter a supplier name.
4. Select an appropriate account that corresponds to the supplier; or create an account for the new supplier.
5. Enter information for any optional fields.
6. Save your changes.

#### See Also

- [Load Scope 3 Procurement Summary](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_procurement_datasets.htm&release=264.0.0&type=5 "To measure your scope 3 emissions impact, create your scope 3 procurement summary.")