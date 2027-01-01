---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d4faededb45c27bb37ff744b564323ff7c798f2ee64c40acd12aec481bf076
title: Clone the Initiate Automated Customer Account Transfer Salesforce Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_acat_clone_activate_salesforce_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_clone_activate_salesforce_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cf0eb698625c0f77970a00570be032baf0ce77b3dd0db43c61dfe4dcaa5fb55
description: Show your users the step-by-step instructions for submitting an Initiate Automated Customer Account Transfer request for a client. Customize the flow to meet your business needs.
products:
  - Financial Services
release: "264"
---
# Clone the Initiate Automated Customer Account Transfer Salesforce Flow

Show your users the step-by-step instructions for submitting an Initiate Automated Customer Account Transfer request for a client. Customize the flow to meet your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d313686e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d313686e71 ">To clone the Initiate Automated Customer Account Transfer flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d313686e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Initiate Automated Account Transfer orchestration notifies the account that an Automated Account Transfer request was made and attempts to process the request. If the attempt is successful, the orchestration closes the associated case and notifies the account. If the attempt fails, the orchestration notifies the case owner.

Customize and add the Initiate Automated Account Transfer orchestration to the Initiate Automated Account Transfer service process.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Find and select the **Process Wealth Automated Customer Account Transfer Request** orchestration template.
4. Save your changes.
5. Enter a label and a description for the orchestration.
6. Enter WlthAutoAcctTfrRqst as the API name for the orchestration.
7. Save your changes.
8. Refresh the Process Wealth Automated Customer Account Transfer Request page.
9. Save and activate the Wealth Automated Customer Account Transfer Request flow orchestration.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&language=en_US)