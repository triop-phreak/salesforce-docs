---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 709209854ddebe4a2ad323720560568d7cf5a1d50c8e95b29a973ade8eaa7d89
title: Set Up the Create Recruitment Posting Guided Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_job_posting_guided_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_job_posting_guided_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca7fee338d42915e123f3680aa9c32edf5399d1d233a4c2dc4a8c3390e06a050
description: Give recruiters a guided flow to quickly create recruitment postings for approved requisitions. Recruiters can specify whether the posting is for internal or external use, and the portal where they want to publish it. And create the content to be included in the posting or reuse previously created content.
products:
  - Public Sector
release: "264"
---
# Set Up the Create Recruitment Posting Guided Flow

Give recruiters a guided flow to quickly create recruitment postings for approved requisitions. Recruiters can specify whether the posting is for internal or external use, and the portal where they want to publish it. And create the content to be included in the posting or reuse previously created content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Recruiters can start the guided flow from the Recruitment Postings related list on the record page of an approved recruitment requisition. They can use the guided flow to:

- Add information about a recruitment posting: its type and status, the target portal, and the effective start and end dates.
- Create three sections of content to be included in the recruitment posting:
    - Overview: A quick introduction to the organization and the department that has the opening.
    - Summary: An outline of the role's scope, perks, and requirements.
    - Duties: A detailed description of the role and its responsibilities.
- The content can include rich text, images, and links to external content, such as videos published on your organization’s website. Recruiters can also reuse existing content sections or start with the content from an existing section and update the details.
- The guided flow also gets the external vacancy title and requisition ID from the recruitment requisition.

Recruiters can preview the posting, verify the content, styles, and other details, and save their changes.

When a recruiter saves a posting, the guided flow creates these records.

- A recruitment posting record to capture the details of the posting.
- Recruitment content section records for the sections that the recruiter created.
- Three recruitment posting content section records to relate the recruitment content sections to the recruitment posting.

Public Sector includes the Omnistudio components for:

- The Create Recruitment Posting guided flow.
- The Flexcard that previews the posting as it would appear on an Experience Cloud site that’s created from the Applicant Site for Recruitment template.
- The Flexcard that shows a published posting on an Experience Cloud site that’s created from the Applicant Site for Recruitment template.

Review the components with your recruitment team and customize them as required.

- **[Create Recruitment Posting Flow Components](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_posting_flow_components.htm&release=264.0.0&type=5)**  
    Public Sector includes these components for the Create Recruitment Posting guided flow. You can create and use custom Omniscript components to include additional requirements, such as competencies and qualifications.
- **[Map Your Omniscript to the New Posting Action](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_map_posting_flow_to_action.htm&release=264.0.0&type=5)**  
    The New Posting quick action on the Recruitment Postings related list runs the Recruitment/CreatePosting - Create Recruitment Posting Omniscript. If you created your own Omniscript, configure the New Posting action to run your Omniscript by using the Create Recruitment Posting Flow custom setting.
- **[Use Your Own Flexcard to Preview Recruitment Postings](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_use_custom_posting_preview_flexcard.htm&release=264.0.0&type=5)**  
    The Create Recruitment Posting guided flow uses the RecruitmentShowPostingPreview Flexcard to show recruiters how a recruitment posting appears on your Experience Cloud site for job seekers. To use a customized Flexcard for the preview, update the Recruitment Posting Preview custom setting.