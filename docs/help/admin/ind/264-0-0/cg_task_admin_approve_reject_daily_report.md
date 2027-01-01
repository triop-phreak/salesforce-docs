---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5b156d635042ad4e89e849541685fdf7bbf0bb1cae0bf27e525266a2dd0d4d2
title: Approve or Reject a Daily Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_approve_reject_daily_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_approve_reject_daily_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8d56d70a2bfadc5e70258cc5f3e7ef2ff783bc7226c0aef97eeb6f000151f5d
description: Supervisors can review their reps’ daily reports whose status is Released, and can either approve or reject the reports.
products:
  - Consumer Goods
release: "264"
---
# Approve or Reject a Daily Report

Supervisors can review their reps’ daily reports whose status is Released, and can either approve or reject the reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4255e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4255e63 ">To approve or reject daily reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4255e63 ">
              <p>CGCloud Supervisor</p>
              <p style="margin-bottom:0;">OR </p>
              <p style="margin-bottom:0;">CGCloud Retail Supervisor User AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Daily Reports**, and then select a report whose status is Released.
2. In the Approval History related list, for the reports whose status is Pending, click either **Approve**, or **Reject**.
    
    If you approve a report, the report can’t be further edited. If you reject a report, a sales rep can edit the report, and then resend the report for approval. If the workflow that's assigned to a daily report template requires no approval, then the report is auto-approved, and its state changes to Approved.
3. Enter any comments, if necessary.