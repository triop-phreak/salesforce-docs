---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3295250a3b77efb9466afc746a1f9fbe36305859037016bf34b9f9e5feff93ee
title: Configure Transfer Credit Agent Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_transfer_credit_agent_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_transfer_credit_agent_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0351ce813c3cc1fd1c46bec5a1eb667806ba419ede63184428c7d9522664561f
description: "To give unauthenticated guest users access to the Transfer Credit Agent, clone and modify the EDU Admissions: Process Person Account and EDU Admissions: Create Prior Learning Evaluation flows."
products:
  - Education
release: "264"
---
# Configure Transfer Credit Agent Flows

To give unauthenticated guest users access to the Transfer Credit Agent, clone and modify the EDU Admissions: Process Person Account and EDU Admissions: Create Prior Learning Evaluation flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and the applicable Agentforce add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34177e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34177e71 ">To configure flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34177e71 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

## Clone the EDU Admissions: Process Person Account Flow

1. From Setup, find and select **Flows**.
2. Select **EDU Admissions: Process Person Account**.
3. Click **Save As New Flow**.
4. Enter a label and API name.
5. Click **Show Advanced**.
6. From How to Run the Flow, select **System Context Without Sharing - Access All Data**.
7. Save and activate the flow.

## Clone and Modify the EDU Admissions: Create Prior Learning Evaluation Flow

1. From Setup, find and select **Flows**.
2. Select **EDU Admissions: Create Prior Learning Evaluation**.
3. Click **Save As New Flow**.
4. Enter a label and API name.
5. Click **Show Advanced**.
6. From How to Run the Flow, select **System Context Without Sharing - Access All Data**.
7. Save your changes.
8. From the toolbox, select **DefaultUserOwnerId**.
9. For Value, enter the system admin user ID.
10. Click **Done**.
11. Replace the Process Person Account subflow element.
    1. After the Process Person Account element, click **Add element**, and then select **Subflow**.
    2. Select your cloned version of the EDU Admissions: Process Person Account subflow.
    3. Enter a label and API name.
    4. Turn on incomingPersonAccount, and then enter {!PersonAccountDetails}.
    5. Update the remaining elements in your flow to reference the new subflow element.
    6. Delete the original Process Person Account subflow element.
12. Save and activate your flow.