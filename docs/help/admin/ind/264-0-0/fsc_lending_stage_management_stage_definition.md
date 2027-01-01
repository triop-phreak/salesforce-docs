---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7df4b16e74e04b861142273f7480da04a4c5afc4ee707679348c05e464fca3f8
title: Create a Stage Definition for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_stage_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_stage_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db0a14ab2fa038d48a0150deb1703e5399d5d13d18685f80f9763d3b78e494de
description: Create a stage definition for the Application Form Product reference object and the Stage field.
products:
  - Financial Services
release: "264"
---
# Create a Stage Definition for Digital Origination for Lending

Create a stage definition for the Application Form Product reference object and the Stage field.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d318126e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d318126e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

In this example, create a stage definition for the Application Form Product object that controls how the personal loan application transitions through stages such as Intake, Submitted, In Review, and Contract Generation.

1. From Setup, in the Quick Find box, enter Stage Management, and then select **Stage Management**.
2. Click **New**.
3. Enter Digital Lending Stage Management as the name of the stage definition.
4. Select **Application Form Product** as the reference object.
5. Select **Stage** as the reference object field.
6. Enter a description.
7. Save the stage definition.