---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0075c840af810def1067e774adb7be79be69c2b3bea8e4f4ba52f15b2512937f
title: Permission Sets for CMDB
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmdb_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmdb_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f598be96e1c8af77e5b5b7bed54b0e0158a7f31051f7d12f84c9fb4fe2d2da3c
description: The Configuration Management Database (CMDB) permission sets provide different levels of access. The number of permission set licenses in your Salesforce org depends on your license configuration and on how your solution is packaged. Permission set licenses entitle users to access features that aren’t included in their user licenses.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Permission Sets for CMDB

The Configuration Management Database (CMDB) permission sets provide different levels of access. The number of permission set licenses in your Salesforce org depends on your license configuration and on how your solution is packaged. Permission set licenses entitle users to access features that aren’t included in their user licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d40531e79">Included Permissions</th>
          <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" id="d40531e82">CMDB Permission Sets</th>
        </tr>
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40531e88">IT Service Configuration Item Owner</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40531e91">IT Service Configuration Item Reader</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40531e94">IT Service Configuration Item Type Manager</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40531e97">IT Service Configuration Item Type Reader</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40531e100">IT Service Related Records Reader</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="IT Service Configuration Item Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e79 ">View configuration items </td>

          <td data-label="IT Service Configuration Item Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e88 ">Yes </td>

          <td data-label="IT Service Configuration Item Type Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e91 ">Yes</td>

          <td data-label="IT Service Configuration Item Type Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e94 ">No</td>

          <td data-label="IT Service Related Records Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e97 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e100 ">No</td>

        </tr>
        <tr class="">
          <td data-label="IT Service Configuration Item Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e79 ">Create or edit configuration items </td>

          <td data-label="IT Service Configuration Item Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e88 ">No</td>

          <td data-label="IT Service Configuration Item Type Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e91 ">No</td>

          <td data-label="IT Service Configuration Item Type Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e94 ">No</td>

          <td data-label="IT Service Related Records Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e97 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e100 ">No</td>

        </tr>
        <tr class="">
          <td data-label="IT Service Configuration Item Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e79 ">Own and manage assigned configuration items </td>

          <td data-label="IT Service Configuration Item Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e88 ">Yes</td>

          <td data-label="IT Service Configuration Item Type Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e91 ">No</td>

          <td data-label="IT Service Configuration Item Type Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e94 ">No</td>

          <td data-label="IT Service Related Records Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e97 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e100 ">No</td>

        </tr>
        <tr class="">
          <td data-label="IT Service Configuration Item Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e79 ">View configuration item types</td>

          <td data-label="IT Service Configuration Item Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e88 ">No</td>

          <td data-label="IT Service Configuration Item Type Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e91 ">No</td>

          <td data-label="IT Service Configuration Item Type Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e94 ">No</td>

          <td data-label="IT Service Related Records Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e97 ">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e100 ">No</td>

        </tr>
        <tr class="">
          <td data-label="IT Service Configuration Item Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e79 ">Create or manage configuration item types </td>

          <td data-label="IT Service Configuration Item Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e88 ">No</td>

          <td data-label="IT Service Configuration Item Type Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e91 ">No</td>

          <td data-label="IT Service Configuration Item Type Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e94 ">Yes</td>

          <td data-label="IT Service Related Records Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e97 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e100 ">No</td>

        </tr>
        <tr class="">
          <td data-label="IT Service Configuration Item Owner" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e79 ">View related records (Incident, Problem, Change, Release) </td>

          <td data-label="IT Service Configuration Item Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e88 ">No</td>

          <td data-label="IT Service Configuration Item Type Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e91 ">No</td>

          <td data-label="IT Service Configuration Item Type Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e94 ">No</td>

          <td data-label="IT Service Related Records Reader" class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e97 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40531e82 d40531e100 ">Yes</td>

        </tr>
      </tbody>
    </table>

The permission sets give access to these CMDB objects:

- Configuration Item
- Configuration Item Type
- Configuration Item Attributes
- Configuration Item Attribute Set
- Configuration Item Relationship
- Related Record Link

Additional Permission Sets

 
| Permission Set Group | Purpose |
| --- | --- |
| IT Service Configuration Item Owner | Grants access to create and manage assigned configuration items and related records |
| IT Service Configuration Item and Asset Discovery Manager | Grants access to create, manage, and view configuration items, configuration item types, and related relationships in CMDB. |