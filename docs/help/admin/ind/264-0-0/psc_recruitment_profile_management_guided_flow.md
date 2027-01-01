---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d9ef3138d5c30fe1e4eafe65acea214c6aa832278f62017826cfd63ab96c1ae
title: Overview of Applicant Profile Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_profile_management_guided_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_profile_management_guided_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c07aff76d4a6cd66b7231eab5a55fcf2c3717ddda21cc6b23e53edec7331c6f3
description: On your career site, give job seekers a guided flow to create and maintain their applicant profile. Use the profiles to personalize job recommendations, build your talent pool, and identify potential candidates for job openings. When job seekers apply for a job, prefill the applications with information from their profile to eliminate repeated data entry and ensure a smooth and easy application process.
products:
  - Public Sector
release: "264"
---
# Overview of Applicant Profile Guided Flow

On your career site, give job seekers a guided flow to create and maintain their applicant profile. Use the profiles to personalize job recommendations, build your talent pool, and identify potential candidates for job openings. When job seekers apply for a job, prefill the applications with information from their profile to eliminate repeated data entry and ensure a smooth and easy application process.

On the Profile tab of your career site, job seekers can create a profile or update information that they previously provided through a guided flow. They can use the guided flow to:

1. Enter personal details, contact information, and correspondence addresses. The guided flow stores the job seeker’s name, phone number, email address, and identity data in a party profile record related to their person account. It stores their current and permanent addresses in party profile address records related to the party profile.
2. Provide details of their educational qualifications. The guided flow stores the job seeker’s education details in person education records related to their person account.
3. Upload certificates for the educational qualifications. The guided flow creates document checklist items for the uploaded certificates, and relates the document checklist items to the person education records.
4. Summarize their work experience. The guided flow stores the job seeker’s past employment details in person employment records related to their person account.
5. Specify their competencies along with their level of proficiency. The guided flow stores the job seeker's competency and proficiency details in person competency records related to their person account. Note: Make sure that you define competencies for job seekers to search for and select in the guided flow. You can define and import competencies into Public Sector by using Data Loader. See [Classify Occupations and Positions](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_classify_occupations_positions.htm&language=en_US).
6. Collect communication preferences and consent to indicate whether they want to receive recruitment-related communications.

- **[Application Profile Guided Flow Components](https://help.salesforce.com/s/articleView?id=ind.psc_application_profile_guided_flow_components.htm&release=264.0.0&type=5)**  
    Public Sector includes these Omnistudio components for the application profile guided flow. You can create and use custom Omnistudio components to gather additional information from candidates, such as references and work samples.