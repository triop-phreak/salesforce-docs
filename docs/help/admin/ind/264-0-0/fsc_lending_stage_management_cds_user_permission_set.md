---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36f4d2814d83e710fa6b6a075d8d8289a89e36f58deddd79a1f08c8b8e9093ae
title: Create Permission Sets for Compliant Data Sharing for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_cds_user_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_cds_user_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8713c14766240e08cd9d42daae9bf34847d69dd5716e48edbec8e5643fb6caa4
description: Create a permission set for the users who configure Digital Lending, Stage Management, and Compliant Data Sharing and another permission set for Compliant Data Sharing users.
products:
  - Financial Services
release: "264"
---
# Create Permission Sets for Compliant Data Sharing for Digital Origination for Lending

Create a permission set for the users who configure Digital Lending, Stage Management, and Compliant Data Sharing and another permission set for Compliant Data Sharing users.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118531e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">To configure Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">To run Stage Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">Stage Management Design User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118531e69 ">Use Compliant Data Sharing</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Create a permission set for the Compliant Data Sharing users.
    1. Select **New**.
    2. Enter FSCCDSUser as the label.
        
        You can customize the label to meet your business needs.
    3. Enter FSCCDSUser as the API Name.
        
        The developer name FSCCDSUser is used in the CDSUtil Apex file. If you enter a unique developer name, you must update the permission set in the Apex file.
    4. Enter a description.
    5. Select **None** as the license, and then save your changes.
    6. Under System, click **System Permissions**, and then click **Edit**.
    7. Select the **Use Compliant Data Sharing** permission.
    8. Save your changes. If a confirmation window appears, click **Save**.
3. Create a permission set for the users who configure and manage participant roles and participant groups.
    1. Click **New**.
    2. Enter FSCCDSConfigUser as the label.
        
        A unique API name is provided automatically, but you can change it.
    3. Enter a description for the permission set.
    4. Select **None** as the license, and then save your changes.
    5. On the Permission Sets Setup page, click the name of your new permission set.
    6. On the Compliant Data Sharing Manager Permission Set page, under System, click **System Permissions**, and then click **Edit**.
    7. Select the **Configure Compliant Data Sharing** permission.
    8. If necessary, deselect the **Use Compliant Data Sharing** permission.
    9. Save your changes. If a confirmation window appears, click **Save**.