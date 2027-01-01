---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 349205f7949f440bc26565f2dc3ca16efc2237f7ddd793c32a5fb3669ef4ec81
title: Create Document Types for the Set Up Required Minimum Distribution Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_create_document_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_create_document_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bae9f45a8b08d04c0ebf8dd9433f664f96e014e869d5144f7c728228e3bb55b4
description: Set up document types so that your users can select a supporting documentation type that confirms the client’s profile details.
products:
  - Financial Services
release: "264"
---
# Create Document Types for the Set Up Required Minimum Distribution Service Process

Set up document types so that your users can select a supporting documentation type that confirms the client’s profile details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d369784e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d369784e57 ">To create document types for the Set Up Required Minimum Distribution service
              process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d369784e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. Turn on Document Checklist.
    1. From Setup, in the Quick Find box, enter Document Checklist, and then select **Document Checklist Settings**.
    2. Turn on Checklist Items with Attachments.
2. Create document types.
    
    1. In Setup, find and select **Document Type**.
    2. Click **New Document Type**.
    3. Create document types with these labels and names.
    
    | Label | Name |
    | --- | --- |
    | Void Check | Void\_Check |
    | Deposit Slip | Deposit\_Slip |
    | Bank Statement | Bank\_Statement |
3. Save your changes.