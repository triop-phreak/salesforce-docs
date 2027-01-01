---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c44741ff3b18d8cff24babc3c95c4f1069daddd103bcdbac566b0e80ee81630a
title: ​​Create Document Types for the Manage Credit Limit Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_create_document_types_for_the_manage_credit_limit_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_create_document_types_for_the_manage_credit_limit_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73ef96ea20504cb9a6cac56fa7fa06d1ad7d49822919dbfe843a4c16545051f7
description: Set up document types that let your users select a supporting documentation type that confirms the client’s details, requesting a limit adjustment.
products:
  - Financial Services
release: "264"
---
# ​​Create Document Types for the Manage Credit Limit Service Process

Set up document types that let your users select a supporting documentation type that confirms the client’s details, requesting a limit adjustment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39419e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39419e57 ">To create document types for the Manage Credit Limit service process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39419e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. Turn on Document Checklist.
    1. In Setup, in the Quick Find box, enter Document Checklist, then click **Document Checklist Settings**.
    2. Turn on **Checklist Items with Attachments**.
2. Create document types.
    1. In Setup, enter Document Type in the Quick Find box, then click **Document Type**.
    2. Click **New Document Type**.
    3. Create document types with these labels and names.
        
         
        | Label | Name |
        | --- | --- |
        | Last 3 Months Pay Slips | Last\_3\_Months\_Pay\_Slips |
        | Last 3 Months Bank Statements | Last\_3\_Months\_Bank\_Statements |
        | Latest Tax Document | Latest\_Tax\_Document |
3. Save your changes.