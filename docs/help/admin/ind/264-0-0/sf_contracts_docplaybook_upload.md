---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3b77fd882da2166ace071e935631c95e618f37e015a36f3fde9b0d9f9bee34b
title: Create a Document Playbook by Uploading a File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9aa5791ea43b251f07cf253b0dd485744a49df4304483c764467c34c924b80d6
description: Create a playbook, activate its first version, and assign the playbook to a Contract record type in a single action. Use this task when your playbook document is final and you don't need to iterate on drafts before making the playbook active.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Document Playbook by Uploading a File

Create a playbook, activate its first version, and assign the playbook to a Contract record type in a single action. Use this task when your playbook document is final and you don't need to iterate on drafts before making the playbook active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39120e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39120e69 ">To create and activate document playbooks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39120e69 ">Document Playbook Designer</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Make sure your Salesforce admin has completed document playbook setup and sharing. See [Set Up Document Playbook](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_setup.htm&release=264.0.0&type=5 "Document Playbook gives your legal and contract teams a single reusable source of negotiation guidelines that Salesforce Contracts uses during risk analysis. When a contract author runs risk analysis, Salesforce matches each modified clause against the active playbook version and flags deviations, nonstandard language, fallback positions, and escalation paths so that reviews align with company policy. Set up licenses, Data 360 indexing, and sharing so that designers can create document playbooks and contract authors can use playbook guidance during risk analysis.").
- Make sure you have a PDF, DOCX, or XLSX guidelines file no larger than 100 MB.
- Make sure your guidelines are organized into clear sections for rules, preferred positions, fallback clauses, and approval guidance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To create the playbook shell first and iterate on the version before activation, see [Create a Document Playbook and Activate a Version](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_create_activate.htm&release=264.0.0&type=5 "To iterate on a playbook document before making it live, create the playbook shell first, then add and activate a version, and assign the playbook to a Contract record type. Each action is a separate step, so you can pause between them to review or update the document.").

1. From the App Launcher, find and select **Document Playbooks**.
2. Click **Upload Playbook**.
3. Attach a PDF, DOCX, or XLSX file up to 100 MB.
4. Enter the playbook details.
5. Save your changes.
    
    Salesforce creates the playbook in Draft, creates a version linked to the uploaded document, activates the version and parent playbook, and creates an assignment for the target object and record type.