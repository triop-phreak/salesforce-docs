---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 498aa1ef771a48e45aef2b9df28efc10f18f95c4fa4a2da4a6c6cdd04ded45a5
title: Add Data for Participant Recruitment and Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_data_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_data_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b3e24eeed0da5ffa4b4402e10815a2f12ebcb8594e10d91b2f683eb5eec1127
description: Quickly create a record from an object’s home page. Clinical trial managers can create records that are necessary to use the features within Participant Management. Clinical trials are represented using care programs and research studies.
products:
  - Life Sciences
release: "264"
---
# Add Data for Participant Recruitment and Enrollment

Quickly create a record from an object’s home page. Clinical trial managers can create records that are necessary to use the features within Participant Management. Clinical trials are represented using care programs and research studies.

1. **[Create a Care Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_care_program.htm&release=264.0.0&type=5)**  
    You can define a care program and associate it with the research study. To create a care program, define the program and the relationships and activities within it.
2. **[Create a Care Program Detail](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_care_program_detail.htm&release=264.0.0&type=5)**  
    Stores the keywords, focus, and condition, including other details of the care program of the study. You can use these details to manage and track specific details of the care programs within clinical trials.
3. **[Create Care Program Sites](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_care_program_sites.htm&release=264.0.0&type=5)**  
    Stores the name, related care program, and healthcare facility of the care program site. Use this information to manage and track specific details of the care program site within clinical trials.
4. **[Create a Research Study](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_research_study.htm&release=264.0.0&type=5)**  
    Stores the name, title, and all the necessary essential details of the research study. You can use these details to manage and track specific details of the research studies within clinical trials.
5. **[Create a Research Study Candidate](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_research_study_candidate.htm&release=264.0.0&type=5)**  
    Capture and organize essential details about the participants enrolled for the research study. This record is created automatically as part of the registration flow. However, trial managers or coordinators can also manually create these records as necessary.
6. **[Create a Research Study Comparison Group](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_research_comparison_group.htm&release=264.0.0&type=5)**  
    Capture and organize essential details about the participants allocated to the comparison groups by creating a research study comparison group record.
7. **[Create Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_assessment_questions.htm&release=264.0.0&type=5)**  
    Capture and organize essential details about the assessment questions in your prescreening eligibility checklist.
8. **[Add Consent Documents for Clinical Trials](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_consent_forms.htm&release=264.0.0&type=5)**  
    You can add consent documents to clinical trials by associating those documents with the related care program and defining their data use purpose.
9. **[Add Clinical Data to View Patient Details](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_medical_data.htm&release=264.0.0&type=5)**  
    Use the object’s homepage to create records for adding clinical data. This data helps site coordinators track a candidate’s medical information at a glance in the research study candidate’s lightening page. You can also use these objects in the Candidate Matching context definition to retrieve candidate’s health data for the Research Study Candidate Evaluation prompt template.