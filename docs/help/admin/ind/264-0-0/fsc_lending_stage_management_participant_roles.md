---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 649d8e7d3d76aa90ca6c0b841b9181f9da00f686fb5997b62f9983e5798aa52f
title: Add Participant Roles for Digital Origination for Lending Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_participant_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_participant_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f004413e209dde9d7f6e63179e626eb25b1b3cbc6eae6efb3327d24fdeb3ccb
description: Create participant roles for the Application Form, Application Form Product, and Party Profile objects.
products:
  - Financial Services
release: "264"
---
# Add Participant Roles for Digital Origination for Lending Objects

Create participant roles for the Application Form, Application Form Product, and Party Profile objects.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d289312e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d289312e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

In this example, create participant roles that define the access levels agents and underwriters have on the personal loan application records at each stage. For each object, create no access, read/write, and read-only participant roles.

1. From Setup, in the Quick Find box, enter Participant Roles, and then select **Participant Roles**.
2. Create the Application Form No Access participant role.
    1. Click **New**.
    2. Enter Application Form No Access as the name.
    3. Enter ApplicationFormNoAccess as the API name.
    4. Select **Application Form** as the parent object.
    5. Select **No Access** as the default access level.
    6. Save your changes.
3. Create the Application Form Read/Write participant role.
    1. Click **New**.
    2. Enter Application Form Read Write as the name.
    3. Enter ApplicationFormReadWrite as the API name.
    4. Select **Application Form** as the parent object.
    5. Select **Read/Write** as the default access level.
    6. Save your changes.
4. Create the Application Form Read Only participant role.
    1. Click **New**.
    2. Enter Application Form Read Only as the name.
    3. Enter ApplicationFormReadyOnly as the API name.
    4. Select **Application Form** as the parent object.
    5. Select **Read Only** as the default access level.
    6. Save your changes.
5. Similarly, create the Application Form Product and Party Profile objects.