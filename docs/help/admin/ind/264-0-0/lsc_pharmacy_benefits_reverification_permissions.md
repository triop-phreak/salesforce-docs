---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d72b6ae92cd283f73bd1bf54ceed78ad6943f67403a131b19f7045304947c8a4
title: Assign Permissions to View Reverification Automation Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_reverification_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_reverification_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c7622c9b1ff9a8aeb283af1c6877e608d580788366d7193eb323e328547ba2a
description: Provide your program leads and patient services reps the permissions to view the automation status of the reverification of the care benefit verify request and care program enrollee record pages.
products:
  - Life Sciences
release: "264"
---
# Assign Permissions to View Reverification Automation Status

Provide your program leads and patient services reps the permissions to view the automation status of the reverification of the care benefit verify request and care program enrollee record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Health Cloud or Life Sciences Cloud license. It's also available with these add-on licenses: Agentforce for Life Sciences Cloud or Agentforce for Health Cloud, Flex Credits Metering, Agentforce Employee Agent, Einstein GPT Platform, Einstein GPT Copilot, Einstein GPT Trust, Genie Data Platform Starter, and Einstein GPT Prompt Builder.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67353e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67353e68 ">To manage pharmacy benefits reverification requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67353e68 ">
              <p>Manage Pharmacy Benefits Verification permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Patient Support Programs as a Program Lead permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select the profile associated with program lead.
3. Click **Edit**.
4. Under Administrative Permissions, select **View Orchestrations in Automation App**.
5. Under Standard Object Permissions, provide View All Records access to Flow Orchestration Instance Related Objs.
6. Save your changes.
7. Similarly, provide these permissions to the patient services rep.