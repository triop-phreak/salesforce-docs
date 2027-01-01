---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe4795a752df33552a06d4becf5143f4d34ddfd15236eb66f574c82ee9859a65
title: Clone the Report First Notice of Loss for Homeowners Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_home_fnol_clone_activate_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_home_fnol_clone_activate_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee6b6b3947ec15f534dcf1c754a796ef2bf0a2993afe11a97a72b5773a4163bb
description: Show your users the step-by-step instructions to submit a First Notice of Loss for Homeowners request for a client. You can customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Report First Notice of Loss for Homeowners Salesforce Flow

Show your users the step-by-step instructions to submit a First Notice of Loss for Homeowners request for a client. You can customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180627e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180627e69 ">To clone the Report First Notice of Loss for Homeowners flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180627e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Process Report First Notice of Loss for Homeowners orchestration notifies the account that an Report First Notice of Loss for Homeowners request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Process Report First Notice of Loss for Homeowners orchestration to the Report First Notice of Loss for Homeowners service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Click **Use a Template**.
4. Select **Flow Orchestration Templates** from the list.
5. Find and select the **Process Report First Notice of Loss for Homeowners** orchestration.
6. Save your changes.
7. Enter a label and a description for the orchestration.
8. Enter ProcRptFstNtceOfLsHo as the API name for the orchestration.
9. Save your changes.
10. Refresh the Process Report First Notice of Loss for Homeowners orchestration page.
11. Activate the flow orchestration.