---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dcf4d87f123fbea0b01bd7091e50da34b142dcb6b11739c573201a2ceabef6c
title: Create Digital Origination for Lending Stage Management Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_autolaunched_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_autolaunched_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a2a78dec5f7af62e1f31f58f22577605bc166c3e6cf8d70e8f53a073d558e59
description: Create an AutoLaunched Flow with an Apex Action element that is set to run the AutoLoanCDSUtil Apex file.
products:
  - Financial Services
release: "264"
---
# Create Digital Origination for Lending Stage Management Flow

Create an AutoLaunched Flow with an Apex Action element that is set to run the AutoLoanCDSUtil Apex file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d239666e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d239666e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

Autolaunched Flow: Launches when invoked by Apex, processes, REST API, and so on. This autolaunched flow runs in the background.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Start From Scratch**, and click **Next**.
4. Select **Autolaunched Flow (No Triggers)**, and click **Create**.
5. Click the Add element icon.
6. In the Search box, enter Action, and then select the **Action** element.
7. In the Search Actions box, enter Apex, and then select **apex-AutoLoanCDSUtil**.
8. Enter Digital Lending Stage Management as the label and the API name.
9. Turn on Set Input Values for the Selected Actions.
10. In the Enter value or search resources box, select **New Resource**.
11. Select **Variable** as the resource type.
12. Enter RecordId as the API name.
13. Select **Text** as the data type.
14. Select **Available for input**.
15. Save and activate the flow.