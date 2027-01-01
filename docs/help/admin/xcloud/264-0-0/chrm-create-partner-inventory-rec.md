---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 709fbc47ca16ef33a936791422ea4eda8a4657dc14455284fca394bfeb1f43b9
title: Create Partner Inventory Reconciliations Based on Partner Reported Inventory Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-create-partner-inventory-rec.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-create-partner-inventory-rec.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 825bc8433c6f90588ab6850547f0c2779f4c60df12d91e7cb9953f49503e2dfb
description: The Create Partner Inventory Reconciliations data processing engine (DPE) definition creates partner inventory reconciliation and partner inventory item reconciliation records based on valid partner reported inventory in partner staged data records. After you capture partner reported inventory data in the partner staged data object, run this DPE definition to create the reconciliation records.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Create Partner Inventory Reconciliations Based on Partner Reported Inventory Data

The Create Partner Inventory Reconciliations data processing engine (DPE) definition creates partner inventory reconciliation and partner inventory item reconciliation records based on valid partner reported inventory in partner staged data records. After you capture partner reported inventory data in the partner staged data object, run this DPE definition to create the reconciliation records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11595e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11595e65 ">To create partner inventory reconciliations</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11595e65 ">Channel Partner Inventory Tracking Admin permission set</td>

          </tr>
        </tbody>
      </table>

Here are the high-level steps in the DPE template.

1. Get details of partner staged data records, and filter the records that are new and contain partner reported inventory data.
2. Validate the partner staged data records to ensure that they include account, sale price, product, and quantity details.
3. Create partner inventory reconciliation records for the valid partner staged data records, with each partner inventory reconciliation record representing the reconciliation of a partner's reported inventory with the partner's calculated unsold inventory on a specific date.
4. Create partner inventory reconciliation item records for the valid partner staged data records, with each partner inventory reconciliation item record representing a reconciliation for a product at a location for a particular price.
5. Update the statuses and status messages of the invalid partner staged data records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example For example, a distributor reports inventory for three products at their New York warehouse through the partner portal. This reported data is captured as new records in the partner staged data object. When the DPE runs, it validates the records to ensure each includes the product, quantity, sale price, and associated account. Since the data is valid, the DPE creates a partner inventory reconciliation record dated May 15, 2025, comparing the distributor's reported inventory with the system-calculated unsold inventory. It also generates individual reconciliation item records for each of the three products at the New York location. If one of the records had missing sale price data, the DPE would skip reconciliation for that item and update the record status with an error message.