---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4c0dceddc6ca80eaaaf6e97ba1dfe40f60b1153ec262f46c6b98f20efdb2eb7
title: Auto-Complete Case Milestones by Using Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_auto_complete_case_milestone_using_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_auto_complete_case_milestone_using_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27a4eca3235992088532be6475414e03340cd7dc4fa88c1e33aa882f30d877ae
description: Configure a flow that automatically marks milestones Completed on cases that match unique criteria. In your flow, define one or more case criteria that must be satisfied for a milestone to be marked Completed.
products:
  - Service Cloud
release: "264"
---
# Auto-Complete Case Milestones by Using Flow

Configure a flow that automatically marks milestones Completed on cases that match unique criteria. In your flow, define one or more case criteria that must be satisfied for a milestone to be marked Completed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114957e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114957e59 ">To view entitlements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114957e59 ">Read on Entitlement</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114957e59 ">To change entitlements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114957e59 ">Edit on Entitlement</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114957e59 ">To create and update entitlement processes and milestones:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114957e59 ">Manage Entitlement</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114957e59 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114957e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Entitlement Processes in the Quick Find box, then select **Entitlement Processes**.
2. Click the name of an entitlement process.
3. Click **New** on the Milestones related list.
4. Choose the milestone.
5. In Time Trigger (Minutes), enter the number of minutes in which users must complete the milestone before it triggers an action.
6. Save the milestone.
7. Click the milestone to add completion criteria.
8. Under Completion Criteria, click **Add Actions**, and then select **New Flow**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note Completion criteria is evaluated as part of case editing, and this evaluation happens on a per-case basis. When performing bulk actions on cases, be mindful that you can hit other limits, such as SOQL query limits and the number of rows processed.
9. Save and open the flow in Flow Builder.
10. In Flow Builder, click **Milestone Validation Decision**, and then select **Edit Element**.
11. Under OUTCOME DETAILS, add one or more conditions for auto-completion of case milestones.
12. Save your changes and activate the flow.