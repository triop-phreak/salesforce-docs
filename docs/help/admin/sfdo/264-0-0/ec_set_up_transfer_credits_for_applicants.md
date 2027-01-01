---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f139b580786266c3193f1470c6ccbbbf7f82a383281d30cdd1d393b3fa37329
title: Set Up Transfer Credit for Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_transfer_credits_for_applicants.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_transfer_credits_for_applicants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaff0d6442c63a9b2e7992d5df64e861512ad95367be9a305cd1483213e4d75a
description: Configure the TransferCreditWrapper Omniscript, add a Transfer Credit dynamic application stage, and set up Experience Cloud access so that applicants can submit transfer credit information.
products:
  - Education
release: "264"
---
# Set Up Transfer Credit for Applicants

Configure the TransferCreditWrapper Omniscript, add a Transfer Credit dynamic application stage, and set up Experience Cloud access so that applicants can submit transfer credit information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59852e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59852e75 ">To create and activate versions of Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59852e75 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>Omnistudio
                Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User</p>
            </td>

          </tr>
        </tbody>
      </table>

## Prerequisites for the Transfer Credit Stage

1. [Set up an education portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_an_education_portal.htm&release=264.0.0&type=5 "Provide a tailored self-service site for a variety of learners with Experience Builder. Brand your portal and add ready-to-use or custom Lightning components, layouts, and themes.").
2. [Create supporting records for applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_supporting_records_for_applications.htm&release=264.0.0&type=5 "Create the required records for the application process in Education Cloud.").

## Configure the Transfer Credit Stage

1. From the App Launcher, find and select **OmniScripts**.
2. Select the Omniscript named TransferCreditWrapper, with the type EDUAdmissions.
3. Click **New Version**.
4. Click the **Transfer Credits** element.
5. Click the **transferCreditPageWrapper** element.
6. In the Custom LWC Properties panel, expand the Custom Lightning Web Component Properties section.
7. To make sure that each transfer credit type collects its corresponding document type, specify the property sources for their respective property names.
    
    The Transfer Credit Application stage includes the Education, Examination, Military, Employment, and Other types by default. To locate the record ID of a document type, from Setup, find and select **Document Type**, and click a document type. Look for its ID in the URL. For example, if the Unofficial Transcript document type URL is https://my.demo.com/lightning/setup/DocumentType/page?address=%2F0deSG000001NGxx, the record type ID is 0deSG000001NGxx.
    
    1. Enter the ID of the Unofficial Transcript record type as the property source of educationDocumentTypeId.
    2. Enter the ID of the Unofficial Score Report record type as the property source of examinationDocumentTypeId.
    3. Enter the ID of the Unofficial Military Experience Document record type as the property source of militaryDocumentTypeId.
    4. Enter the ID of the Unofficial Work Verification Letter record type as the property source of employmentDocumentTypeId.
    5. Enter the ID of the Unofficial Prior Learning Document record type as the property source of otherDocumentTypeId.
8. To remove a transfer credit type from the application, find the property name `isTypeEnabled`, and then enter false as its property source.
    
    For example, if your institution doesn't accept transfer credits from military experience, remove the Military type. Find isMilitaryEnabled, and enter false as the property source. Leave the instruction, document type record ID, and record type fields unchanged.
9. To further tailor the application experience, update these properties.
    
    - isEditMode: Controls whether the applicant can view or edit their transfer credit application. If applicants can edit application tasks, set the property source to true. If applicants can’t edit application tasks, set the property source to false. See [Configure Application Submission and Management Options for Applicants](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_portal_for_applications.htm&release=264.0.0&type=5 "Get your Education portal ready to accept and manage applications.").
    - isAllVsSomeVisible: Shows or hides options to evaluate all or specific items. To render these options, isEditMode must be true.
    - allCoursesConsidered: Determines what appears when isAllVsSomeVisible is false. Customize this property to show either a message that all courses are considered or the **Add** button and table.
    - isTranscriptRequired: Controls whether the application requires at least one document that corresponds to the transfer credit type. For example, a transcript, score report, verification letter, or similar supporting document.
10. Click **Activate**.

## Create the Transfer Credit Stage for Dynamic Applications

1. Define the Transfer Credit Application stage. See the Define Your Application Stages section in [Set Up Your Application Stages](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_application_stages.htm&release=264.0.0&type=5 "Create application stage definition records to represent the different stages of your application, and copy and use Education Cloud Omniscripts and Flexcards to collect and show applicant information.").
2. Create an application render method for Transfer Credit. See the Create Application Render Method Records section in [Build Your Application](https://help.salesforce.com/s/articleView?id=sfdo.ec_build_your_application.htm&release=264.0.0&type=5 "Create Application Render Method records and Application Render Method Assignment records to build your application. Application render method records identify the Omniscript or Flexcard used to collect or show information. Application Render Method Assignment records link Application Render Methods with Application Stage Definitions.").
    
    For Method Record, select **Omni Process**, and then find and select the copy of the Omniscript that you previously created. For Method Type, select **Omniscript**.
3. Create an application render method assignment record for Transfer Credit. See the Create Application Render Method Assignment Records section in [Build Your Application](https://help.salesforce.com/s/articleView?id=sfdo.ec_build_your_application.htm&release=264.0.0&type=5 "Create Application Render Method records and Application Render Method Assignment records to build your application. Application render method records identify the Omniscript or Flexcard used to collect or show information. Application Render Method Assignment records link Application Render Methods with Application Stage Definitions.").
    
    For Application Render Method, find and select the application render method that you created for Transfer Credit. For Application Component, select the application stage definition that you selected for Transfer Credit.
4. Create an action plan template, or select an existing one. See the Create an Action Plan Template section in [Create and Set Up an Action Plan Template for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5 "Create an action plan template to represent your application, add each application stage definition record as tasks to your action plan template, and assign the template to a Program Term Application Timeline record.").
5. Add a Transfer Credit Stage individual application task to your action plan template. See the Add Tasks to Your Action Plan Template section in [Create and Set Up an Action Plan Template for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5 "Create an action plan template to represent your application, add each application stage definition record as tasks to your action plan template, and assign the template to a Program Term Application Timeline record.").
6. Make sure that you have a program term application timeline record that’s associated with your action plan template. See the Create Program Term Application Timeline Records section in [Create Supporting Records for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_supporting_records_for_applications.htm&release=264.0.0&type=5 "Create the required records for the application process in Education Cloud.").
7. Alternatively, add the action plan template that represents your application to an existing program term application timeline record. See the Assign Your Action Plan Template to a Program Term Application Timeline section in [Create and Set Up an Action Plan Template for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5 "Create an action plan template to represent your application, add each application stage definition record as tasks to your action plan template, and assign the template to a Program Term Application Timeline record.").

## Customize Access to Transfer Credit Applications on the Experience Cloud Site

1. Assign the required permissions to the student.
    1. From Setup, in the Quick Find box, enter `Users`, and then select **Users**.
    2. Click the student’s name.
    3. Verify that the user license is **Customer Community Plus** and the profile is **Customer Community Plus User**.
    4. In the Permission Set License Assignments related list, click **Edit Assignments**.
    5. Select these permission set licenses.
        
        \- Education Cloud Advanced Academic Operations for Experience Cloud
        
        \- Education Cloud for Experience Cloud User
        
        \- Omnistudio
        
        \- Omnistudio Runtime for Communities
    6. Save your changes.
    7. In the Permission Set Assignments related list, click **Edit Assignments**.
    8. Select these permission sets.
        
        \- Education Cloud for Experience Cloud Access
        
        \- Omnistudio User
        
        \- Omnistudio Experience Cloud User
        
        \- Product Catalog Management Viewer
        
        \- Unified Catalog Community User
    9. Save your changes.
2. [Create a sharing set for external users](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&type=5&language=en_US) who request transfer credit estimates in the application portal.
3. Give users access to these objects, access lookups, and access levels.
    
    | Object | Access determined by | Access Level |
    | --- | --- | --- |
    | Account | User:Account.PersonContact = Account:PersonContact | Read/Write |
    | Course Credit Transfer Application | User:Contact = Course Credit Transfer Application:PriorLearningEvaluation.Contact | Read Only |
    | Prior Learning Evaluation | User:Contact = Prior Learning Evaluation:Contact | Read/Write |
4. Make sure that you provide access to the profiles that you assign to external users.
5. Save your changes.

SEE ALSO

- [Create Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_applications.htm&release=264.0.0&type=5 "Use Omnistudio components and Education Cloud objects to create applications for your institution.")