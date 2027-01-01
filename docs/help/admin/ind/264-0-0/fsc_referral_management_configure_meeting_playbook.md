---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8746b18e179a3787443836ea0eb8007030b35f80689e4ffdd189420307a5b93
title: Configure a Meeting Playbook Definition to Include Create Referral Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_referral_management_configure_meeting_playbook.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_referral_management_configure_meeting_playbook.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48789179192b2bc6e7793ab516d415c41af7ef4b610e807eed25523bd09e98eb
description: Learn how to create a meeting playbook definition, and configure the Create Referral action. This action triggers a flow that automatically extracts insights from your meeting notes, and prompts your users to create a referral if the meeting notes indicate a cross-sell or referral opportunity.
products:
  - Financial Services
release: "264"
---
# Configure a Meeting Playbook Definition to Include Create Referral Action

Learn how to create a meeting playbook definition, and configure the Create Referral action. This action triggers a flow that automatically extracts insights from your meeting notes, and prompts your users to create a referral if the meeting notes indicate a cross-sell or referral opportunity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d33380e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33380e68 ">To configure the Create Referral action within the Meeting Playbook: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33380e68 ">Referral Management Admin</td>

          </tr>
        </tbody>
      </table>

Intelligent Referral Management includes a prebuilt flow, Launch Referral Intake Form. This flow is triggered automatically when an advisor clicks the Create Referral action on the Post-Meeting Follow-Up tab of a Meeting Playbook. The flow analyzes meeting notes and valuable client context, and prompts users to create a referral if the meeting notes indicate a cross-sell or referral opportunity.

1. Make sure that [Meeting Concierge](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_setup.htm&type=5&language=en_US) is set up in your org.
2. You can create a meeting playbook definition by using any one of these methods:
    - [Create a meeting playbook definition](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_template.htm&language=en_US) by using the Annual Review template. The annual Review template includes the Create Referral action, and the corresponding flow, Launch Referral Intake Form. If you plan to create a meeting playbook definition from scratch, make sure that you link the Launch Referral Intake Form flow in the Agentforce Actions section of the Post-Meeting Follow Up tab.
    - [Create a meeting playbook definition](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_template.htm&language=en_US) from scratch.
3. Save the changes.