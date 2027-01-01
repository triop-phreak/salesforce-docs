---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 780157fa105302bc4d21e6a3477ad2f911be8559c923ff200cbedd5bdd29a8c2
title: Create a Policy Communication Campaign for IT Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_create_policy_comm_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_create_policy_comm_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35a325a080a977deccf858767e910620a3b90ac78e4e36e1283df90f8da99a89
description: Create policy communication campaigns to ensure employees are aware of organizational policies and to collect required attestations for compliance audits. Campaigns define acknowledgment windows and trigger automated notifications via the Employee Service Portal.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create a Policy Communication Campaign for IT Compliance

Create policy communication campaigns to ensure employees are aware of organizational policies and to collect required attestations for compliance audits. Campaigns define acknowledgment windows and trigger automated notifications via the Employee Service Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d94676e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94676e74 ">To create and manage policy records and communications:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94676e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Compliance Policies**.
2. Open the published or active policy version for which you want to send a communication.
3. Navigate to the **Policy Communications** tab and click **New**.
4. Enter the campaign details, including name, and start and end dates.
5. Select whether to send the policy to specific **Users** or **Groups**, then select your recipients.
6. Save your changes.
    
    The communication record is created in the draft status.
7. To distribute the policy and send notifications to recipients, click **Activate**.
    
    Activating the campaign triggers a notification in the Employee Service Portal, where recipients can read and acknowledge the document.

To monitor recipient acknowledgment progress after activation, see [Track Employee Policy Acknowledgments](https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_track_policy_comm_acknowledgments.htm&release=264.0.0&type=5 "Monitor the progress of your policy communication campaigns to verify organizational compliance and support audit readiness. Track which employees have completed their review and which acknowledgements are still pending.").