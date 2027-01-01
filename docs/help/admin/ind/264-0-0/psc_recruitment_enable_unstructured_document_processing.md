---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dbc654facbd941af2c12c5711ee36f24e9cd72627d0f4c1bdd8920275d7616d
title: Set Up Unstructured Document Processing for Resumes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_enable_unstructured_document_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_enable_unstructured_document_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 717615f5e370ab7dae5e35b306655b639583c3c99d4cb629b113f8afd5e8776a
description: Before applicants can upload resumes, enable Unstructured Document Processing and assign the permissions needed to upload documents and extract data.
products:
  - Public Sector
release: "264"
---
# Set Up Unstructured Document Processing for Resumes

Before applicants can upload resumes, enable Unstructured Document Processing and assign the permissions needed to upload documents and extract data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48657e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48657e60 ">To set up Unstructured Document Processing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48657e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Confirm that Agentforce is enabled in your org. See [Enable Agentforce](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_setup_enable.htm).
- [Ensure that Data 360 is enabled in your org](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_setup_provision.htm).

Complete these steps to set up Unstructured Document Processing for resumes.

1. **[Configure a Document Schema for Resumes](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_document_schema_for_resume.htm&release=264.0.0&type=5)**  
    Create a document schema configuration that defines the fields and tables Unstructured Document Processing extracts from applicant resumes.
2. **[Review the Resume Upload Component](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_resume_upload_component.htm&release=264.0.0&type=5)**  
    The RecruitmentResumeUploadContainer FlexCard is preconfigured with the required attributes already set. Review the attributes, and clone the FlexCard only if you want to use a different document schema or document type.
3. **[Configure a Document Type for Application Documents](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_document_type.htm&release=264.0.0&type=5)**  
    Create a Document Type that classifies files uploaded to a Document Checklist Item record. Match the API name in the resume upload component.
4. **[Configure the Extracted Data Field](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_add_extracted_data_field_to_dci.htm&release=264.0.0&type=5)**  
    Set field-level security and add the Extracted Data field to the Document Checklist Item page layout so that users can view data that Unstructured Document Processing extracts from documents.
5. **[Verify the Document Status Custom Metadata Type](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_dci_status_metadata.htm&release=264.0.0&type=5)**  
    Confirm that the Document Checklist Item (DCI) Status custom metadata type deployed when you enabled the Document AI for Public Sector org setting. If the metadata type is missing, create it manually.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)

## Enable Document AI for Public Sector

1. From Setup, in the Quick Find box, enter Document AI Settings.
2. Turn on **Document AI for Public Sector**.

## Assign Permissions

Assign the permission set that matches each user type. Assigning the permission set also assigns the associated permission set license and grants the access each user needs.

Unstructured Document Processing requires an add-on license. To see the licenses in your org, from Setup, in the Quick Find box, search for and then select **Company Information**. Look at the User Licenses and Permission Set Licenses related lists. To add licenses, contact your Salesforce account executive.

1. Assign the permission set for Unstructured Document Processing that matches each user type.
    
    Assigning the permission set automatically assigns the associated permission set license.
    
    - For internal staff, assign the Unstructured Document Processing permission set.
    - For external constituents, assign the Process Unstructured Documents for Customer Community permission set.
    - For internal employee portal users, assign the Access Document AI for Company Community permission set.
2. For external constituents, also assign these permission sets:
    - Data Cloud User
    - Form Framework for Experience Cloud