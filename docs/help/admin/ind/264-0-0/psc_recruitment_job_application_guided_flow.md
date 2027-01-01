---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b49dce1dabe4ff2c54e39504fad416b95d25e0958732f784d3a1887427f9dd8
title: Overview of Job Application Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_job_application_guided_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_job_application_guided_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dff0139e661d65e42e70e17d17a4c499a5def152307828b94e5d801d5ba914bf
description: Give job seekers a guided flow to provide their personal, educational, and work experience details, upload supporting documents, and submit their job application. If someone previously applied with your organization or created a profile, prefill their information so that they can quickly review and update details, and complete their job application.
products:
  - Public Sector
release: "264"
---
# Overview of Job Application Guided Flow

Give job seekers a guided flow to provide their personal, educational, and work experience details, upload supporting documents, and submit their job application. If someone previously applied with your organization or created a profile, prefill their information so that they can quickly review and update details, and complete their job application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

When job seekers find a job posting that interests them, they can click **Apply** to start the job application guided flow. With the guided flow, they can complete their job application in these steps.

1. Enter personal details, contact information, and correspondence addresses.
    
    The guided flow stores the job seeker’s name, phone number, email address, and identity data in a party profile record and relates the record to their person account. It stores their current and permanent addresses in party profile address records related to the party profile.
2. Provide details of their educational qualifications.
    
    The guided flow stores the job seeker’s education details in person education records and relates the records to their person account.
3. Upload certificates for the educational qualifications.
    
    The guided flow creates document checklist items for the uploaded certificates, and relates the document checklist items to the person education records.
4. Summarize their work experience.
    
    The guided flow stores the job seeker’s past employment details in person employment records and relates the records to their person account.
5. Specify their competencies along with their level of proficiency.
    
    The guided flow stores the job seeker's competency and proficiency details in person competency records and relates the records to their person account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note Make sure that you define competencies for job seekers to search for and select in the guided flow. You can define and import competencies into Public Sector by using Data Loader. See [Classify Occupations and Positions](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_classify_occupations_positions.htm&release=264.0.0&type=5 "Use the Talent Recruitment Management data model to streamline how you classify occupations and positions in your organization. For a position, specify the competency and qualification requirements to efficiently identify the qualified candidates and ensure compliance.").
6. Upload their resume.
    
    The guided flow creates a document checklist item for the resume and relates the document checklist item to their person account.
7. Submit a job application after reviewing the provided information.
    
    The guided flow creates an application form record and relates it to the recruitment requisition for the job opening. It shows them the application form ID for them to track the application status.

If a job seeker had applied for a job in your organization before or created a profile on your career site, the guided flow prefills their personal, educational, work experience, and competency information from Talent Recruitment Management objects, and shows them the related documents. They can review and update the information, upload additional documents, and submit their job application.

Public Sector includes the Omnistudio components for the job application guided flow. Discuss the guided flow with your recruitment team and customize the components to get the information that you need from the applicant.

To give applicants a more flexible experience, you can create job applications with well-defined sections. See [Multi-Section Job Applications](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_multi_section_applications.htm&release=264.0.0&type=5 "Make your application process more flexible, organized, and user-friendly by adding sections to your job applications. Build your job applications with Talent Recruitment Management and Form Framework.").

- **[Job Application Guided Flow Components](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_job_application_flow_components.htm&release=264.0.0&type=5)**  
    Public Sector includes these Omnistudio components for the job application guided flow. You can create and use custom Omnistudio components to gather additional information from candidates, such as references and work samples.