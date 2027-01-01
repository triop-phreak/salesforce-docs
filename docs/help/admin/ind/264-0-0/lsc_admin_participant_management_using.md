---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3118d27ca0f6e8ca2fe5e1aa3150893f8f44505e1930e900cf03172ae3ed65c6
title: Clinical Excellence Console App for Participant Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a9b85455c80bad4704bee21eb94f309d86c5c0441ea3ffc13ecf4184da0e203
description: Clinical trial recruiters at investigative sites are often burdened with disparate solutions to track and monitor candidates’ recruitment and enrollment progress as well as manage daily tasks and activities. With the Clinical Excellence Console App, you can help streamline the essential jobs for a trial recruiter by organizing important metrics and tasks.
products:
  - Life Sciences
release: "264"
---
# Clinical Excellence Console App for Participant Management

Clinical trial recruiters at investigative sites are often burdened with disparate solutions to track and monitor candidates’ recruitment and enrollment progress as well as manage daily tasks and activities. With the Clinical Excellence Console App, you can help streamline the essential jobs for a trial recruiter by organizing important metrics and tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

The Clinical Excellence Console App offers:

- Home page
- Research Study Candidates
- Research Studies

## Clinical Excellence Home Page

The Clinical Excellence home page features the enrollment dashboard that offers clinical trial coordinators visibility into candidates’ clinical data and their enrollment progress through different enrollment stages. The enrollment dashboard displays key indicators, such as candidate rejection percentage, candidate conversion rate percentage, and candidate enrollment status. This dashboard enhances the efficiency of site coordinators or clinical trial recruiters by organizing metrics, tasks, and events that will enable them to operate efficiently.

![Clinical Excellence Console App for participant recruitment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_participant_management_dashboard.png)

- Research Studies: The total number of active research studies users are working on.
- Conversion Rate: The average candidate conversion rate across active research studies.
- Candidate Status: The count of candidates across different stages of research study enrollment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note You can update these status values to align with the ones defined in the user org.
- Candidate Enrollment Progress report: The bar graph displays the current enrollee count and target enrollee count across active research studies.
- Candidate Rejection Ratio: The bar graph displays the percentage of candidates rejected for each research study.

## Research Study Candidates

In the Clinical Excellence console app, you can access research study candidates. Opening a research study candidate’s record takes the user to the candidate’s lightning page. Here, your users can find the candidate’s medical information presented through a patient card that helps them track a candidate’s condition by showing data from medical record fields. This lightning page allows your users to check candidates’ medical history and add new treatments or care. In addition, this lightning page features an Evaluation Results tab, which provides detailed outcomes of how each candidate matches the criteria of a research study. With this feature, your users can make an informed decision about candidate selection.

On the Evaluation Results screen, you see different sections.

![Research study candidates flexipage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_participant_management_flexipage.png)

- Inclusion Criteria: The criteria candidates meet to be eligible for the study. This section shows the number of candidates that meet the criteria.
- Exclusion Criteria: The criteria that reject candidates or participants from participating in the study. This section shows the number of excluded participants.
- Status: The status that indicates whether the candidate meets the specified criteria.
- Reason: The reason as to why a candidate is a match or not a match with the research study criteria.
- Matching Reference: The link to the reference record from which the system matched the criterion.

## Research Studies

In the Clinical Excellence console app, you can access research studies. Clinical trial coordinators can build candidate cohorts from the research study record page or research study candidates list page with a single click. Users can select a research study's inclusion and exclusion criteria to check if candidates match the selected criteria. Users can then calculate the total number of candidates matching the selected criteria. They can also update the status of the research study candidates who match the criteria.

![Build candidate cohort](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_participant_management_cohort.png)

- **[Set Up the Clinical Excellence Console Home Page](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_setup_clinical_excellence_console.htm&release=264.0.0&type=5)**  
    Help trial coordinators or recruiters use the Participant Management's Clinical Excellence Console App to streamline important jobs by organizing metrics and tasks. This console app includes a clinical excellence Home page. It also includes research study candidate and research study pages where trial coordinators can view candidates' medical data and candidate-matching evaluation results.
- **[Flexcard for Enrollment Dashboard](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_flexcards_dashboard.htm&release=264.0.0&type=5)**  
    The Participant Management’s Clinical Excellence Console uses Flexcards to provide trial coordinators or recruiters with critical information about the recruitment and enrollment data of research study candidates. These Flexcards display the number of research studies, candidate conversion rate percentage, and candidate enrollment status.