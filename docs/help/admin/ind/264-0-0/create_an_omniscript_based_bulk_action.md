---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16d32da09456f8fe5eea95293c5aaac2b7e6a3f9cad000e6b9ee990759e39bb2
title: Create an OmniScript-Based Bulk Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_an_omniscript_based_bulk_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_an_omniscript_based_bulk_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fdf09004dd502210030c8cf9df4f4cdf42290c5f45ef5ec7cbb04e713a0ab91
description: To perform actions on multiple prospects in the Actionable List Members component, create an OmniScript-based bulk action.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an OmniScript-Based Bulk Action

To perform actions on multiple prospects in the Actionable List Members component, create an OmniScript-based bulk action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3549e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3549e72 ">To create an OmniScript-based bulk action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3549e72 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

To create an OmniScript-based action, see [Create an OmniScript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omniscript_8570.htm&type=5&language=en_US). To use the almRecordIds and referenceRecordIds variables in an OmniScript, use merge fields in the format %variablename%—for example, %almRecordIds%. To use merge fields, see [Access OmniScript Data JSON with Merge Fields](https://help.salesforce.com/s/articleView?id=xcloud.os_access_omniscript_data_json_with_merge_fields_22053.htm&type=5&language=en_US).