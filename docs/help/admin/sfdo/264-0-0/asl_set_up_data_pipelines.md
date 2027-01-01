---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b38c13ca11a1ea7e1a1db304ffafae00be3d46a95e124c67bb3cfc2aaa3cfc46
title: Set Up Data Pipelines for Accounting Subledger
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_set_up_data_pipelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_set_up_data_pipelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a14de3bc20d3016d2ad8ffa4f5987d9625ff3945d290597416ece92db734d14b
description: Complete the requirements to enable Data Pipelines for Accounting Subledger.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Set Up Data Pipelines for Accounting Subledger

Complete the requirements to enable Data Pipelines for Accounting Subledger.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1092e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1092e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1092e74 ">To assign permission sets:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d1092e77 ">
            <p>Assign Permission Sets</p>
            <p>AND</p>
            <p style="margin-bottom:0;">View Setup and Configuration</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1092e74 ">To enable Data Pipelines:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d1092e77 ">
            <p>Data Pipelines Base User permission set</p>
            <p>AND</p>
            <p style="margin-bottom:0;">System Administrator profile</p>
          </td>

        </tr>
      </tbody>
    </table>

Accounting Subledger’s accounting sets rely on the Data Processing Engine to generate accounting data. To use Data Processing Engine, assign at least one active user to the Data Pipelines Base User permission set, and turn on Data Pipelines. That user can then manage accounting sets and run Accounting Subledger jobs using flows or invocable actions.

## Assign Users to the Data Pipelines Base User Permission Set

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **Data Pipelines Base User**.
3. Click **Manage Assignments** and then **Add Assignments**.
4. Select the checkboxes next to the names of the users to assign to the permission set, and then click **Assign**.
5. Save your changes.

## Enable Data Pipelines for Accounting Subledger

1. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Getting Started**.
2. Turn on **Data Pipelines**.

If you can't find Data Pipelines in Setup after you're assigned the Data Pipelines Base User permission set, refresh the browser tab. See [Enable Data Pipelines](https://help.salesforce.com/s/articleview?id=sf.reference_data_processing_engine_requirements.htm&type=5)