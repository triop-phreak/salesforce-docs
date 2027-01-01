---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0e5b853ebd15e4abdcb8ec81471e030d708f9f52963e23274df55cf90c63dd3
title: Assign Data 360 Permissions for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_assign_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_assign_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15911e4c638214069af8305878f1ca4e9048cdc202c254f9844d4d2c3ecbdbe0
description: For access to the Financial Services Cloud DMO Mappings, Data Streams, and Calculated Insights in Data Cloud, assign Data Cloud for Financial Services Cloud Admin User or Data Cloud for Financial Services Cloud User.
products:
  - Financial Services
release: "264"
---
# Assign Data 360 Permissions for Financial Services Cloud

For access to the Financial Services Cloud DMO Mappings, Data Streams, and Calculated Insights in Data Cloud, assign Data Cloud for Financial Services Cloud Admin User or Data Cloud for Financial Services Cloud User.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39012e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39012e76 ">To set up <samp class="parmname">Data 360</samp> for <span>Financial Services Cloud</span> standard
              objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39012e76 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC Service</p>
              <p>AND</p>
              <p>Data Cloud for Financial Services Cloud Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, find and select **Users**.
2. Assign Data Cloud for Financial Services Cloud Admin User or Data Cloud for Financial Services Cloud User.
3. Save your changes.
    
    To verify that the package is installed, go to Installed Packages in Setup, and look for the name of the package.