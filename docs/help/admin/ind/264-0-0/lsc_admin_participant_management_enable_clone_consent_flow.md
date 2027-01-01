---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 473bc3a7647cc3cfd5bcde2dcc844d8dbea4d526df3d388ca48e8f5d4b582a6a
title: Clone and Activate a Flow for E-Consents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_enable_clone_consent_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_enable_clone_consent_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddaf8eff925b725ae8c84079851c2f4d49e14425164fede72ce25370729912bb
description: Participant Management provides flows that you can use to digitize your consent management process. Clone and manage the flows so that your users can manage consent forms from an object page.
products:
  - Life Sciences
release: "264"
---
# Clone and Activate a Flow for E-Consents

Participant Management provides flows that you can use to digitize your consent management process. Clone and manage the flows so that your users can manage consent forms from an object page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55501e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55501e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55501e66 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and select it.
2. Open the **Review and Create Consent Requests** flow.
3. Click **Save As**.
4. Enter a label and description for the flow.
    
    The API name is automatically populated.
5. Save your changes.
6. Activate the flow.

You can create a screen flow to use the above cloned flow as a subflow.