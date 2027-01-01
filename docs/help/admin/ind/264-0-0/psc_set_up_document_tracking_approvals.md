---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f817c7e888f2e59d706126e5f924df13eb5a4aa0f23e65e318ec34b5ee87b7e7
title: Set Up Document Checklist Items in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_document_tracking_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_document_tracking_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 000cad8b82cfd9f41586d6baa427c5b27fd75f5ea776917120815912d83c5436
description: Turn on document checklists, assign permissions, customize page layouts, and configure document types to store data extracted from documents submitted by constituents.
products:
  - Public Sector
release: "264"
---
# Set Up Document Checklist Items in Public Sector

Turn on document checklists, assign permissions, customize page layouts, and configure document types to store data extracted from documents submitted by constituents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18380e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18380e63 ">To set up Document Tracking and Approvals:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18380e63 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

Use document checklists to route documents submitted by constituents through approval workflows.

1. Turn on document checklists.
    1. From Setup, in the Quick Find box, enter Document Checklist Settings, and then select **Document Checklist Settings**.
    2. Turn on **Checklist Items with Attachments**.
2. Assign the Document Checklist permission set to users who work with checklist documents and items. For example, assign the permission set to intake officers who process business license applications. For instructions, see [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.").
    
    To allow constituents to constituents to upload document checklist items from an Experience Cloud site, grant Create access to the Document Checklist Item object on the profile you're using for site members.
3. Add Document Checklist Items to the related lists on application page layouts.
    1. From Setup, in Object Manager, select **Business License Application**.
    2. Click **Page Layouts** and then select the layout.
    3. In the palette, click **Related Lists**.
    4. Drag **Document Checklist Items** from the palette to the Related Lists section of the page.
    5. Save the layout.
    6. Repeat for the Individual Application object.
4. Create document types for checklist items and to use for reporting.
    1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
    2. Click **New Document Type**.
    3. Enter a Label, such as Business License Application, and then press Tab to automatically populate the Name field.
    4. Select **Is Active** and, optionally, enter a description.
    5. Save your work.

#### See Also

- [Document Tracking and Approvals](https://help.salesforce.com/s/articleView?id=ind.admin_doc_mgmt_overview.htm&type=5&language=en_US)