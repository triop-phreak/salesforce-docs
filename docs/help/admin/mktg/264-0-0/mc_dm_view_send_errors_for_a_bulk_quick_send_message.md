---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c7650da3b55fc36ec13faf8da307cdb02bdef3e641d1b1efd5ce0d11f1e9594
title: View Send Errors for a Bulk Quick Send Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_view_send_errors_for_a_bulk_quick_send_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_view_send_errors_for_a_bulk_quick_send_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c32030ffe647530c052577dd258b6a6511718f666145ee3687d3731e434fa64
description: If something happens to prevent Distributed Marketing from adding an individual to a journey, you can review errors on a record-by-record basis. For example, errors can happen if an individual is missing an email address or SMS mobile phone number.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# View Send Errors for a Bulk Quick Send Message

If something happens to prevent Distributed Marketing from adding an individual to a journey, you can review errors on a record-by-record basis. For example, errors can happen if an individual is missing an email address or SMS mobile phone number.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4404e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4404e38 ">To use Quick Send:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4404e38 ">DM Administrator License permission set and Administrator permission (mcdm_15
              namespace) or DMStandard License permission set and Standard permission (mcdm_15 namespace)
              is required.</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, navigate to a Quick Send message record.
2. Select the Bulk Send Job record in the Bulk Send Jobs component. If there are errors, the Has Errors checkbox is checked.
3. In the Related List, select a Bulk Send Batch with the Has Errors checkbox checked.
4. View any errors in the Bulk Send Batch Audience Component or in the Error Message field on the Bulk Send Batch object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)
    
    Note After you fix the error, you can retarget the individual with the same message using another quick send workflow. For example, using Quick Send to a contact, lead, or person account.