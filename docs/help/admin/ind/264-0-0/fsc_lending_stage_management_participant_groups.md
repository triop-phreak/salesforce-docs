---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4378008bcdb3641fdad6e98a6d8b2d49d71b64bf14f657d7a2d95a15e9614aad
title: Create Participant Groups for Compliant Data Sharing Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_participant_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_participant_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d871df8d00d0312d6283f2e0f958ba11f036f46dfc3fe0eecbdf5619970c541d
description: Create the Underwriter_Group and Agent_Group participant groups. Compliant Data Sharing uses participant groups to define groups of users with the same role in their record interactions.
products:
  - Financial Services
release: "264"
---
# Create Participant Groups for Compliant Data Sharing Digital Origination for Lending

Create the Underwriter\_Group and Agent\_Group participant groups. Compliant Data Sharing uses participant groups to define groups of users with the same role in their record interactions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d254730e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254730e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

In this example, create the Agent\_Group and Underwriter\_Group participant groups that Compliant Data Sharing uses to manage access to the personal loan application records at each stage.

1. From Setup, in the Quick Find box, enter Participant Groups, and then select **Participant Groups**.
2. Click **New**.
3. Enter Agent\_Group as the name.
4. Enter Agent\_Group as the developer name.
5. Save your changes.
6. Similarly, create the Underwriter\_Group participant group.