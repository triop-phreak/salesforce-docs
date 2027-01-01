---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4abb6be15355ab5dc9e0a2b0e5db2c61417cb558ee96522fb88ac22f77906eb
title: Verify the Financial Services Cloud SSOT Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_verify_ssot.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_verify_ssot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 537006b7d2b66929f17358ed6f906bf50ac6c2de1198e6a313c44ab88c834e87
description: Confirm that the Salesforce Standard Data Model SSOT is version 1.122 or above.
products:
  - Financial Services
release: "264"
---
# Verify the Financial Services Cloud SSOT Version

Confirm that the Salesforce Standard Data Model SSOT is version 1.122 or above.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82837e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82837e70 ">To set up <span>Data 360</span> for <span>Financial Services Cloud</span> standard
              objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82837e70 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82837e70 ">To set up <span>Data 360</span> for <span>Financial Services Cloud</span> Managed
              Package</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82837e70 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Salesforce, in Setup, in the Quick Find box, enter Installed Packages, then select **Installed Packages**.
2. Verify that the Salesforce Standard Data Model SSOT is version 1.122 or above.

If the version is less than 1.122, contact your Salesforce account representative.