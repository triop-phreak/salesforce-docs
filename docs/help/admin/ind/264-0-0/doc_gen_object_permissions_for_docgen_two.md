---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d052a716716640024b6053bb7a53cda2d5d5a5a91ad54b6c33bb791ec7807a14
title: Configure Omnistudio Document Generation Process Object Permissions Industries Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_object_permissions_for_docgen_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_object_permissions_for_docgen_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 351fdd1fd0bf3b9273f20185ea1df4e239405ee57f2579d36d4ab97ea6f27f90
description: In the Industries Communications, Media, Energy & Utilities (CME), Insurance (INS), Vlocity Government (PS), and Omnistudio for Managed Packages, not all document generation objects are accessible by default through the DocGen permission sets. Assign additional permissions for these objects to ensure successful document generation.
products:
  - Omnistudio Document Generation
release: "264"
---
# Configure Omnistudio Document Generation Process Object Permissions Industries Managed Packages

In the Industries Communications, Media, Energy & Utilities (CME), Insurance (INS), Vlocity Government (PS), and Omnistudio for Managed Packages, not all document generation objects are accessible by default through the DocGen permission sets. Assign additional permissions for these objects to ensure successful document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7114e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7114e75 ">To provide access to Document Generation Processes and Document Generation Process
              Status Changed Events</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7114e75 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_important.png)

Important These instructions only apply if you're using the Industries Communications, Media, Energy & Utilities (CME), Insurance (INS), Vlocity Government (PS), or Omnistudio for Managed Packages. You can skip these instructions if you are not using an Industries managed package.

1. From Setup, in the Quick Find box, enter Permission Sets, select it.
2. Create a custom permission set or click on your existing DocGen permission set (used for document generation), and then click **Object Settings**.
    
    For example, DocGenInd\_Design\_All.
3. Provide access for Document Generation Processes object.
    1. Click **Document Generation Processes**, and then click **Edit**.
    2. In Object Permissions, select **Read** and **Create** permissions.
    3. In Field Permissions, select **Read Access** and **Edit Access** for fields: PDFDocIdentifiersList, Reference Object, Request Text, Token Data, and Token data Content Document Id.
    4. In Field Permissions, select **Read Access** for ResponseText field.
    5. Save your changes.
4. Provide access to the Document Generation Process Status Changed Events object.
    1. Click **Document Generation Process Status Changed Events**, and then click **Edit**.
    2. In Object Permissions, select **Read** permissions.
    3. Save your changes.
5. Provide field-level security for all users for PDF Document Identifiers List.
    1. From Setup, go to Object Manager.
    2. In the Quick Find box, enter Document Generation Process, and then select **Document Generation Process**.
    3. Click **Fields & Relationships**, and then click **PDF Document Identifiers List**.
    4. Click **Set Field-Level Security**.
    5. In the Field-Level Security for Profile, select **Visible** for all the profiles.
    6. Save your changes.