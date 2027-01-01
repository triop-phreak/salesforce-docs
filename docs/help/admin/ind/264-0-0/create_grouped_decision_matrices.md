---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3fada220b7185f5e7a26615dec6b5ca72d493080050bc474a07b5216ee0e023
title: Create Grouped Decision Matrices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_grouped_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_grouped_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cab4b6af77f640d940c5d40453d7a8c9ede4eb855d082a1d8695524b79deedd4
description: You can create a decision matrix that groups rows in versions based on a group key and, if necessary, a sub group key. Versions in a grouped decision matrix can have different start date time values. When a grouped matrix is invoked, the group or subgroup keys are considered like input variables, for which you must provide values for lookup.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Grouped Decision Matrices

You can create a decision matrix that groups rows in versions based on a group key and, if necessary, a sub group key. Versions in a grouped decision matrix can have different start date time values. When a grouped matrix is invoked, the group or subgroup keys are considered like input variables, for which you must provide values for lookup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20680e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e69 ">To create, update, and delete decision matrices and matrix versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e69 ">To use decision matrices in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20680e69 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

- **[Considerations for Grouped Decision Matrix Versions](https://help.salesforce.com/s/articleView?id=ind.considerations_for_grouped_decision_matrices.htm&release=264.0.0&type=5)**  
    For effective creation and management of grouped decision matrix versions, ensure that versions meet the specified criteria.
- **[Create and Configure a Grouped Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.create_the_matrix_version_for_the_first_group.htm&release=264.0.0&type=5)**  
    When you create a grouped decision matrix, the first grouped version is created by default. This version has the same name as the matrix, but is suffixed with V1. Edit the name to give the version a descriptive name, and add a group key or a sub group key value. When you configure the first version of a grouped decision matrix, you also specify the column headers for all versions. You can’t create other group versions before creating the column headers in the first version.
- **[Create and Configure Subsequent Versions of the Grouped Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.create_the_matrix_versions_for_the_other_groups.htm&release=264.0.0&type=5)**  
    After creating a grouped decision matrix and configuring the matrix's first version, you can create subsequent versions with different key or subgroup key values and varying row data. You can't create column headers for subsequent versions of a grouped decision matrix because column headers are inherited from the first version.
- **[How to Design a Grouped Decision Matrix (Example)](https://help.salesforce.com/s/articleView?id=ind.bre_design_grouped_decision_matrix.htm&release=264.0.0&type=5)**  
    When your business requires you to have multiple similar matrices with the same input and output headers, consider creating a grouped matrix. Learn how to create a grouped decision matrix and call it from an expression set version.