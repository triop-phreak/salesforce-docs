---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9fdacbfaec03aadfd1e7fa7c7342c01dfd875209d705e18a7edc0be74f93452
title: Configure Application Submission and Management Options for Applicants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_edit_view_confirm_submit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_edit_view_confirm_submit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 908c7df31907a5d41d01061f8723daac169b4254bee525f1e45b8884a110e9c0
description: Build additional checkpoints and flexibility into the dynamic admissions application process. Give applicants the options to edit, view, confirm, sign, submit, and cancel their applications. Choose which application details and progress indicators appear on the Application Details and Application List components. Provide applicants the option to withdraw an application after submission.
products:
  - Education
release: "264"
---
# Configure Application Submission and Management Options for Applicants

Build additional checkpoints and flexibility into the dynamic admissions application process. Give applicants the options to edit, view, confirm, sign, submit, and cancel their applications. Choose which application details and progress indicators appear on the Application Details and Application List components. Provide applicants the option to withdraw an application after submission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136293e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136293e74 ">To update the Experience Cloud site and edit objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136293e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

## Configure the Application Details Component

Configure the Application Details component to control what applicants can do with an application and which details appear in the application header.

1. In Experience Builder, go to the Pages menu, and under Preliminary Application Reference, select the **Application Detail** page.
2. To open the design attributes panel, click the **Application Details** component.
3. To set what applicants can do with their application, configure the design attributes.
    
      
    | Design Attribute | Description | Default |
    | --- | --- | --- |
    | **Let users view and edit tasks** | Applicants can edit the data within each application task until they’re ready to submit the full application. After submission, an applicant can view the details of each of their application tasks, but they can’t edit them. | Deselected |
    | **Allow application submission** | Gives applicants the option to submit after they complete all required application tasks. The status of the application updates automatically after submission. | Deselected |
    | **Require applicant signature for submission** | Requires applicants to provide a digital signature for each application. | Deselected |
    | **Allow applicants to cancel applications before submission** | Gives applicants the option to cancel unsubmitted applications. | Deselected |
    | **Allow applicants to withdraw application** | Gives applicants the option to withdraw a submitted application. | Deselected |
4. To require applicants to confirm that their provided information is accurate and complete before submission, enter up to five confirmation statements.
    
    Applicants must check all confirmation statements before they can submit. You must enter at least one statement to show the confirmation checkboxes to the applicant. Each confirmation statement supports a maximum of 2000 characters.
5. If necessary, enter a post-submission page URL.
    
    This URL specifies a redirect page after the applicant submits their application, instead of the default post-submission window.
6. To choose which application details appear in the application header, configure the design attributes.
    
      
    | Design Attribute | Description | Default |
    | --- | --- | --- |
    | **Show Application Type** | Show or hide the application type. | Selected |
    | **Application Type Label** | Enter text to override the default Application Type field label. | Application Type |
    | **Show Campus** | Show or hide the campus. | Deselected |
    | **Campus Label** | Enter text to override the default Campus field label. | Campus |
    | **Show Academic Term** | Show or hide the academic term. | Selected |
    | **Academic Term Label** | Enter text to override the default Academic Term field label. | Academic Term |
    | **Show Application Status** | Show or hide the application status. | Selected |
    | **Application Status Label** | Enter text to override the default Application Status field label. | Application Status |
    | **Show Application Deadline** | Show or hide the application deadline. When the Application Close Date Time field has a value on the application timeline record, the deadline includes the date, time, and the applicant’s local time zone. When only the Application Close Date field has a value, only the date appears. | Selected |
    | **Application Deadline Label** | Enter text to override the default Close Date field label. | Close Date |
    | **Show application progress bar** | Show or hide the progress bar that indicates how far the applicant is in completing their application. | Selected |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The Application Details Lightning web component supports Edit and View in stages that use Omnistudio components. These stages support Edit and View: Profile, Test Results, Secondary or High School Education, College or University Education, and Files. Use these Omnistudio components as templates to create any additional Omnistudio components that are required for your application.

## Configure the Application List Component

Configure the Application List component to control which applications and details applicants see, and how they act on each application.

1. In Experience Builder, go to the Pages menu, and under Preliminary Application Reference, select the **Application List** page.
2. To open the design attributes panel, click the **Application List** component.
3. Configure the design attributes to set which applications and details applicants see.
    
      
    | Design Attribute | Description | Default |
    | --- | --- | --- |
    | **Show Withdrawn and Canceled Checkbox Filter** | Shows or hides withdrawn and canceled applications on the application list. Use this option if you give applicants the option to withdraw or cancel applications. | Deselected |
    | **Show View Decision Button** | Switches the call to action to View Decision for applications that have a shared admission decision. When this option is deselected, applicants see Manage Application. | Deselected |
    | **Show Application Type** | Show or hide the application type. | Selected |
    | **Application Type Label** | Enter text to override the default Application Type field label. | Application Type |
    | **Show Campus** | Show or hide the campus. | Deselected |
    | **Campus Label** | Enter text to override the default Campus field label. | Campus |
    | **Show Academic Term** | Show or hide the academic term. | Selected |
    | **Academic Term Label** | Enter text to override the default Academic Term field label. | Academic Term |
    | **Show Application Status** | Show or hide the application status. | Selected |
    | **Application Status Label** | Enter text to override the default Application Status field label. | Application Status |
    | **Show Application Deadline** | Show or hide the application deadline. When the Application Close Date Time field has a value on the application timeline record, the deadline includes the date, time, and the applicant’s local time zone. When only the Application Close Date field has a value, only the date appears. | Selected |
    | **Application Deadline Label** | Enter text to override the default Close Date field label. | Close Date |
    | **Show application progress bar** | Show or hide the progress bar that indicates how far the applicant is in completing their application. | Selected |
4. Publish the site.

## Add the Withdrawn Application Status

If you give applicants the option to withdraw applications, add the Withdrawn status to the Application Status picklist on the Individual Application object.

1. From Setup, click **Object Manager**, and then select **Individual Application**.
2. Click **Fields & Relationships**, and then click **Application Status**.
3. In Application Status Picklist Values, click **New**.
4. In Add Picklist Values, enter Withdrawn.
5. For Record Type Name, select the name that you use for applications.
6. Save your changes.

SEE ALSO:

- [Create Permission Sets for Internal Users](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_permission_sets_for_internal_users.htm&release=264.0.0&type=5 "Create and assign permission sets for processors and internal reviewers.")
- [Create Permission Sets for Applicants and External Reviewers](https://help.salesforce.com/s/articleView?id=sfdo.ec_assign_permission_sets_to_applicants_and_reviewers.htm&release=264.0.0&type=5 "Create and assign permission sets for applicants and external reviewers.")