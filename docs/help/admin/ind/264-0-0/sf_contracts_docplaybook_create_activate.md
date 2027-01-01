---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8e9207829d79e15921ffee33e1f82e2c880c72ea77bd3183b60387c67f86a69
title: Create a Document Playbook and Activate a Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_docplaybook_create_activate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_create_activate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 988b68a68406c524f931aa822b5da2475fe80b7034714cb34c862cef6d6f2606
description: To iterate on a playbook document before making it live, create the playbook shell first, then add and activate a version, and assign the playbook to a Contract record type. Each action is a separate step, so you can pause between them to review or update the document.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Document Playbook and Activate a Version

To iterate on a playbook document before making it live, create the playbook shell first, then add and activate a version, and assign the playbook to a Contract record type. Each action is a separate step, so you can pause between them to review or update the document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8108e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8108e69 ">To create and activate document playbooks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8108e69 ">Document Playbook Designer</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Make sure your Salesforce admin has completed document playbook setup and sharing. See [Set Up Document Playbook](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_setup.htm&release=264.0.0&type=5 "Document Playbook gives your legal and contract teams a single reusable source of negotiation guidelines that Salesforce Contracts uses during risk analysis. When a contract author runs risk analysis, Salesforce matches each modified clause against the active playbook version and flags deviations, nonstandard language, fallback positions, and escalation paths so that reviews align with company policy. Set up licenses, Data 360 indexing, and sharing so that designers can create document playbooks and contract authors can use playbook guidance during risk analysis.").
- Make sure you have a PDF, DOCX, or XLSX guidelines file no larger than 100 MB.
- Make sure your guidelines are organized into clear sections for rules, preferred positions, fallback clauses, and approval guidance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To create the playbook, version, and assignment in a single action, see [Create a Document Playbook by Uploading a File](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_upload.htm&release=264.0.0&type=5 "Create a playbook, activate its first version, and assign the playbook to a Contract record type in a single action. Use this task when your playbook document is final and you don't need to iterate on drafts before making the playbook active.").

1. From the App Launcher, find and select **Document Playbooks**.
    
    The Document Playbooks home page lists every playbook that you have access to.
2. Click **New Playbook**.
3. Enter a name and description.
4. Save your changes.
    
    The playbook is created in Draft status. Target Object and Record Type show as Unassigned.
5. Return to the Document Playbooks list view, and click **New Version** next to the playbook you created.
6. Enter the version details.
    1. Enter a description.
    2. In Playbook Document, attach a PDF, DOCX, or XLSX file up to 100 MB.
    3. Click **Done**.
    4. Save your changes.
7. From the version's Actions menu, click **Activate**.
    
    The version status changes to Active, and Salesforce sets the parent playbook to Active.
8. From the playbook's Actions menu, click **Assignment**, and select the target object and target record type.
    
    Risk analysis uses the assignment to identify the playbook for a contract's object and record type.
9. Save your changes.
    
    The record page for the new assignment opens.

To retire a playbook, archive it. Archiving the playbook archives all of its active and archived versions. Draft versions remain in draft.