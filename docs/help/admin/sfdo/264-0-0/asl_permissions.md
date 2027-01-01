---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf314ab5fc2e8315cc2c595725d53a3a92a5a9bd9e2adbd18851cc3491ccad59
title: Assign Accounting Subledger Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e585c13f14b00d48133caf63501a48bf5ffb06b8b3625a92ee7042cadc4dd03a
description: Assign permissions sets to your users to grant them access to features beyond what's included in their basic user licenses.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Assign Accounting Subledger Permission Sets

Assign permissions sets to your users to grant them access to features beyond what's included in their basic user licenses.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6486e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6486e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6486e74 ">To assign permission sets:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d6486e77 ">
            <p>Assign Permission Sets</p>
            <p>AND</p>
            <p style="margin-bottom:0;">View Setup and Configuration</p>
          </td>

        </tr>
      </tbody>
    </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_tip.png)

Tip To view the available permission set licenses, from Setup, in the Quick Find box, enter Company Settings, and then select **Company Information**.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click a user.
3. In the Permission Set Assignments section, click **Edit Assignments**.
4. Add these permission sets.
    
      
    | Permission Set | Description | Recommended for |
    | --- | --- | --- |
    | Access Accounting Subledger Growth | Access and use Accounting Subledger features. | Users who only require view access to transaction journal records. |
    | Data Pipelines Base User | Use Data Pipelines Base features. | Users who require access to processing tasks to generate transaction journal records. |
    | Manage Accounting Subledger | Access and manage Accounting Subledger features. | Users who require full access to Salesforce objects for configuration tasks such as accounting sets setup. |
    | Run Accounting Subledger Job | Run Accounting Subledger jobs. | Users who require access to processing tasks to generate transaction journal records. |
5. Save your changes.