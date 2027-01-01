---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4bcb4de87e24d9b8f8a6afd2b49b87d640e5773e291bc942617d78ee789a510
title: Create Production Batches for Sample Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_create_production_batches.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_production_batches.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3abce9238c5b048c84cd454ef7cc1ded751acfe4bfbebc1b9f24e3cbdb2f14fb
description: Manage and track inventory transactions by organizing products into batches. Products are tracked by batches across all inventory operations, counts, acknowledgments, returns, and disbursements.
products:
  - Life Sciences
release: "264"
---
# Create Production Batches for Sample Inventory

Manage and track inventory transactions by organizing products into batches. Products are tracked by batches across all inventory operations, counts, acknowledgments, returns, and disbursements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166414e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166414e68 ">To create batches:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166414e68 ">Life Sciences Commercial Admin permission set </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To track batches by using external identifiers, you must populate the Unique Identification Number. If the Unique Identification Number isn't populated, Sample Inventory Management tracks batches by using the system-generated Production Batch Name.

1. From the App Launcher, go to the Product record that you want to create a batch for.
2. On the Related tab, under Production Batch, click **New**.
3. Select **Active**, and add the unique identification number of the batch that the sample product belongs to.
4. For Quantity Unit of Measure, select **Each**.
5. Select the expiry date of the batch.
6. Save your changes.