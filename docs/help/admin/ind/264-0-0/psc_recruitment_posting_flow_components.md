---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79cc6704d2caa23121ea1800aaca1f01d416a3aa36089e9a5963c9a06eb41628
title: Create Recruitment Posting Flow Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_posting_flow_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_posting_flow_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db45a40cbd75619305ad3aba4ea699150d88ab5b4618c1e7f1a43b2980d1b50c
description: Public Sector includes these components for the Create Recruitment Posting guided flow. You can create and use custom Omniscript components to include additional requirements, such as competencies and qualifications.
products:
  - Public Sector
release: "264"
---
# Create Recruitment Posting Flow Components

Public Sector includes these components for the Create Recruitment Posting guided flow. You can create and use custom Omniscript components to include additional requirements, such as competencies and qualifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

   
| Component | type | Description | Child/Invoked Components |
| --- | --- | --- | --- |
| Recruitment/CreatePosting - Create Recruitment Posting | Omniscript | Helps a recruiter create a recruitment posting and the recruitment content sections in it. | Omnistudio Flexcard: RecruitmentShowPostingPreview Integration Procedures: Recruitment/CreateApplicationFormAndRelatedRecords - CreateApplicationFormAndRelatedRecords Recruitment/GetDataForPostingPreview - GetDataForPostingPreview Recruitment/CreateRecruitmentPostingRecords - CreateRecruitmentPostingandRelatedRecords Omnistudio Data Mapper: RecruitmentGetRecruimentRequisition |
| Recruitment/GetRecruitmentContentSection - GetRecruitmentContentSection | Integration Procedure | Gets the recruitment content section with a name that matches the characters entered by the user for typeahead search. After the user selects a recruitment content section, it responds with a JSON that has the fields from the record. | Omnistudio Data Mapper: RecruitmentGetRecruitmentContentSection RecruitmentGetDataForSection1 RecruitmentGetDataForSection2 RecruitmentGetDataForSection3 RecruitmentCreateContentSectionResponseJSON |
| Recruitment/GetDataForPostingPreview - GetDataForPostingPreview | Integration Procedure | Collects the recruitment requisition, recruitment posting, and recruitment content section details and adds the details to a JSON that serves as input for the RecruitmentShowPostingPreview Flexcard. | Omnistudio Data Mapper: RecruitmentTransformDataForPostingPreview |
| Recruitment/CreateRecruitmentPostingRecords - CreateRecruitmentPostingandRelatedRecords | Integration Procedure | Creates a recruitment posting record and the recruitment content section records. Then, creates recruitment posting content section records that relate recruitment content section records with the recruitment posting record. | Omnistudio Data Mapper: RecruitmentTransformContentSectionInput RecruitmentCreateRecruitmentPosting RecruitmentCreateRecruitmentContentSection RecruitmentCreateRecruitmentPostingContentSection |
| RecruitmentGetRecruimentRequisition | Omnistudio Data Mapper | Gets a recruitment requisition record with an ID that matches the record ID passed as input. | \- |
| RecruitmentGetRecruitmentContentSection | Omnistudio Data Mapper | Gets the recruitment content sections with a name that matches the characters entered by the user for typeahead search. | \- |
| RecruitmentGetDataForSection1 | Omnistudio Data Mapper | Creates a JSON that has the fields from the recruitment content section selected by the user for Section 1 of the recruitment posting. | \- |
| RecruitmentGetDataForSection2 | Omnistudio Data Mapper | Creates a JSON that has the fields from the recruitment content section selected by the user for Section 2 of the recruitment posting. | \- |
| RecruitmentGetDataForSection3 | Omnistudio Data Mapper | Creates a JSON that has the fields from the recruitment content section selected by the user for Section 3 of the recruitment posting. | \- |
| RecruitmentCreateContentSectionResponseJSON | Omnistudio Data Mapper | Creates the JSON that the GetRecruitmentContentSection Integration Procedure responds with. The JSON has data from the recruitment content section selected by the user. | \- |
| RecruitmentTransformDataForPostingPreview | Omnistudio Data Mapper | Adds the recruitment requisition, posting, and content section details to a JSON. | \- |
| RecruitmentTransformContentSectionInput | Omnistudio Data Mapper | Transforms user input into JSON to create recruitment content records. | \- |
| RecruitmentCreateRecruitmentPosting | Omnistudio Data Mapper | Creates a recruitment posting record. | \- |
| RecruitmentCreateRecruitmentContentSection | Omnistudio Data Mapper | Creates a recruitment content section record. | \- |
| RecruitmentCreateRecruitmentPostingContentSection | Omnistudio Data Mapper | Creates a recruitment posting content section record to relate a recruitment content section to a recruitment posting. | \- |
| RecruitmentShowPostingPreview | Omnistudio Flexcard | Shows how a recruitment posting appears on the Experience Cloud site. | \- |
| RecruitmentShowPosting | Omnistudio Flexcard | Shows a recruitment posting on the Experience Cloud site. | Omnistudio Flexcard: RecruitmentShowLogInAndApplyButtons |
| RecruitmentShowLogInAndApplyButtons | Omnistudio Flexcard | Shows the Apply button to a logged-in user. If the user hasn’t logged in, the Log In button is shown instead. | \- |