---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfb3ae28c3b44bbefb1610762c02ff352de99335c3cde8b9d6b7f2e982f5aa29
title: Clone and Configure the Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_configure_authority_approval_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_configure_authority_approval_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10fc9d67ae2bf0b43c2f2170044f9951ae1b5d6c9323fafb95715cce47c3b8b8
description: "Make a copy of the Claims: Process Financial Authority Approval Requests flow approval process template. Configure the steps in your copy to use the associated flows."
products:
  - Insurance
release: "264"
---
# Clone and Configure the Flow Approval Process

Make a copy of the Claims: Process Financial Authority Approval Requests flow approval process template. Configure the steps in your copy to use the associated flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119790e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d119790e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View user permissions.</a></td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select **Claims: Process Financial Authority Approval Requests**.
3. To make a copy, select **Save As New Flow Approval Process**.
    1. Enter a label, for example, Process Financial Authority Approval Request.
    2. Press Tab to auto-fill an API name based on the label.
    3. (Optional) Enter a description.
    4. Save your changes.
4. In the copy, reselect the flow that each step runs to complete background actions and make sure that the input values are set.
    
    - For the Get Manager to Route Financial Authority Request step, select the Claims: Get Manager to Route Financial Authority Request flow.
    - For the Check Financial Authority step, select the Claims: Check Financial Authority flow.
    - For the Update Payment Status to Authority Approved step, select the Claims: Update Payment Status to Authority Approved flow.
    - For the Update Payment Status to Authority Denied step, select the Claims: Update Payment Status to Authority Denied flow.
    - For the Send Financial Authority Not Set Notification and Send Manager Not Found Notification steps, select your copy of the Claims: Notify User flow.
5. Save and activate the flow.
    
    When a claim coverage payment detail changes to Pending Authority, the flow starts an approval request.
6. Test the process end to end.
    
    - Pay an amount within the payer's limit.
    - Pay an amount over the payer's limit, and confirm that the status changes to Pending Authority and the record is locked.
    - Pay as a user with no manager, and confirm that the status changes to Authority Denied and that the user receives a notification.
    - Reject a request, and confirm that the status changes to Authority Denied.
    - Approve a request that exceeds the approver's limit, and confirm that it escalates to the next approver.
    - Approve a request as an approver who has no financial authority record, and confirm that the approver receives a notification and the request escalates.
    - After approval, select Pay, and confirm that the payment completes.