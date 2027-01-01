---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b59000b188635021a579b7ef1c3bfc2a89ced0184ba0030bbe6e83f64334e0c4
title: Create Flow Orchestrators Used to Send Dispute-Related Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_and_activate_flow_orchestrators_used_to_send_dispute_related_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_and_activate_flow_orchestrators_used_to_send_dispute_related_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48682296bb2e7f8468515c81c83ee6774abff5d1dd211818e5d326be30ae2c1d
description: The Send Dispute Acknowledgement Email and Send Dispute Item Closure Email record-triggered flow orchestrations create work items for dispute case owners when a dispute request is submitted and when a dispute item’s status is updated to Settled. Within these records, dispute case owners can open the email composer and draft emails to customers by using the prebuilt email templates and Einstein Generative AI.
products:
  - Financial Services
release: "264"
---
# Create Flow Orchestrators Used to Send Dispute-Related Emails

The Send Dispute Acknowledgement Email and Send Dispute Item Closure Email record-triggered flow orchestrations create work items for dispute case owners when a dispute request is submitted and when a dispute item’s status is updated to Settled. Within these records, dispute case owners can open the email composer and draft emails to customers by using the prebuilt email templates and Einstein Generative AI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d323621e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d323621e63 ">To open, edit, or create a flow orchestration in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d323621e63 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Flow, and then click **Flows**.
2. Click **New Flow**.
3. Click **All + Templates**, and select **Flow Orchestration**.
4. Select **Send Dispute Acknowledgement Email**, and then click **Create**.
5. Save the flow orchestrator.
6. Enter an API name for the flow orchestrator, and then save your changes.
7. Activate the flow orchestrator.
8. Similarly, create the Send Dispute Item Closure Email flow orchestrator.