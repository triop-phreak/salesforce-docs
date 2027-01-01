---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 202ee8d5fc4237aa06d5af9121db017dab267339b95878a1cb15f1eb9b87dd21
title: Enable Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/enable-data-pipelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.enable-data-pipelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d00c98236a678793503125b1e50c653d82f7cfc5a6aace79bdfa4b7af84bc8c8
description: To create and run Data Processing Engine definitions, enable Data Pipelines. With Data Pipelines, you can query and compute the data available in your Salesforce org.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Enable Data Pipelines

To create and run Data Processing Engine definitions, enable Data Pipelines. With Data Pipelines, you can query and compute the data available in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44411e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e71 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e71 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e71 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e71 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e71 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44411e71 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Data Pipelines, and select Get Started.
2. Enable Data Pipelines and refresh the page.
3. Assign permission sets to users:
    
    1. Admin user: Data Pipelines Base User permission set
    
    1. Standard user: Use Data Processing Engine permission set