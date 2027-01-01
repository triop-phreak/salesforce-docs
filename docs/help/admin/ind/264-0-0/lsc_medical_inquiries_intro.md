---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11d449fb9a34c9fbc794120250757b71f1685b7746d485b47b9764a210d02dd0
title: Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 068b2411987e70cef2accb1f8ebf227a52e2b257eb94f78e6fafaafdfcca09c0
description: Capture, manage, and respond to critical questions from healthcare professionals (HCPs). Help your sales representatives and medical science liaisons streamline the inquiry creation process, provide accurate and timely responses, and handle a variety of inquiry types, including general medical inquiries, adverse events, and product quality complaints. Leverage configurable workflows and robust compliance capabilities to ensure that all medical inquiries are handled quickly and in accordance with medical, legal, and regulatory standards.
products:
  - Life Sciences
release: "264"
---
# Medical Inquiries

Capture, manage, and respond to critical questions from healthcare professionals (HCPs). Help your sales representatives and medical science liaisons streamline the inquiry creation process, provide accurate and timely responses, and handle a variety of inquiry types, including general medical inquiries, adverse events, and product quality complaints. Leverage configurable workflows and robust compliance capabilities to ensure that all medical inquiries are handled quickly and in accordance with medical, legal, and regulatory standards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Without a unified flow, inquiry capture and routing remain fragmented, replies are ad hoc, and audit trails are thin. Medical Inquiries provides a single workflow that records the verbatim question, routes it to the correct medical owner, delivers an approved response with source traceability, and tracks service and compliance end-to-end.

Here's a summary of the key capabilities of Medical Inquiries.

- Improves response times and HCP satisfaction through an efficient inquiry process.
- Offers intuitive web and mobile interfaces for easy submission, documentation attachment, and status tracking.
- Features robust workflows and queues for prompt inquiry assignment.
- Enhances security and data integrity with a dedicated data model and role-based access permissions.
- Reduces noncompliance risks with an effective approval process for non-standard responses.
- Enforces organizational policies, such as mandatory signatures, with custom validation rules.
- Manages different statuses, actions, and records for each stage and role.

- **[Medical Inquiry Process Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_process_flow.htm&release=264.0.0&type=5)**  
    Medical inquiries transition through five distinct stages. Specific user roles for user personas such as Sales Representative and Medical Science Liaison help govern all system access and actions.
- **[Get Your Org Ready for Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_org.htm&release=264.0.0&type=5)**  
    ​​Before you set up Medical Inquiry in Life Sciences Cloud, make sure that you have the required user profiles, licenses, and permission sets.
- **[Define Statuses for Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_define_case_status.htm&release=264.0.0&type=5)**  
    ​​Medical inquiries move through a series of steps from creation to closure. To get a clear understanding of the progress and assignment of requests, it’s critical to track the real-time status of inquiries. Configure the Case object with appropriate status values to ensure the workflow path, path conditions, and trigger handlers function correctly and your sales representatives and medical science liaisons use the workflow efficiently.
- **[Configure Support Process and Record Types for the Medical Inquiry Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_record_types.htm&release=264.0.0&type=5)**  
    Create support process and record types for the objects used in the medical inquiry workflow. Assign profiles and page layouts to the record types to determine which one apply when users create, edit, or view records.
- **[Set Up the Inquiry Record Page for Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_inquiry_page.htm&release=264.0.0&type=5)**  
    Add tabs and Lightning components to the Inquiry record page so that your sales representatives can easily create and submit medical inquiry requests, and medical science liaisons can submit their response to the inquiry questions.
- **[Configure Action Buttons on the Inquiry Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_configure_action_buttons_inquiry_page.htm&release=264.0.0&type=5)**  
    Streamline medical inquiry management by customizing the standard New and Edit buttons on the Inquiry record page. Override the actions with a multi-object Lightning component so your users can manage fields from both the parent Case and child Inquiry records within a single, unified flow.
- **[Set Up the Account Record Page for Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_account_page.htm&release=264.0.0&type=5)**  
    Add tabs and Lightning components to the Account record page so that your sales representatives and medical science liaisons can easily manage and track all inquiries related to the healthcare professional in one place.
- **[Configure Action Buttons on the Account Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_configure_action_buttons_account_page.htm&release=264.0.0&type=5)**  
    Let users create medical inquiries directly from the Account record page rather than navigating to the Inquiry page or tab. Add a button on the Account record page and make it easier for the sales representatives to get a better context of the healthcare professional while creating the inquiry. This configuration allows a one-click creation of both the parent Case and the child Inquiry.
- **[Define Sharing Settings for Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_define_sharing_settings.htm&release=264.0.0&type=5)**  
    Promote effective management of medical inquiries by configuring sharing settings for the Inquiry Question object. This configuration makes sure that the inquiry question and its associated parent case have the same sharing settings.
- **[Create a Custom Field for Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_custom_field.htm&release=264.0.0&type=5)**  
    Set up a formula-derived custom field on the Inquiry object to capture your unique business data for medical inquiries. The field helps to achieve conditional display of action buttons based on the user profile or persona. This configuration promotes a seamless workflow by ensuring that sales representatives can only draft, sign, and submit medical inquiries whereas medical science liaisons can only assign and respond to the inquiries.
- **[Set Up Workflow Actions for Medical Inquiry Management](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_workflow_actions.htm&release=264.0.0&type=5)**  
    Define relevant workflow actions for tasks that users must perform in the medical inquiry process, such as inquiry submission, assignment, and more. With the help of workflow actions, you can show contextual action buttons on the Inquiry record detail page depending on the current stage of the inquiry workflow. For example, the Submit button appears when the inquiry is ready to be submitted by the sales representative.
- **[Set Up the Workflow Stages to Manage Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_set_workflow_path.htm&release=264.0.0&type=5)**  
    Enhance efficiency, maintain compliance, and promote data integrity with configurable workflow paths. The workflow outlines the journey of an object through various stages and helps you manage the different statuses, actions, and record permissions. For the medical inquiry process, set up a workflow path based on the Inquiry object and its different stages.
- **[Batch Jobs for Medical Inquiries](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_batch_jobs.htm&release=264.0.0&type=5)**  
    Batch jobs are automated processes designed to share and manage multiple medical inquiry records consistently and efficiently. Save time, reduce the risk of manual errors, and maintain the integrity and reliability of inquiry data by using the MIRF Share Management job.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)