---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43517e591b5d9244386adfd0efcaad5ca726443d6d56cdf64a14b3c82ed75c0f
title: Update Household Records from a Meeting Playbook
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_households_update_from_meeting_playbook.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_households_update_from_meeting_playbook.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a6857ec7ea8225c73abbeeb50ac18e8056b91b193da445bb0f03fcbdd1a03c1
description: Update household members, related accounts, and related contacts directly from the Post-Meeting tab of the meeting playbook record. You can keep your client records accurate without leaving your workflow.
products:
  - Financial Services
release: "264"
---
# Update Household Records from a Meeting Playbook

Update household members, related accounts, and related contacts directly from the Post-Meeting tab of the meeting playbook record. You can keep your client records accurate without leaving your workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d208009e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208009e68 ">To update a household from the Meeting Playbook: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208009e68 ">Manage Households permission</td>

          </tr>
        </tbody>
      </table>

- Make sure that your Households admin has created a meeting playbook definition using the Annual Review template. If they created the playbook definition from scratch, make sure that they have linked the Update Household action in the Agentforce Actions section of the Post-Meeting Follow-Up tab.
- Make sure that you have created a meeting playbook by using the meeting playbook definition created by your Households admin.

1. From App Launcher, click **Meeting Playbooks**.
2. Click the relevant playbook created for a household.
3. Click the **Post Meeting** tab.
4. From the Agentforce Actions section, click **Update Household**.
    
    Make sure that you have already generated, reviewed, and saved your meeting follow-up details.
5. Review the suggested household changes, and then click **Update Household**.