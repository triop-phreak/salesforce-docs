---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c82fba24bf1575f3442323efa57a4c00fe56effb324b7a13bc55151a6c1924d
title: Set Up Digital Experience Users for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_setup_digital_experience_users_docgen_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_setup_digital_experience_users_docgen_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bf0db32be325d69b8e00d9ed406032157debc8a4168807ec7269a57b007231
description: Give Customer Community (CC), Customer Community Plus (CCplus), and Partner Community users permissions for the Document Generation Processes object. Additionally, grant read and edit access for specific fields for a successful document generation from the digital experience sites.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Set Up Digital Experience Users for Document Generation

Give Customer Community (CC), Customer Community Plus (CCplus), and Partner Community users permissions for the Document Generation Processes object. Additionally, grant read and edit access for specific fields for a successful document generation from the digital experience sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22714e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22714e74 ">To provide access to Document Generation Processes for digital experience
              users</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22714e74 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note Digital Experience users are external users, such as a customer or partner, who access a branded digital portal, website, or app built on Experience Cloud. You can skip these instructions if you're not using Experience Cloud.

If you are using Experience Cloud, we recommend that you create a custom permission set for your Digital Experience users.

1. Create a custom permission set for Digital Experience users:
    
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select it.
    2. Click **New**.
    3. Define required fields, such as label, api name.
    4. Select the appropriate license:
    
    - Customer Community
    
    - Customer Community Plus
    
    - Partner Community
2. Provide access for Document Generation Processes object.
    1. From Setup, in the Quick Find box, enter Permission Sets, select it.
    2. Click your custom permission set you created, and then click **Object Settings**.
    3. Click **Document Generation Processes**, and then click **Edit**.
    4. In Object Permissions, select **Read** and **Create** permissions.
    5. In Field Permissions, select **Read Access** and **Edit Access** for fields: PDFDocIdentifiersList, Reference Object, Request Text, Token Data, and Token data Content Document Id.
    6. In Field Permissions, select **Read Access** for ResponseText field.
    7. Save your changes.
3. Provide access for Document Generation Process Status Changed Events object.
    1. Click **Document Generation Process Status Changed Events**, and then click **Edit**.
    2. In Object Permissions, select **Read** permission.
    3. Save your changes.
4. Assign the custom permission set.
    1. From Setup, in the Quick Find box, enter Users, and then select it.
    2. Click the name of the community user.
        
        Don't click Edit.
    3. From the Permission Set Assignments section, click **Edit Assignments**.
    4. Assign the permission sets that you created in the earlier step.
    5. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note

Digital Experience users may encounter the “No preview available” message when trying to preview a DOCX document generated in OmniScript.

To resolve this issue, contact Salesforce Customer Support and request to disable the these three org-level settings:

- Enable Lazy Rendition Policy for Salesforce Files inserted by API
- Enable True Lazy Rendition Policy for Salesforce Files
- Enable Lazy Rendition Policy for Salesforce Files