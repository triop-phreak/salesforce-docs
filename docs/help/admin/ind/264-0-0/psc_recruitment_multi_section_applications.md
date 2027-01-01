---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b2ba9d6f18105c8b776d090163723a51606525bfad3ee4dada021af50444f5c
title: Multi-Section Job Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_multi_section_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_multi_section_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 445b9e3ad109a2332cae36c336ac55183af4acd0a6919efbb2c94e2241984921
description: Make your application process more flexible, organized, and user-friendly by adding sections to your job applications. Build your job applications with Talent Recruitment Management and Form Framework.
products:
  - Public Sector
release: "264"
---
# Multi-Section Job Applications

Make your application process more flexible, organized, and user-friendly by adding sections to your job applications. Build your job applications with Talent Recruitment Management and Form Framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Group your application questions into well-defined sections such as personal details, educational background, work experience, and communication preferences and consent. Indicate the required and optional sections. Give applicants the option to complete the sections in the sequence they prefer.

Reuse a section, such as personal details, in job applications for multiple positions. Add or change questions in the section and automatically update all the applications that include the section.

In an application process that has several stages, collect only the information necessary for a particular stage from applicants. Add sections to the job application when the applicant enters the next stage in the process.

Use these Form Framework objects to create your application sections.

- Application Stage Definition: Define a section in your job application.
- Application Render Method: Specify the Omniscript, Flow, or Flexcard that applicants and reviewers use to interact with a section.

Use these Talent Recruitment Management objects to create your job application.

- Application Form: Capture information about a job application.
- Intake Form Section: Add a section to an application form and specify whether it’s required.

To define and manage applications for the various job positions in your organization, use action plan templates. For each application, create an action plan template and add the relevant intake form sections.

When someone applies for a job position on your career site, run an Omniscript to:

- Create an application form.
- Create an action plan from the action plan template relevant to the job position, and use the application form as the target record for the action plan.

Intake form sections that you define in the template are created with the action plan. Applicants and reviewers can interact with the sections through these Form Framework components on the Lightning Experience record pages or on Experience Cloud site pages.

- Form Overview: The component organizes the form sections into a set of tasks to give the applicant a snapshot of the application and the sections that require attention. When the applicant clicks Edit or View in a form section, they see the Form Section component on the record page of the corresponding intake form section.
- Form Review: The component makes it easy to review the sections completed by the applicant and shows the information provided on one page.
- Form Section: The component shows a single section of the form. Applicants can edit a section that isn’t submitted, or view the information that they provided in a submitted section.

- **[Configure Prerequisites for Multi-Section Job Applications](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_multi_section_prerequisites.htm&release=264.0.0&type=5)**  
    Before you set up job applications with sections, complete these prerequisites.
- **[Plan and Design Application Sections](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_plan_application_sections.htm&release=264.0.0&type=5)**  
    Ask recruiters and hiring managers for the questions to include in application sections. Create Omniscripts for applicants to complete the sections and Omnistudio Flexcards for users to review the information the applicants provide.
- **[Create an Application Stage Definition and Application Render Methods](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_application_stage_definition.htm&release=264.0.0&type=5)**  
    Define a form section by creating an application stage definition. Create the application render methods for the editable and read-only views of the section.
- **[Create an Action Plan Template for a Job Application](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_application_action_plan_template.htm&release=264.0.0&type=5)**  
    Create an action plan template and add intake form sections for each section to include in a job application. Link each intake form section to a relevant application stage definition.
- **[Link an Action Plan Template to a Recruitment Requisition](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_action_plan_template_to_requisition.htm&release=264.0.0&type=5)**  
    Relate the action plan template for a job application to the recruitment requisition for the job position.
- **[Create Job Application Records by Using an Omniscript](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_create_application_omniscript.htm&release=264.0.0&type=5)**  
    Design an Omniscript that creates an application form and an action plan that adds intake form sections to the application form.
- **[Run the Omniscript to Create Application Records](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_run_create_application_omniscript.htm&release=264.0.0&type=5)**  
    When someone applies to a job from a posting, run the Omniscript that creates an application form and related records.