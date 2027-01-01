---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff6cac6716dc0085c74ad9333bf222c6396816bb828ffbe27bd6853be7e36d5a
title: Administer the Campaign Send Audience Batch Cap
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_administer_campaign_send_batch_cap.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_administer_campaign_send_batch_cap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 706dc6b202818043fb72bb8b3b8e22a3c8bf7c18ddda1bd3c055ff7f12866ff4
description: Set the maximum number of campaign members that can be sent to at once when performing a Segmented Send. Reducing the number of individuals included in segments can help improve performance for customers who have backend processes based on campaigns or campaign members. If your organization uses Bulk Send, the batch cap doesn’t apply.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Administer the Campaign Send Audience Batch Cap

Set the maximum number of campaign members that can be sent to at once when performing a Segmented Send. Reducing the number of individuals included in segments can help improve performance for customers who have backend processes based on campaigns or campaign members. If your organization uses Bulk Send, the batch cap doesn’t apply.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16596e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16596e38 ">To administer the campaign send audience batch cap:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16596e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
        </tbody>
      </table>

To define the audience batch cap, follow these steps:

1. In App Launcher, search for and select Distributed Marketing Administration.
2. In the Configuration section, select Compliance & Approvals.
3. In the Campaign Send Audience Batch Cap section, enter from 1 through 500.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note If manual approvals are enabled the maximum number of individuals that can be sent to at once in the campaign decreases. Results can vary, but 200 is likely the max when approvals are on.
4. Click Apply Changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example Define a campaign batch cap of 300. When users perform a segmented send, they can select, personalize, and submit up to 300 campaign members at once.