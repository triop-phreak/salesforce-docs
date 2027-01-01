---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f62bfbf776fbc1cd941ca935150129d3060e5737aa0bb0827f888f8ec00028d2
title: Assign Permissions to View Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_assign_flexcard_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_assign_flexcard_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6655a78fb8ade51226601bb0dc5ab5e7b03faff1efadc71515d2122fa7ac9af2
description: Give users access to Omnistudio so that they can create and run Omniscripts, Data Mapper, Flexcards, and Integration Procedures when viewing and interacting with Flexcards.
products:
  - Financial Services
release: "264"
---
# Assign Permissions to View Flexcards

Give users access to Omnistudio so that they can create and run Omniscripts, Data Mapper, Flexcards, and Integration Procedures when viewing and interacting with Flexcards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77253e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77253e67 ">To use <span>Data 360</span> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77253e67 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin User </p>
              <p>OR</p>
              <p>Data Cloud for Financial Services Cloud User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Confirm that the Omnistudio Admin or Omnistudio User, and Data Cloud for Financial Services Cloud User or Data Cloud for Financial Services Cloud Admin User permission set is assigned to the users.
3. If a permission set isn't assigned to the users, follow these steps:
    1. In the Permission Set Assignments related list, click **Edit Assignments**.
    2. Add the Omnistudio Admin or Omnistudio User permission set to Enabled Permission Sets.
    3. Add the Data Cloud for Financial Services Cloud User or Data Cloud for Financial Services Cloud Admin User permission set to Enabled Permission Sets.
    4. Save your changes.

#### See Also

- [OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)