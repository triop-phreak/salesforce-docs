---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 717a3f9095cb505bafbf7ff0784dd11bb63d8c54ca9ba1df8abd235d9530533c
title: Create or Configure a Meeting Playbook Definition to Include Update Household Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_update_meeting_center_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_update_meeting_center_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c9b1f44f79b105ebd533ee6e016e2c58cd22efe5b163137089636df2f09b15e
description: Learn how to create a meeting playbook, and configure the Update Household action. This action triggers a flow that automatically extracts insights from your meeting notes, maps them to Salesforce records, and suggests updates to household details.
products:
  - Financial Services
release: "264"
---
# Create or Configure a Meeting Playbook Definition to Include Update Household Action

Learn how to create a meeting playbook, and configure the Update Household action. This action triggers a flow that automatically extracts insights from your meeting notes, maps them to Salesforce records, and suggests updates to household details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d84857e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84857e68 ">To configure the Update Household action within the Meeting Playbook: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84857e68 ">Manage Household Configurations</td>

          </tr>
        </tbody>
      </table>

Households includes a prebuilt flow, Get Household Updates from Meeting Text, that is triggered automatically when an advisor clicks the Update Household action on the Post-Meeting Follow-Up tab of a Meeting Playbook. The flow analyzes meeting notes to suggest household record updates, capturing valuable client context gathered during the meeting. Advisors can review and confirm these suggestions before saving, so client data stays accurate with less manual effort.

1. Make sure that the Meeting Concierge is set up in your org.
2. To create a meeting playbook definition by using the Annual Review template or from scratch, follow these steps.
    1. [Create a meeting playbook definition](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_template.htm&language=en_US) by using the Annual Review template.
        
        Annual Review template includes Update Household action, and the corresponding flow, Get Household Updates from Meeting Text. If you plan to create a meeting playbook definition from scratch, make sure that you link the Get Household Updates from Meeting Text flow in the Agentforce Actions section of the Post-Meeting Follow Up tab.
    2. [Create a meeting playbook definition from scratch](https://help.salesforce.com/s/articleView?id=ind.fsc_meeting_concierge_template.htm&language=en_US). Specify these values when creating the meeting playbook definition.
        
        When configuring your playbook Post-Meeting Follow-Up stage, make sure that in the Agentforce Actions card, you specify the Update Household action.
3. Save the changes.