---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: addbba5a8bb420eba4706539b924608331f31a6cae13716a52cd7a263069f69d
title: Set Up Agentic Application Intake for Licenses and Permits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_agentic_application_intake_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1e6c3523147a5238f8ed3703658b818b57b3d2a3cdbb2ce7f51096abfd42566
description: Create an agent from the Application Intake template, clone and activate the intake flow and the return-reason flow, add the Flow Agent Container to your site, and assign permission sets to applicants.
products:
  - Public Sector
release: "264"
---
# Set Up Agentic Application Intake for Licenses and Permits

Create an agent from the Application Intake template, clone and activate the intake flow and the return-reason flow, add the Flow Agent Container to your site, and assign permission sets to applicants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13073e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13073e60 ">To set up Agentic Application Intake:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13073e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Make sure that your org has Public Sector Solutions with Licensing, Permitting, and Inspections, Agentforce for Public Sector, and Data 360.
- Set up an Experience Cloud site from the **Licenses And Permits** template. See [Build a License and Permit Experience Cloud Site in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_use_pre_configured_public_sec_lightning.htm&release=264.0.0&type=5 "Create an Experience Cloud site where constituents can apply for licenses and permits, and view and manage their applications, inspections, and fees.").
- Complete [Complete the Agentic Application Intake Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_complete_the_agentic_application_intake_prerequisites.htm&release=264.0.0&type=5 "Before you set up Agentic Application Intake, turn on the features it uses.").
- Complete [Licensing and Permitting Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_license_permit_prerequisites.htm&release=264.0.0&type=5 "Before you set up licensing and permitting in Public Sector, complete the prerequisites.").
- Set up Unstructured Document Processing. See [Set Up Unstructured Document Processing for Resumes](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_enable_unstructured_document_processing.htm&release=264.0.0&type=5 "Before applicants can upload resumes, enable Unstructured Document Processing and assign the permissions needed to upload documents and extract data.").
- Create the regulatory authorization types that applicants can apply for. See [Configure Regulatory Authorizations in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_configure_license_authorization.htm&release=264.0.0&type=5 "Configure regulatory authorities and authorization types for the licenses and permits that your agencies issue to businesses and individual constituents.").
- Configure a document schema for licenses and permits. See [Configure a Document Schema for Licenses and Permits](https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake_document_schema.htm&release=264.0.0&type=5 "Define which fields Unstructured Document Processing extracts from documents that license and permit applicants upload.").
- For the approval process, see [Approval Process for Licensing and Permitting](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_configureapprovals.htm&release=264.0.0&type=5 "Configure automation features to allow intake agents, compliance officers, and other users to quickly and efficiently review and approve applications for licenses, permits, programs, and services.").

- **[Configure a Document Schema for Licenses and Permits](https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake_document_schema.htm&release=264.0.0&type=5)**  
    Define which fields Unstructured Document Processing extracts from documents that license and permit applicants upload.

## Create the Application Intake Agent

Create an agent from the Application Intake template and activate it.

1. From the App Launcher, find and select **Agentforce Studio**, and then select **Agents**.
2. Click **New Agent**.
3. Under **Or, start with a template**, on the **Application Intake** card, click **Select**. Then follow the prompts to name and save the agent.
4. In Agentforce Builder, click **Activate**.

## Clone and Activate the Intake Flow

Save a copy of the Business License Application flow and activate the copy.

1. From Setup, in the Quick Find box, enter Flows, select **Flows**, and then select **Business License Application**.
2. Click **Save As New Flow**, enter a **Flow Label** and a **Flow API Name**, and then click **Save**. Leave the flow steps unchanged.
    
    Business License Application is a template, so you can't activate it as it is. Save a copy, and then activate the copy.
3. Activate the copied flow.

## Add the Intake Component to Your Site

Add the Flow Agent Container to the page where applicants apply, and select the agent and the copied flow.

1. From Setup, in the Quick Find box, enter Document Type, select **Document Type**, and then click **New Document Type**.
2. Enter a label and a name, select **Is Active**, and save. Note the name.
3. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
4. Next to your site, click **Builder**.
5. Open the page where applicants apply, such as **Apply for a License or a Permit**, and drag **Flow Agent Container** onto the page.
6. In **Flow API Name**, enter the API name of the copied Business License Application flow.
7. From **Agent**, select the agent that you created from the Application Intake template.
8. From Setup, in the Quick Find box, enter My Domain, select **My Domain**, and copy your My Domain URL.
9. In **My Domain URL**, enter the URL you copied.
10. In **Document Schema Config API Name**, enter the API name of the document schema configuration.
11. In **Document Type API Name**, enter the name of the document type.
12. Optionally, set **Page Title**, **Show Agent Chat**, **Agent Toggle Label**, **Upload Section Label**, and **Hide Document Upload**.
13. Publish the site.

## Record Why a Reviewer Returns an Application

Save a copy of the return-reason flow, activate it, and clear the return fields when an applicant resubmits.

1. From Setup, in the Quick Find box, enter Flows, select **Flows**, and then select **Capture Application Return Reason**.
2. Click **Save As New Flow**, enter a **Flow Label** and a **Flow API Name**, and then click **Save**.
    
    Capture Application Return Reason is a template, so you can't activate it as it is. Save a copy, and then activate the copy. The copied flow runs when an application form is updated and saves the reviewer's comment as the return reason.
3. Activate the copied flow.
4. In the approval process for application forms, add an initial submission action that sets **Return Reason** to blank and clears **Returned**.

## Give Applicants Access

Assign the permission sets that portal applicants need to apply, upload documents, and use the agent.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Assign these permission sets to portal applicants.
    - Licensing, Permitting, and Inspections for Community User
    - Agentforce for Public Sector for Community
    - Process Unstructured Documents for Customer Community
    - Data 360 User

Applicants can start a license or permit application from the Applicant Portal and upload supporting documents that fill in fields. They can also pause and resume the application, and get help from an agent while they work.