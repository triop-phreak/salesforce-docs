---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 641b56a1efa34a7be3781eea235a29da241989b40031dd2647cb6af26e9600f5
title: Standard Decision Matrices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/standard_decision_matrices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.standard_decision_matrices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1b8198eec54f1345c7cdade17b2baf77f489bd5a0647c43c5438b5574c25af9
description: Standard decision matrices have characteristics, such as input columns, output columns, and versions, that are common to all decision matrices, irrespective of their type. Use standard decision matrices when you don't need the matrix to be part of a group or to be versioned row by row.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Standard Decision Matrices

Standard decision matrices have characteristics, such as input columns, output columns, and versions, that are common to all decision matrices, irrespective of their type. Use standard decision matrices when you don't need the matrix to be part of a group or to be versioned row by row.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

Here’s how a standard decision matrix is structured and called:

- Matrix with one or more input columns:
    - Each input or set of inputs must be unique
    - Inputs from calling processes, such as attributes and remote options, must match column header names
    - A calling process includes input column header names and input data in one JSON
- Matrix with one or more output columns:
    - Outputs and sets of outputs need not be unique
    - Output column header names and output data are returned in one JSON

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example This standard decision matrix has two input columns and one output column.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d22011e88">Input Data</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22011e90">Output Data</th>
              </tr>
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22011e93">StudentAge</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22011e95">GPA (Number Range)</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22011e97">Qualified (Boolean)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="StudentAge" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e93 ">25</td>
                <td data-label="GPA (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e95 ">3</td>
                <td data-label="Qualified (Boolean)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e90 d22011e97 ">Not checked</td>
              </tr>
              <tr class="">
                <td data-label="StudentAge" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e93 ">25</td>
                <td data-label="GPA (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e95 ">2</td>
                <td data-label="Qualified (Boolean)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e90 d22011e97 ">Not checked</td>
              </tr>
              <tr class="">
                <td data-label="StudentAge" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e93 ">15</td>
                <td data-label="GPA (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e95 ">2</td>
                <td data-label="Qualified (Boolean)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e90 d22011e97 ">Not checked</td>
              </tr>
              <tr class="">
                <td data-label="StudentAge" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e93 ">15</td>
                <td data-label="GPA (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e95 ">3</td>
                <td data-label="Qualified (Boolean)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e90 d22011e97 ">Not checked</td>
              </tr>
              <tr class="">
                <td data-label="StudentAge" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e93 ">16</td>
                <td data-label="GPA (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e95 ">2</td>
                <td data-label="Qualified (Boolean)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e90 d22011e97 ">Not checked</td>
              </tr>
              <tr class="">
                <td data-label="StudentAge" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e93 ">16</td>
                <td data-label="GPA (Number Range)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e88 d22011e95 ">3</td>
                <td data-label="Qualified (Boolean)" class="slds-cell-wrap" style="vertical-align:top;" headers="d22011e90 d22011e97 ">Checked</td>
              </tr>
            </tbody>
          </table>