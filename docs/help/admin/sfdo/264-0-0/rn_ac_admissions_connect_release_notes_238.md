---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74f2c7405719299b78b27a228ec6ddc791fb4f73737be7e28cacbb7587db20fb
title: Admissions Connect Summer '22 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_ac_admissions_connect_release_notes_238.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c395adf48742b7850e7a43dd5c1fd85d59531a0067502758104b34dcfb3253be
description: Learn what's in in Admissions Connect (version 1.17) in Summer '22.
products:
  - Education
release: "264"
---
# Admissions Connect Summer '22 Release Notes

Learn what's in in Admissions Connect (version 1.17) in Summer '22.

- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Learn about the enhancements in Admissions Connect (version 1.17) in Summer '22.
- **[Issues Closed](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the issues that we fixed in Admissions Connect (version 1.17) in Summer '22.
- **[New Metadata](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata in Admissions Connect (version 1.17) in Summer '22.

## Changes

Learn about the enhancements in Learn about the enhancements in Admissions Connect (version 1.17) in Summer '22.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-sfdo_release_notes_238_246-264-0-0-production-enus/091a5a7b-c926-4b19-9c99-9d95a1df8562/images/icon_note.png)

Note Before installing Admissions Connect, check the [Get Ready to Install Admissions Connect](https://help.salesforce.com/s/articleview?id=sfdo.ac_prereq.htm).

- **[Build Application Forms with OmniStudio](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Admissions Connect customers now have access to OmniStudio, which helps to create and customize application forms for your academic programs and terms. After you install OmniStudio and assign the OmniStudio permission sets, users can get started building an application in OmniStudio.
- **[Applicant Portal Template](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Admissions Connect now includes the Applicant Portal Template, which is a pre-built portal that you can use as a sample when building your own applicant experience
- **[New Education History Component](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Navigating through Education History is easier than ever. A new Education History component within the Application Checklist lets you create and edit Education History records from the Application.
- **[Admit Applicants Automatically with a New Flow](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    We provide a sample flow that automatically admits applicants when their application meets specific criteria.
- **[GPA Converter](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    To help application processors enter and convert GPA data, we added the ability to convert applicants' reported GPA to a standard GPA scale of your institution’s choice.
- **[Improvements to Test Score Entry](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Admissions processors can now enter tests and test scores more efficiently. When they create a Test, they can enter the associated Test Score in the same place. Plus, they can add additional Tests and Test Scores within the same screen. After the Test and Test Score records are saved, the Checklist component is updated.
- **[Data Mover](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Data Mover is available with Admissions Connect to help you organize prospect data in Salesforce. Data Mover lets you map and move data from a staging record in Salesforce into various, and optionally related, Salesforce records.
- **[Improvements for Application Reviewers](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the improvements for managing application reviewers in Admissions Connect (version 1.17) in Summer '22.
- **[Improvement for Applicants](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the improvements for applicants management in Admissions Connect (version 1.17) in Summer '22.
- **[Guidance Center](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    If you are a new Salesforce customer, look for Guidance Center to help you to understand how to get started with setting up your org, and to be sure that you have a successful Salesforce implementation. Guidance Center is an in-app hub for admins to access resources for common tasks. We have built new Admissions Connect specific guidance so that admins can get information on preparation, implementation best practices, and customization options.
- **[Localization Improvements](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the localization improvements in Admissions Connect (version 1.17) in Summer '22.

### Build Application Forms with OmniStudio

Admissions Connect customers now have access to OmniStudio, which helps to create and customize application forms for your academic programs and terms. After you install OmniStudio and assign the OmniStudio permission sets, users can get started building an application in OmniStudio.

- We provide a sample application form template through a static resource. From Setup, go to Static Resources. Existing customers can get the static resource by creating a new sandbox and [installing Admissions Connect with Applicant Portal](https://install.salesforce.org/products/admissions-connect/1.17) and then use a [change set](https://help.salesforce.com/s/articleview?id=platform.changesets.htm&type=5) to move the following into production (or into another sandbox).
    - AdmissionsConnectApplicationForm.json
    - AdmissionsConnectApplicationImage.png
- We also include a new sample flow that assigns Action Plans to applications based on data entered into the OmniStudio application. The new flow, which is called Sample: Action Plan Assignments, can be modified to meet your needs. Existing customers can get the new flow from the [Admissions Connect Flow installer](https://install.salesforce.org/products/admissions-connect/1.17/sample-flows).
- **NOTE**: To test OmniStudio in an existing sandbox, either refresh the sandbox to add OmniStudio licenses to the sandbox, or [match production and sandbox licenses without a sandbox refresh](https://help.salesforce.com/s/articleview?id=000335272&type=1). Licenses for OmniStudio will only be available in your production org after the production release.

Learn more at [Build Application Forms with OmniStudio](https://help.salesforce.com/s/articleview?id=sfdo.ac_build_application_forms_with_omnistudio.htm).

### Applicant Portal Template

Admissions Connect now includes the Applicant Portal Template, which is a pre-built portal that you can use as a sample when building your own applicant experience

- The template includes the Start Application button. When clicked, users begin a new application from the Application page. Before applicants can create and submit applications from the portal, you must set up a few things with OmniStudio. For more information, see [Build Application Forms with OmniStudio](https://help.salesforce.com/s/articleview?id=sfdo.ac_build_application_forms_with_omnistudio.htm).
- Give applicants access to the ApplicantCommunityHomePageController apex class.
- Existing customers can access the Applicant Portal Template by creating a new sandbox and [installing Admissions Connect with Applicant Portal](https://install.salesforce.org/products/admissions-connect/1.17), and then use a [change set](https://help.salesforce.com/s/articleview?id=platform.changesets.htm&type=5) to move the template into production (or into another sandbox).

### New Education History Component

Navigating through Education History is easier than ever. A new Education History component within the Application Checklist lets you create and edit Education History records from the Application.

The new component also includes the following benefits.

- The Contact ID of the applicant is pre-populated on new Education History records.
- The footer and its respective buttons change based on whether you choose to edit all or a selection of records in the list.
- The Application Checklist component refreshes after all Education History records are saved.
- When saving test scores and education history, the Test Score or Education History information remains visible.
- When you enter or edit information on the Education History or Test components, only editable fields are shown.

Existing customers need to create a new sandbox and [install Admissions Connect with Applicant Portal](https://install.salesforce.org/products/admissions-connect/1.17), and then use a [change set](https://help.salesforce.com/s/articleview?id=platform.changesets.htm&type=5) to move the Edit Education History field set to production (or into another sandbox).

### Admit Applicants Automatically with a New Flow

We provide a sample flow that automatically admits applicants when their application meets specific criteria.

For details, see [Configure Application Requirement Assignment](https://help.salesforce.com/s/articleview?id=sfdo.ac_requirements_assign.htm) .

- In Setup, go to Flows and look for Sample: Application Auto Admit. If you don’t see the sample flow, get it from the [Admissions Connect Flow installer](https://install.salesforce.org/products/admissions-connect/1.17/sample-flows).
- Use the sample flow as a basis for creating a flow with your own application criteria.

### GPA Converter

To help application processors enter and convert GPA data, we added the ability to convert applicants' reported GPA to a standard GPA scale of your institution’s choice.

- The GPA Converter custom metadata type is included in the Admissions Connect managed package and includes the following.
    - The Converted GPA field
    - The GPA Scale field
    - The Education History Layout - Admissions Staff page layout (The layout includes the Converted GPA field, but you can add the field to an existing Education History page layout.)
- The default GPA scale is 4.0, but you can change the scale. From Setup, go to Custom Metadata Types. Click Manage Records next to GPA Converter, and then edit the default GPA Converter. Update the GPA scale. For details, see [Customize the Application Review Experience](https://help.salesforce.com/s/articleview?id=sfdo.ac_reviews_config.htm) .

### Improvements to Test Score Entry

Admissions processors can now enter tests and test scores more efficiently. When they create a Test, they can enter the associated Test Score in the same place. Plus, they can add additional Tests and Test Scores within the same screen. After the Test and Test Score records are saved, the Checklist component is updated.

Record Types let you create relationships between test types and the related subject area, making it easier to enter test information. For example, when admission processors select a specific Test Type, they see only the relevant values in the Subject Area field.

- We provide new metadata with sample Test Score record types for ACT, AP, IB, and SATs. Each has a predefined Subject Area picklist values, but you can configure which values to include. The sample Test Score record types are available from [the Admissions Connect Installer](https://install.salesforce.org/products/admissions-connect/1.17).
- You can also create your own Test Score record types and select which Subject Area values are available.
- For details, see [Customize Test Score Record Types](https://help.salesforce.com/s/articleview?id=sfdo.ac_config_page.htm).

### Data Mover

Data Mover is available with Admissions Connect to help you organize prospect data in Salesforce. Data Mover lets you map and move data from a staging record in Salesforce into various, and optionally related, Salesforce records.

Data Mover is available from the [Admissions Connect Installer](https://install.salesforce.org/products/admissions-connect/1.17).

### Improvements for Application Reviewers

Learn about the improvements for managing application reviewers in Admissions Connect (version 1.17) in Summer '22.

- We added the ability for admissions reviewers to see the status of tasks in the Application Checklist and mark them as complete. The user must have the correct permissions to edit the task to mark it as complete. If the task is already complete, the View Record button is available to navigate the user to the task. This functionality was also added to the task headers in the Application Reader.
- We added the ability for admission reviewers to see the status of tasks in the Applicant Reader. Record access and field-level security are respected, so the status is only shown if the applicant is assigned the task.
- When a single application is assigned to a reviewer from an Applications list view, a notification lets the reviewer know that a single application was assigned. Previously, the notification incorrectly stated that multiple applications were assigned.
- When application reviewers submit their recommendation, they now see a confirmation message reminding them that they can’t change their recommendation or update their comments.

### Improvement for Applicants

Learn about the improvements for applicants management in Admissions Connect (version 1.17) in Summer '22.

- For Tasks that include instructions, the instructions now appear whenever the task is visible to the applicant. Previously, the task instructions didn't always appear. How you add instructions to a Task hasn't changed. Use the Applicant Instruction Message field on the Application Material Mapping record.
- To prevent users in the applicant community from navigating to invalid pages, lookup fields in the Application Details can't be clicked anymore.

### Guidance Center

If you are a new Salesforce customer, look for Guidance Center to help you to understand how to get started with setting up your org, and to be sure that you have a successful Salesforce implementation. Guidance Center is an in-app hub for admins to access resources for common tasks. We have built new Admissions Connect specific guidance so that admins can get information on preparation, implementation best practices, and customization options.

Learn more about [Guidance Center](https://trailhead.salesforce.com/en/content/learn/modules/guidance-center-quick-look).

### Localization Improvements

Learn about the localization improvements in Admissions Connect (version 1.17) in Summer '22.

- We updated bulk manage reviewers to display duplicate User and Queue warnings correctly in a translated org.
- We updated the rejection and verification logic to ensure all Document Checklist Item verification functionality works in a translated org.

## Issues Closed

Learn about the issues that we fixed in Admissions Connect (version 1.17) in Summer '22.

- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000012czdqau&title=sfdo-admissionsconnect-unable-to-associate-notes-or-files-to-an-application-once-a-corresponding-dci-has-been-deleted): Customers couldn't associate Notes or Files to an Application if the corresponding Document Checklist Item was deleted.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v000000xjqgqai&title=sfdo-admissionsconnect-installation-of-admissions-connect-fails-in-orgs-with-shield-platform-encryption-enabled-on-contact): Customers couldn't install Admissions Connect when Shield Platform Encryption was enabled on Contact.
- [Known Issue](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000012xtjqau&title=sfdo-studentsuccesshub-mobile-tablet-display-not-displaying-correctly-when-footer-is-added-to-community): The footer was improperly displayed when viewing an applicant portal on a mobile device or tablet.
- Fixed bug where data wasn't always up to date when users navigate between action plan items in the mobile applicant community.
- Fixed a bug where clicking an Action Plan item with a lookup field didn't bring the user to the correct page unless they first viewed an invalid page.
- Fixed a bug where applicants weren't shown the Rejection Comment if the Rejection Reason field wasn't populated.
- We fixed an issue where applicant portal users weren't shown a message telling them that applications with past due dates couldn't be updated.

## New Metadata

Learn about the new metadata in Admissions Connect (version 1.17) in Summer '22.

- **[Static Resources](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata for static resources in Admissions Connect (version 1.17) in Summer '22.
- **[Flows](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new flows in Admissions Connect (version 1.17) in Summer '22.
- **[Picklist Values](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata for picklist values in Admissions Connect (version 1.17) in Summer '22.
- **[Record Types](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata for record types in Admissions Connect (version 1.17) in Summer '22.
- **[Experience Audience and Page Variations](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata for audiences and page variations in Admissions Connect (version 1.17) in Summer '22.
- **[Lightning Web Components](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Lightning web components in Admissions Connect (version 1.17) in Summer '22.
- **[Custom Metadata Type](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new custom metadata types in Admissions Connect (version 1.17) in Summer '22.
- **[Fields](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new fields in Admissions Connect (version 1.17) in Summer '22.
- **[Page Layouts](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata for page layouts in Admissions Connect (version 1.17) in Summer '22.
- **[Classes](https://help.salesforce.com/s/articleView?id=sfdo.rn_ac_admissions_connect_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Apex classes in Admissions Connect (version 1.17) in Summer '22.

### Static Resources

Learn about the new metadata for static resources in Admissions Connect (version 1.17) in Summer '22.

- AdmissionsConnectApplicationImage.png
- AdmissionsConnectApplicationForm.json
- DesertImage.png

### Flows

Learn about the new flows in Admissions Connect (version 1.17) in Summer '22.

- Sample\_Application\_Auto\_Admit
- Sample\_Action\_Plan\_Assignments

### Picklist Values

Learn about the new metadata for picklist values in Admissions Connect (version 1.17) in Summer '22.

- hed\_\_Test\_\_c.hed\_\_Test\_Type\_\_c
- hed\_\_Test\_Score\_\_c.hed\_\_Subject\_Area\_\_c

### Record Types

Learn about the new metadata for record types in Admissions Connect (version 1.17) in Summer '22.

- hed\_\_Test\_Score\_\_c.ACT
- hed\_\_Test\_Score\_\_c.AP
- hed\_\_Test\_Score\_\_c.IB
- hed\_\_Test\_Score\_\_c.SAT

### Experience Audience and Page Variations

Learn about the new metadata for audiences and page variations in Admissions Connect (version 1.17) in Summer '22.

- Audience
    - Application\_New
    - Default\_ApplicationCommunityAudience
- Page Variation
    - ApplicationDetailNew
- Application Page
    - Application Detail

### Lightning Web Components

Learn about the new Lightning web components in Admissions Connect (version 1.17) in Summer '22.

- applicantApplicationList
- applicantNewApplicationButton

### Custom Metadata Type

Learn about the new custom metadata types in Admissions Connect (version 1.17) in Summer '22.

- GPA Converter

### Fields

Learn about the new fields in Admissions Connect (version 1.17) in Summer '22.

- Converted GPA

### Page Layouts

Learn about the new metadata for page layouts in Admissions Connect (version 1.17) in Summer '22.

- Education History Layout - Admissions Staff
- GPA Converter Layout

### Classes

Learn about the new Apex classes in Admissions Connect (version 1.17) in Summer '22.

- ApplicantCommunityHomePageController