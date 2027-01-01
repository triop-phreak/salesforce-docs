---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cff3443868ac6257cf38ac0263903b16d4843665c6f48de1774b6561211bbb27
title: Create Document Types for Service Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_create_document_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_create_document_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94dd7b8df91e47e8161eb934590baa17fa5b5650a7e7672d96424bff3452791b
description: Make sure that your users provide the necessary files during an intake request by defining the exact document types required for each service process.
products:
  - Financial Services
release: "264"
---
# Create Document Types for Service Processes

Make sure that your users provide the necessary files during an intake request by defining the exact document types required for each service process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140074e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140074e75 ">To create document types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140074e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Intake forms often require users to upload supporting documents, such as proof of address or tax documents. For the file upload component to accept these files, define the valid document types in the Salesforce setup.

Perform this task only if you’re setting up these service processes:

- Address Update
- Manage Credit Limit
- Set Up Required Minimum Distribution
- Update Profile

1. Turn on Document Checklist.
    1. In Setup, in the Quick Find box, enter Document Checklist, then click **Document Checklist**.
    2. Turn on **Checklist Items with Attachments**.
2. Create document types.
    1. In Setup, in the Quick Find box, enter Document Type, then click **Document Type**.
    2. Click **New Document Type**.
    3. Enter the label and name for the document type. See [Service Process Document Types](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_document_types.htm&release=264.0.0&type=5 "Understand the specific document types required for enabling file uploads in service processes. Know the exact label and name values necessary to configure these document types, making sure that intake forms can correctly accept user-submitted documents.") to find the exact name and label for your specific service process.
    4. Save your changes.
    5. Repeat these steps for each document type required by your target service process.