---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a876c285bfaf660b47bae4d8b25b0eb2752852d8cafc6502a9ea7a3c9fea804
title: Bulk-Add Assets to a Disposal Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_bulk_disposal.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_bulk_disposal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b98db6f69e2fcf1b9f12bb603129f5b8138b8fbee459fc84e638c6d252c35379
description: Select multiple retired or end-of-life devices to add them to a disposal order. This action creates disposal order line items and updates asset statuses, reducing manual administrative effort.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Bulk-Add Assets to a Disposal Order

Select multiple retired or end-of-life devices to add them to a disposal order. This action creates disposal order line items and updates asset statuses, reducing manual administrative effort.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d84780e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84780e72 ">To run bulk disposal</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84780e72 "><strong>Batch Management User</strong> permission, Standard Asset Create, Read, Update, and Delete (CRUD) permissions, Flow invocation permissions</td>

          </tr>
        </tbody>
      </table>

Before you initialize a bulk disposal, verify that:

- Target assets are in **Retired** or **In Stock** status.
- Assets aren't active line items in another disposal order.
- A destination disposal order exists in the system.

1. From the App Launcher, find and select **IT Hardware Asset Management**.
2. From **List Views**, select **All Assets**.
3. Filter and select records to dispose of.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note To process up to 200 records, select records from the list view. If a transaction involves more than 200 assets, select **Run Bulk Action** to upload a CSV file containing up to 10,000 asset IDs.
4. Select **Dispose Assets**.
5. Review the data table to confirm that selected assets are eligible.
6. Select **Submit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)
    
    Note After submission, the system validates each asset and links it to the specified disposal order. The framework changes successfully processed items to **Pending Disposal** status.