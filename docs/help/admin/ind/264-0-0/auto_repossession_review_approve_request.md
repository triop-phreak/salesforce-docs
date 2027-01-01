---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6f7eac4d38a451a854c140891b1425971d24d0a12a5f16b156138105c3889e1
title: Review and Approve a Repossession Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_review_approve_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_review_approve_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00803afad0f67a18682d3f8552c921aa230791441580f087d6948d906141e3a4
description: Decide whether a repossession can proceed, based on the completed assessment responses for the Repossession.
products:
  - Automotive
release: "264"
---
# Review and Approve a Repossession Request

Decide whether a repossession can proceed, based on the completed assessment responses for the Repossession.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20928e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20928e63 ">To review repossession requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20928e63 ">Industries Repossession Management, cloned with the Repossession Reviewer User
              system permission enabled</td>

          </tr>
        </tbody>
      </table>

Before reviewers can act, your org needs an approval process on Repossession Item and an activated copy of the Submit Repossession Items for Approval flow. See [Activate the Approval Submission Flow for Repossession Items](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_approval_flow.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Confirm the exact button labels in your org. Approval Status values include Approved, Rejected, On Hold, In Review, Pending, and Not Required.

1. From your approval requests, open the Repossession Item that was submitted for approval.
2. On the **Assessment Responses** tab, open the responses to review.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note You can open the responses from the Review action on a response.
3. Review each response.
4. Set the status, select a reason, and enter comments.
5. Save the review, and continue to the next response.
6. Submit the review to record the approval decision for the request.

If approved, a specialist can assign a recovery agency. Any Stage change on approval depends on how you configure your approval process—for example, moving the item to an active or in-progress stage. Stage values are customer-defined and aren't in-built. If rejected, the Repossession returns to the compliance administrator to update the assessments.