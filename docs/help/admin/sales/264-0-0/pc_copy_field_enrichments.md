---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd9b74ab281af6226c01cd81c108b419a449de9b84a43fb0242c8e618956016c
title: Copy Field Enrichments for Prospecting Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pc_copy_field_enrichments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pc_copy_field_enrichments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b268f6d9022f78d1098833e16700ab41a11e67d668d51dfbdefdb3ef0f37a3c
description: Copy data from Data 360 into your org using the Copy Field Enrichment settings. Copy Fields show field data copied from objects with a 1-to-1 relationship to a Data 360 Individual, Unified Individual, Data 360 Account, or Unified Account DMO.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Copy Field Enrichments for Prospecting Center

Copy data from Data 360 into your org using the Copy Field Enrichment settings. Copy Fields show field data copied from objects with a 1-to-1 relationship to a Data 360 Individual, Unified Individual, Data 360 Account, or Unified Account DMO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong>, <strong>Unlimited</strong> Editions, <strong>Agentforce 1 Edition</strong>, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Prospecting Center is scheduled for retirement in all Salesforce orgs as of April, 2026. For existing customers, Prospecting Center remains available till April 2027.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52494e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52494e87 ">To view enrichments in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52494e87 ">View Setup</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52494e87 ">To view a specific enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52494e87 ">You must have access to the data space used in the enrichment. Set Salesforce Data
              Cloud permission set, such as Data Aware Specialist, feature permission to allow data space
              access.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52494e87 ">To create or update enrichments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52494e87 ">
              <ul>
                <li>Customize Application AND</li>

                <li>Data Cloud User AND</li>

                <li>Write Access to Data Action AND</li>

                <li>Write Access to Data Space Definition</li>

              </ul>
              <p style="margin-bottom:0;">If you enabled enhanced security data spaces, you also need the permission Customize
                Data Actions on the Dataspace Scope.</p>
            </td>

          </tr>
        </tbody>
      </table>

CIO objects must have an Individual ID as the dimension. Multidimensional CIO objects aren’t supported. For example, adding a field for Lifetime Value copied from a Calculated Insight object.

1. From Setup, in the Quick Find box, enter Permission Sets, and then open **Customer 360 Data Platform Integration**.
2. Select **Object Settings**.
3. Search for and click **Accounts**.
4. In the Object Permissions section, select **Read**, **Delete**, **View All Records**, and **Modify All Records**.
5. Repeat steps 3 and 4 for **Leads** and **Contacts**.
6. Save your changes.