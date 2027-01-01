---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8769f9d60473795ec8a4f647b444bfe3f9ab6ea5aa47740c233f047f3dd654c3
title: Intelligent Document Automation for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_fsc_document_automation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_fsc_document_automation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e75579dfeeb84eb50df876cec58e60b2167137926f0fe36d44e9dbadd56e99fa
description: Simplify the document management process, reduce manual data entry, and get customer-submitted information such as W2 forms, tax returns, or other financial documents faster using the Intelligent Form Reader.
products:
  - Financial Services
release: "264"
---
# Intelligent Document Automation for Financial Services Cloud

Simplify the document management process, reduce manual data entry, and get customer-submitted information such as W2 forms, tax returns, or other financial documents faster using the Intelligent Form Reader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d299270e72">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d299270e72 ">To use mortgage:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d299270e72 ">Platform and Permset licenses</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d299270e72 ">To work with documents:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d299270e72 ">Document Checklist</td>

        </tr>
      </tbody>
    </table>

When a user uploads a document, Financial Services Cloud creates a record for that document. And then it allows the user to extract data from the document using an optical character recognition (OCR) process that runs in the background. You can use action plan templates to automatically attach the scanned document to a document checklist item or trigger a flow.

To make Intelligent Document Automation available to your users, identify the kinds of documents they’re working with and decide how to handle the data from those documents.

## How Document Management Works and Considerations

- The document management process begins when a user uploads a PDF, JPG or PNG file to Financial Services Cloud.

## How Intelligent Form Reader Works and Considerations

- You can map form fields to a target object’s record type fields from October 19, 2022. However, for Financial Services Cloud, we support only the "Default" record types to store the information extracted from each form.
- Any old mappings created before October 19, 2022 are automatically set to "Default Record type".
- Map Form fields to only one target object.
- The extracted data is mapped to Salesforce objects as defined by the admin.
- The OCR Document Scan Result object contains financial information, such as account details or employment history, extracted from documents used in the loan application. The `ExtractedValues` field in this object can be encrypted.
- In PDF files, optical character recognition doesn’t extract data from Acrobat fillable fields. To extract this data, convert the PDF to a static or flat document by printing it as a new PDF.
- Resend the document if the OCR extraction fails.

To learn how intelligent documentation works, setup, document upload process, and how to use data from the uploaded document, see [Intelligent Document Automation](https://help.salesforce.com/s/articleView?id=ind.document_automation.htm&type=5&language=en_US).