---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66d141dee26c68b56642661b8099cf96081b465c212e25cb9a866247de73d9bd
title: Activate the Approval Submission Flow for Repossession Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_activate_approval_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_approval_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21c1a794428e285312064c9555f6a97e04def8e7f87febf5eab55f9e7cbbccb6
description: Clone the reference flow that submits repossession items for approval, and wire it into an approval process so managers can review and decide on repossession requests.
products:
  - Automotive
release: "264"
---
# Activate the Approval Submission Flow for Repossession Items

Clone the reference flow that submits repossession items for approval, and wire it into an approval process so managers can review and decide on repossession requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65762e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65762e63 ">To clone the flow and create the approval process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65762e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create a Salesforce approval process on Repossession Item, with the approval steps and assignees your business requires. For how to build the approval process, see [Set Up an Approval Process](https://help.salesforce.com/s/articleView?id=platform.approvals_creating_approval_processes.htm&type=5&language=en_US).

Salesforce ships **Submit Repossession Items for Approval** as an inactive reference flow. It submits every Repossession Item on a Repossession to an approval process, skipping items already submitted.

1. From **Setup**, in the Quick Find box, enter **Flows**, and then select **Flows**.
2. Open **Submit Repossession Items for Approval**.
3. Clone the flow.
    
    Salesforce ships it as an inactive reference flow, so you activate your own copy rather than the shipped version.
4. Create or edit another screen flow that calls your cloned flow as a subflow, at the point in your process when items are ready for review.
5. Save and activate both flows.
6. Add the screen flow to the Repossession record page.
    1. From **Object Manager**, open the **Repossession** object, and then select **Buttons, Links, and Actions**.
    2. Click **New Action**.
    3. For **Action Type**, select **Flow**, and then select the screen flow that you activated.
    4. Enter a label for the action, such as **Submit for Approval**, and then save the action.
    5. Select **Page Layouts**, and then open the **Repossession** layout.
    6. In the palette, select **Mobile & Lightning Actions**, and drag the action into the **Salesforce Mobile and Lightning Experience Actions** section.
    7. Save the layout.

Repossession Items are submitted to your approval process. Reviewers see the decision history on the Approval History related list of each Repossession Item.

See also: [Review and Approve a Repossession Request](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_review_approve_request.htm&type=5&language=en_US).