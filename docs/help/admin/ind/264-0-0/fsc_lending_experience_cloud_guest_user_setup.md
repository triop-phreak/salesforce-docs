---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a839106d5933a87c0ad9cfd90a0a9efc9699515f9777e4d8da803dcec052340
title: Grant Omnistudio Access to Digital Experience Guest Users for Loan Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_experience_cloud_guest_user_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_guest_user_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77c2e53e841caeaa01634aeeac200bbcaa8d2fe51c47f5c1568b79bd9127dfce
description: Provide guest users access to the Omnistudio standard objects when they aren’t logged in to an Experience Cloud site.
products:
  - Financial Services
release: "264"
---
# Grant Omnistudio Access to Digital Experience Guest Users for Loan Applications

Provide guest users access to the Omnistudio standard objects when they aren’t logged in to an Experience Cloud site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205390e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205390e72 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205390e72 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205390e72 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205390e72 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>Omnistudio Admin</p>
              <p>AND </p>
              <p>Compliant Data Sharing Manager</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Product Catalog Management Designer</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205390e72 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205390e72 ">
              <p>Omnistudio User</p>
              <p>AND </p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Product Catalog Management Viewer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an OmniStudio permission set for Digital Experience guest users](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_for_digital_experience_guest_users_7532.htm&type=5&language=en_US).
2. [Assign an OmniStudio permission set to Digital Experience guest users](https://help.salesforce.com/s/articleView?id=xcloud.os_assign_an_omnistudio_permission_set_to_digital_experience_guest_users_7611.htm&type=5&language=en_US).
3. [Create sharing rules for Digital Lending Experience Cloud guest users](https://help.salesforce.com/s/articleView?id=xcloud.os_create_sharing_rules_for_digital_experience_guest_users_7680.htm&type=5&language=en_US).