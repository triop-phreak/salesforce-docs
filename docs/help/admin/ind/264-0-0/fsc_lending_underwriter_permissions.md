---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16bc4c70e90abe992bc679a23c253ceddac84a4f93d061b446c04aa9021360a8
title: Create and Assign an Underwriter Permission Set for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_underwriter_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_underwriter_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6642eea2e26f4ca3a5ebe10dbd4cc87be32d36365495afc1104a1a7e6fd67efd
description: Create a permission set that grants users access to the Digital Lending Underwriter Console features.
products:
  - Financial Services
release: "264"
---
# Create and Assign an Underwriter Permission Set for Digital Origination for Lending

Create a permission set that grants users access to the Digital Lending Underwriter Console features.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d265000e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d265000e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d265000e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d265000e69 ">To use the Underwriter Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d265000e69 ">Digital Lending Workbench permission</td>

          </tr>
        </tbody>
      </table>

1. Create an Underwriter Console permission set.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Next to the Digital Lending permission set, click **Clone**.
    3. Enter a label and unique API name, such as Underwriter Console.
    4. Save your changes.
    5. Click **System Permissions**.
    6. Click **Edit**.
    7. Select **Digital Lending Workbench**.
    8. Save your changes.
2. Assign the Underwriter Console permission set to users.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click the permission set that you created.
        
        For example, Underwriter Console.
    3. Click **Manage Assignments**, and then click **Add Assignments**.
    4. Select the users who use the feature, and then click **Assign**.