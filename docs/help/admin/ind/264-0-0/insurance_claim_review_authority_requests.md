---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c82e5ff3e4e596dd6e4105e9e92a7d7387788b698c7c09290adac3d9dc12ebd
title: Review Financial Authority Approval Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_review_authority_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_review_authority_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76194cbc55a39759e9d1d74faa437248f92f5126d6263eaf63028738eda78ac5
description: Review a claim payment request assigned to you, and approve or reject it. The process checks your authority before it approves the payment, and routes requests that exceed your limit to the next approver.
products:
  - Insurance
release: "264"
---
# Review Financial Authority Approval Requests

Review a claim payment request assigned to you, and approve or reject it. The process checks your authority before it approves the payment, and routes requests that exceed your limit to the next approver.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d254275e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d254275e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

A request reaches you when a direct report's claim payment exceeds their financial authority, or when a request escalates from an approver whose authority is insufficient or undefined. The claim coverage payment detail stays locked in Pending Authority status until the request is resolved.

1. Find the requests pending your review from the Approvals app or the Approval Work Items list view.
    
    See [View All Approval Work Items](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_view_work_items.htm&type=5&language=en_US).
2. Select an approval request pending review.
3. Review the payment details, and then approve or reject the request.
    
    If you reject the request, the payment status changes to Authority Denied, and the payment isn't made. If you approve the request, Claims Management checks your financial authority for the payment amount. If your authority is sufficient, the status changes to Authority Approved. If your authority is insufficient or undefined, the request escalates to your manager.