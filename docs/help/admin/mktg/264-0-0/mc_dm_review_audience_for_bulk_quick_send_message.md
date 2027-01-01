---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c6cfe244ca715f64c7c33632031aa19bf4bb5abd19d87cb3b3b35be3bf4e52d
title: Review the Audience for a Bulk Quick Send Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_review_audience_for_bulk_quick_send_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_review_audience_for_bulk_quick_send_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b1f1792554ef3d3ff199e69d65d5138ab95cbf5d15bf14636d2ed238a28c8e5
description: By default, you can view the first 2,000 results of a list view when you create the list view. For Bulk Send, you can review all recipients before sending in the Bulk Send Audience component on the Bulk Send Batch records linked to the Bulk Send Job.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Review the Audience for a Bulk Quick Send Message

By default, you can view the first 2,000 results of a list view when you create the list view. For Bulk Send, you can review all recipients before sending in the Bulk Send Audience component on the Bulk Send Batch records linked to the Bulk Send Job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24432e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24432e38 ">To use Review the Audience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24432e38 ">DM Administrator License permission set and Administrator permission (mcdm_15
              namespace) or DMStandard License permission set and Standard permission (mcdm_15 namespace)
              is required.</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to a Quick Send message record.
2. Select the Bulk Send Job record in the Bulk Send Jobs component.
3. Select the Audience tab. This tab shows groups of 500 individuals per group.
4. Select a Bulk Send Batch records. You can view the individuals, their status, record type, email address, and any error received while trying to add them to the journey.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note The CSV file is also available in Notes and Attachments.