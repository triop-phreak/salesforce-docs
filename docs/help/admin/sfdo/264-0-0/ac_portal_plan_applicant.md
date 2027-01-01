---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 064f4b19726cfa41874500fe21aadf74017d7196a2e3a3b68008e284f509a19d
title: Plan Your Applicant Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_portal_plan_applicant.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_plan_applicant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eda90173e23635c55d63eb9aeed75012d37f4acf893a62514d686537007a8c3
description: Learn how to set up an applicant portal for Admissions Connect.
products:
  - Education
release: "264"
---
# Plan Your Applicant Experience

Learn how to set up an applicant portal for Admissions Connect.

- **[Use the Applicant Portal Template](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_plan_applicant.htm&release=264.0.0&type=5)**  
    To help you build your applicant experience, Admissions Connect provides a pre-built portal that you can use as a template.
- **[Define the Basics of Your Applicant Portal](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_plan_applicant.htm&release=264.0.0&type=5)**  
    When it comes to planning your portal, first answer these basic questions.
- **[Control What Applicants See in the Portal](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_plan_applicant.htm&release=264.0.0&type=5)**  
    When creating your Application Material Mapping records, use fields to control what applicants see in the portal.
- **[Allow Applicants to Edit Fields](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_plan_applicant.htm&release=264.0.0&type=5)**  
    There is no field on the Application Material Mapping record to control whether an applicant can edit a specific item. Instead, applicants must be the owner of the Task and have the appropriate field access.
- **[Review Portal Considerations for Ad Hoc Items](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_plan_applicant.htm&release=264.0.0&type=5)**  
    Ad hoc items don't have mapping records, so you can't control applicant settings such as custom messaging or file upload.
- **[Define an Application Submission Window](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_plan_applicant.htm&release=264.0.0&type=5)**  
    Use the Open Date and Due Date fields on the Application object to define an application submission window. The Open Date is the first date that applicants can submit their Applications, and the Due Date is the last date that they can submit.
- **[Create a Portal Planning Spreadsheet](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_plan_applicant.htm&release=264.0.0&type=5)**  
    Plan your applicant portal settings far in advance of launch. If you're creating a planning spreadsheet for your mapping records, make sure to include the applicant portal setting fields.

## Use the Applicant Portal Template

To help you build your applicant experience, Admissions Connect provides a pre-built portal that you can use as a template.

![The Home page of the Applicant Portal Template shows submitted applications.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/ac_applicant_portal_template.png)

The template provides these key components.

- A Home page where applicants see submitted applications and their status.
- A Start Application button that allows applicants to begin a new application.

The steps for creating an applicant portal with the Applicant Portal Template are similar to creating any portal. However, there are a few things to keep in mind.

- The Applicant Portal Template is included when you [Install the Admissions Connect Package](https://help.salesforce.com/s/articleView?id=sfdo.ac_install_package.htm&release=264.0.0&type=5 "Install Admissions Connect for your institution."). However, if you installed Admissions Connect version 1.16 or earlier, access the Applicant Portal Template by installing Admissions Connect in a sandbox, and then use a [change set](https://help.salesforce.com/s/articleview?id=platform.changesets.htm&type=5) to move the template into production.
- Use [OmniStudio to create application forms](https://help.salesforce.com/s/articleView?id=sfdo.ac_build_application_forms_with_omnistudio.htm&release=264.0.0&type=5 "Use OmniStudio with Admissions Connect to create application forms for your applicant portal. Plus, use flows to assign Action Plan Templates to applications.") to add to the portal.
- Be sure to grant applicants access to the ApplicantCommunityHomePageController apex class.

## Define the Basics of Your Applicant Portal

When it comes to planning your portal, first answer these basic questions.

- How will applicants enter and access the portal?
- How will Application and other related records, such as Account, Contact, Education History, and so on, get created? And who will own these records?

Admissions Connect doesn’t provide any components or functionality that allows applicants to create records. The Admissions Connect components work with existing Application records. 

Typically, most institutions import applicant data and documents using a third-party tool, which means the Application record and all the applicant’s records are created during the import process. If you want applicants to create Application-related records, your institution can build a custom component, set up automation, or implement other functionality that allows applicants to create those records. If you choose this route, consider automating the sharing of applicant-created records with your admissions staff and external reviewers. Review [Import Your Data into Admissions Connect](https://help.salesforce.com/s/articleView?id=sfdo.ac_data_import.htm&release=264.0.0&type=5 "Admissions Connect gives you a complete view into your institution’s recruiting and admissions experience—from information about prospects and applicants, like their education history, to information about your institution, like degree programs and terms.") for more information about creating records.

To support on-the-go applicants, the Admissions Connect components that you use in an applicant portal support mobile devices—and without any additional setup tasks. The components simply work as-is, with slight display differences. For more information, see [Admissions Connect Components](https://help.salesforce.com/s/articleView?id=sfdo.ac_components.htm&release=264.0.0&type=5 "Admissions Connect comes with custom components that are used in the Lightning record pages provided with Admissions Connect. Some components are available in Lightning App Builder as well as Experience Builder. Use this article as reference when creating new pages or if you want to know more about the components."). 

## Control What Applicants See in the Portal

When creating your Application Material Mapping records, use fields to control what applicants see in the portal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)

Note For Action Plan Items to show in the portal, you must add correlating Application Material Mapping records, except for ad hoc items. For details, see [Set Up Application Requirements and Action Plans](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_setup.htm&release=264.0.0&type=5 "Define the document types that applicants can upload, the fields and information that are visible to applicants, and the application requirements. Then, configure how to implement these elements together in the Admissions Connect components.")

Show Navigation to Applicants

Determines whether an item is visible.

Show Content to Applicants

Determines whether an item’s content is visible. For example, whether an applicant can see teacher evaluations.

Applicant Hidden Content Message

Provides custom messaging if you decide not to show the contents for an item. For example, if applicants can’t see teacher evaluations, you can provide a custom message telling them why they can’t see these evaluations.

Applicant Instruction Message

Provides custom messaging about how applicants can submit documents or complete specific tasks.

Let Applicants Upload Files

Determines whether applicants can upload files.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_tip.png)

Tip You can optionally restrict which file types they can upload. For more information, see [Limit Files in Your Experience Cloud Site](https://help.salesforce.com/articleview?id=experience.networks_enable_file_limits.htm&type=5) in Salesforce Help.

For full details about the applicant portal settings, including the prerequisites for these settings to work, see [Set Up Application Requirements and Action Plans](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_setup.htm&release=264.0.0&type=5 "Define the document types that applicants can upload, the fields and information that are visible to applicants, and the application requirements. Then, configure how to implement these elements together in the Admissions Connect components.") and [Verify Your Applicant Portal Setup](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_applicant_verify.htm&release=264.0.0&type=5 "Review the tasks to help ensure that applicants are successful in the portal.").

## Allow Applicants to Edit Fields

There is no field on the Application Material Mapping record to control whether an applicant can edit a specific item. Instead, applicants must be the owner of the Task and have the appropriate field access.

The Assigned To field on a Task determines ownership, so make sure you specify the applicant in this field. Then ensure the applicant has Read and Edit access to fields shown in the applicant portal. We also recommend marking the fields that you want applicants to fill out as Required in the Task's coordinating field set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)

Note Applicants can't edit fields that show in a related list, which means the item's corresponding Application Material Type record specifies a Child Object. We don't recommend using these types of Tasks in an applicant portal, unless you plan to make the Task optional and use automation to populate the fields.

When planning out the fields to include in the applicant portal, consider how EDA's triggers and other automation can impact the applicant's experience. For example, if your org has turned on EDA's CON\_PreferredPhone\_TDTM trigger handler and you use the Contact object's Preferred Phone field in the portal, applicants can't update this field if data is already populated in it because the trigger overwrites their edits upon save.

For more information about setting up Tasks in a portal, see [Set Up Application Requirements and Action Plans](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_setup.htm&release=264.0.0&type=5 "Define the document types that applicants can upload, the fields and information that are visible to applicants, and the application requirements. Then, configure how to implement these elements together in the Admissions Connect components.") and [Set Up Security for an Admissions Connect Portal](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_security.htm&release=264.0.0&type=5 "Define the data that your portal users can access.").

## Review Portal Considerations for Ad Hoc Items

Ad hoc items don't have mapping records, so you can't control applicant settings such as custom messaging or file upload.

Ad hoc Tasks show in the applicant portal if the applicant has access to the Task's associated Application record and the Task is assigned to the applicant or marked as Public (isVisibleInSelfService). However, applicants can't edit Ad hoc Tasks in the portal, even with the appropriate field-level Edit access. Required ad hoc Tasks that show in the portal are included in the percent complete total that applicants see in the Checklist Progress, which means the Tasks are required for submission. Because of these considerations, we recommend not using ad hoc Tasks in the applicant portal. You can still use ad hoc Tasks in the Admissions Connect app, just make sure to assign these Tasks to admissions staff members and don't mark them as Public.

Ad hoc Document Checklist Items don't show in the applicant portal, which means Required ad hoc documents aren't actually required for application submission and they aren't included in the percent complete total reported in the Checklist Progress.

## Define an Application Submission Window

Use the Open Date and Due Date fields on the Application object to define an application submission window. The Open Date is the first date that applicants can submit their Applications, and the Due Date is the last date that they can submit.

The submission window is just one of the factors that determines what applicants can see and do from the portal. For example, the Application is editable and the Submit Application button shows only when the submission window is open. If an applicant hasn’t finished their Application and the submission window closes, their Application becomes read-only and they can no longer submit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)

Note Defining a submission window is optional. Alternatively, you can specify an Open Date or a Due Date, but not both. How you set up your submission window is up to you. If you specify both fields, EDA's Application\_TDTM trigger handler ensures that the submission window is valid.

We recommend that you set up automation to set the Open Date and Due Date fields on Application records. For example, create a flow that sets these fields based on the Term the applicant is applying to. 

When creating portal Users for your applicants, make sure to set the correct time zone for each applicant based on their location. An applicant’s local time zone determines whether the submission window is open for them. For example, if you set your Due Date to February 1, 2022, and your institution is based in New York, an applicant from California can still submit their Application right up until January 31 at 11:59 PM and 58 seconds, Pacific Standard Time. 

To learn more about the other factors that affect Application submission, see [Verify Your Applicant Portal Setup](https://help.salesforce.com/s/articleView?id=sfdo.ac_portal_applicant_verify.htm&release=264.0.0&type=5 "Review the tasks to help ensure that applicants are successful in the portal."). 

## Create a Portal Planning Spreadsheet

Plan your applicant portal settings far in advance of launch. If you're creating a planning spreadsheet for your mapping records, make sure to include the applicant portal setting fields.

See [Plan Your Application Requirements](https://help.salesforce.com/s/articleView?id=sfdo.ac_requirements_plan.htm&release=264.0.0&type=5 "Your Application Material Mappings are the overall plan for how your Application requirements appear. Think of the mapping records as a table of contents for an Application. We recommend that you plan all of your application requirements before creating any Action Plan Template or Application Material Mapping records. A good plan will make your implementation go smoother and faster. A spreadsheet can be a great planning tool.").

We also recommend creating a separate spreadsheet or matrix for thinking through how applicants see Document Checklist Items and Tasks as they move through different Statuses during the admissions cycle. For example, if you configure an Application Material Mapping record for a Document Checklist Item with Show Navigation to Applicants and Show Content to Applicants both selected, as well as a custom instruction message, that message shows only when the document Status is New. After an applicant submits the document, the Status updates to Pending and the instruction message goes away. Thinking through all the statuses helps ensure applicants are successful.

See Also:

- [Apex Class Descriptions for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm)