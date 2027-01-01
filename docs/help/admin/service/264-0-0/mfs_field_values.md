---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3942a49bb6004631c0227ba9afdeb26d9cd7af42d0e36bc1ab7c00ec1da5721a
title: Initial Field Values in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_field_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_field_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 681e725bcf9647c5d2349fb08d3daa2b1f125b3ad448026f8145227641992e03
description: The initial value shown in a field when running a quick action depends on several factors.
products:
  - Field Service
release: "264"
---
# Initial Field Values in the Field Service Mobile App

The initial value shown in a field when running a quick action depends on several factors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

When running a quick action from the mobile app, like for creating a work order, it can be difficult to identify where initial field values come from. Fields can have default values that you can find using Object Manager. Also, quick actions can have predefined values for fields. We try to use a predefined value as the initial value, and only use a different value when no predefined value exists or when offline.

The following table lists the initial field values given different criteria.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102759e86">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102759e89">Does a Predefined Value Exist?</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102759e92">Initial Online Value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102759e95">Initial Offline Value</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d102759e86 ">Create a new record</td>

          <td data-label="Does a Predefined Value Exist?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e89 ">Yes</td>

          <td data-label="Initial Online Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e92 ">Predefined Value*</td>

          <td data-label="Initial Offline Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e95 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Does a Predefined Value Exist?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e89 ">No</td>

          <td data-label="Initial Online Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e92 ">Default Value</td>

          <td data-label="Initial Offline Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e95 ">None</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d102759e86 ">Update an existing record</td>

          <td data-label="Does a Predefined Value Exist?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e89 ">Yes</td>

          <td data-label="Initial Online Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e92 ">Predefined Value*</td>

          <td data-label="Initial Offline Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e95 ">Existing Value</td>

        </tr>
        <tr class="">
          <td data-label="Does a Predefined Value Exist?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e89 ">No</td>

          <td data-label="Initial Online Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e92 ">Existing Value</td>

          <td data-label="Initial Offline Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d102759e95 ">Existing Value</td>

        </tr>
      </tbody>
    </table>

\* Predefined values can contain formulas. A blank value appears if the server can’t resolve the formula.

#### See Also

- [Set Predefined Field Values for Quick Action Fields](https://help.salesforce.com/articleView?id=predefined_field_values.htm&language=en_US)