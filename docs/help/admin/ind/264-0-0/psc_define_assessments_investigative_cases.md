---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1dd926278de8195a040ef3c687cd63f54ea57be6b28f6278d0e9cdc6e097210
title: Define Assessments for Investigative Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_define_assessments_investigative_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_define_assessments_investigative_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a20b2f0151d036a5a1093f2eb92166c00abeb320f008a3915e3cda6a812d86b7
description: Work with case managers to develop a comprehensive database of assessments that enables incident managers in preliminary evaluations and supports investigators in case and risk evaluations.
products:
  - Public Sector
release: "264"
---
# Define Assessments for Investigative Cases

Work with case managers to develop a comprehensive database of assessments that enables incident managers in preliminary evaluations and supports investigators in case and risk evaluations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Create assessment questions based on the assessment scenarios. You can create assessment question categories for similar types of assessment questions, if necessary. For each scenario, such as assessing preliminary information about a complaint, define an omni assessment task to systematically organize the questions according to your needs. Finally, create action plan templates that serve as checklists, incorporating the relevant assessment questions. For instance, create an action plan template for incident managers to use when they assess the preliminary information of a complaint, which includes a structured list of all pertinent questions they should ask.

1. [Create Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.psc_create_assessment_questions.htm&type=5&language=en_US).
2. [Create an omni assessment task](https://help.salesforce.com/s/articleView?id=ind.psc_create_omni_assessment_task.htm&type=5&language=en_US).
3. [Create an action plan template for the assessment](https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_template_dynamic_assessments.htm&type=5&language=en_US).
    
    To assess the preliminary information in a complaint, use Public Complaint as the target object. For case and risk evaluations, use Case as the target object.

Case managers must [create an action plan](https://help.salesforce.com/s/articleView?id=ind.psc_action_plan_dynamic_assessment.htm&type=5&language=en_US) for each action plan template. Incident managers, investigators, and caseworkers then use these action plans to conduct their evaluations.