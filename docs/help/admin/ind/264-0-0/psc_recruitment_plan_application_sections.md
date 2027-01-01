---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6774b34236de1597268c699e528e47bf9c6391f5c96ab6139072df522ea9e41a
title: Plan and Design Application Sections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_plan_application_sections.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_plan_application_sections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0b4dc2704652a07f4d87e9e219a3d768fe91c9560119542769e42da7f34003d
description: Ask recruiters and hiring managers for the questions to include in application sections. Create Omniscripts for applicants to complete the sections and Omnistudio Flexcards for users to review the information the applicants provide.
products:
  - Public Sector
release: "264"
---
# Plan and Design Application Sections

Ask recruiters and hiring managers for the questions to include in application sections. Create Omniscripts for applicants to complete the sections and Omnistudio Flexcards for users to review the information the applicants provide.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Learn about the sections to include in the job application for a position. Work with the recruiter and the hiring manager to learn about the questions to ask applicants in each section and the type of responses expected.

Create an Omniscript for each section to collect information from applicants. Capture information through text fields, radio buttons, picklists, or file uploads. Mark required questions, and show or hide questions based on previous responses. Check responses and alert applicants to missing or invalid entries. Also, create Omnistudio components such as Integration Procedures and Omnistudio Data Mappers to save information to and prefill information from Talent Recruitment Management objects.

Use these Job Application Guided Flow components as a reference and create the Omniscripts and other components for your application sections.

- Recruitment/ApplicantPersonalDetails - Applicant Personal Details
- Recruitment/ApplicantEducationDetails - Applicant Education Details
- Recruitment/ApplicantExperienceDetails - Applicant Experience Details
- Recruitment/ApplicantCommPrefsAndDataConsent - Applicant Communication Preferences and Consent
- Recruitment/ApplicantResume - Applicant Resume

Create an Omnistudio Flexcard for each section to show the applicant’s information to reviewers. Use Integration Procedures and Data Mappers to load information from Talent Recruitment Management objects.

Use these Application Review components as a reference and create the Flexcards and other components for your application sections.

- RecruitmentShowApplicantPersonalDetails
- RecruitmentShowApplicantEducation
- RecruitmentShowApplicantWorkExperience
- RecruitmentApplicantCommPrefConsent

Decide how applicants submit their job applications. For example, create an Omniscript and related Omnistudio components for an Acknowledgment section. In the section, applicants can confirm that they've provided accurate information and documents, and then submit the application. If applicants haven't completed the required sections, prompt them to do so. Otherwise, mark any pending optional sections as submitted to prevent further editing. Then, set the submission date and stage for the application form to send the application to the next step in the process.

Design your Omniscript, Flexcards, and other Omnistudio components to run in the context of an intake form section record.

#### See Also

- [Job Application Guided Flow Components](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_job_application_flow_components.htm&release=264.0.0&type=5 "Public Sector includes these Omnistudio components for the job application guided flow. You can create and use custom Omnistudio components to gather additional information from candidates, such as references and work samples.")