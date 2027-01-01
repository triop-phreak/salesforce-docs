---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a9b5fcc4fb4ee95343729125d9ce02277e7fa45c6dd5b0c55f6efbb5a603386
title: Add Objects to a Data Management Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_management_add_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_management_add_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5507b79969c3ad969804da51c870b8f4aae753460c9a5ffb2971aba9f3506b9
description: To define which records your Data Management Policy masks or deletes, add one or more objects. You can apply unique record filters and data transformation rules to each object on a policy.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Add Objects to a Data Management Policy

To define which records your Data Management Policy masks or deletes, add one or more objects. You can apply unique record filters and data transformation rules to each object on a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20246e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20246e46 ">To create, edit, and schedule Data Management Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20246e46 ">Manage Privacy Center Policies</td>
          </tr>
        </tbody>
      </table>

Before you begin:

- Review [Considerations for Processing Objects](https://help.salesforce.com/s/articleView?id=xcloud.privacy_center_object_processing.htm&release=264.0.0&type=5 "To achieve your data management goals more effectively, review key concepts around ordering objects and deleting data with privacy policies. And be aware of how errors or missing data can affect your implementation.").
- These objects and data types aren't supported in Privacy Center.
    - External objects
    - Big objects
    - Setup objects
    - Unstructured data (such as data within an attached PDF)

Complete these tasks for each object that you want to add to a policy.

- **[Filter Records on an Object](https://help.salesforce.com/s/articleView?id=xcloud.filters_conditions_data_management_policies.htm&release=264.0.0&type=5)**  
    Specify records to process with your Data Management Policy by selecting an object and setting filter conditions. You can process records that meet any condition, all conditions, or a custom arrangement of conditions.
- **[Mask or Delete Records on an Object](https://help.salesforce.com/s/articleView?id=xcloud.mask_delete_data_management_policies.htm&release=264.0.0&type=5)**  
    Define how an object’s records are masked or deleted from your org, and determine how related files and attachments are handled.
- **[Retain Records on an Object](https://help.salesforce.com/s/articleView?id=xcloud.retention_data_management_policies.htm&release=264.0.0&type=5)**  
    Choose whether you want to copy records to an external data store for retention.