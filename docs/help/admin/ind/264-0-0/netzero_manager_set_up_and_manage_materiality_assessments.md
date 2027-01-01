---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c506d8267e4c4a6f4ee916157548fbc937b90fda601b77958a0c4c955066923
title: Materiality Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_set_up_and_manage_materiality_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_and_manage_materiality_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ae1dccff7e30ba8e24cfcf4e9a3385658823196d88c0b4884785060e5849182
description: A double materiality assessment identifies the relative impact that different environment, social, and governance (ESG) topics can have on your business’s success, and the impact that your business can have on these topics for the environment and society.
products:
  - Net Zero
release: "264"
---
# Materiality Assessments

A double materiality assessment identifies the relative impact that different environment, social, and governance (ESG) topics can have on your business’s success, and the impact that your business can have on these topics for the environment and society.

![Process flow to set up materiality asessments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_materiality_assessment_process_flow.png)

Gathering social and governance data involves these high-level steps.

- Configure users and other components to create surveys, send survey invites, and track survey responses (see [Set up Salesforce Feedback Management](https://help.salesforce.com/s/articleView?id=xcloud.concept_setup_surveys_overview.htm&language=en_US)).
    
    If you have more than 1,300 survey responses, you need additional survey response packs. For more information, contact your account executive.
- [Create your materiality assessment survey](https://help.salesforce.com/s/articleView?id=xcloud.concept_create_survey_and_add_questions.htm&language=en_US), including all the questions that you want to ask your stakeholders.
- To use the Calculate Materiality Assessment Topic Scores data processing engine job for scoring materiality assessment, clone the job and [set the cloned job name in Setup Materiality Assessment: Set Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_automation.htm&type=5&language=en_US).
- [Create a materiality assessment](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_materiality_assessment.htm&release=264.0.0&type=5 "Create a materiality assessment to conduct an assessment of material topics. Then, calculate impact scores for each topic, to compare the impact to the company and the impact to the environment and society across different topics.").
- [Create a survey invitation email template](https://help.salesforce.com/s/articleView?id=xcloud.concept_send_email_template.htm&language=en_US) to send your survey to stakeholders.
- [Distribute survey invitations](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_send_survey_invitations_to_gather_stakeholder_responses.htm&release=264.0.0&type=5 "Survey stakeholders to gather their responses regarding materiality topics.") to your stakeholders to gather their responses.
- [Calculate and view the materiality matrix scores](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_and_view_materiality_matrix_scores.htm&release=264.0.0&type=5 "Matrix scores indicate the potential impact of each materiality topic on your business (inward) and your business’s impact on the environment and society (outward). Net Zero Cloud generates the matrix scores based on stakeholder responses and weightings.").

To evaluate impacts, risks, or opportunities in line with Corporate Sustainability Reporting Directive (CSRD) guidelines, [conduct an impacts and risks and opportunities assessment](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_perform_impact_risk_opportunity_assessments.htm&release=264.0.0&type=5 "Easily create, manage, and score impacts, risks, and opportunities (IROs) in line with the Corporate Sustainability Reporting Directive (CSRD) directive. Show your IROs in an automatically generated heat map to identify the material environmental, social, and governance (ESG) topics for your company. Track the IROs throughout your reporting journey in the Information Library.").

- **[Create a Materiality Assessment in Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_materiality_assessment.htm&release=264.0.0&type=5)**  
    Create a materiality assessment to conduct an assessment of material topics. Then, calculate impact scores for each topic, to compare the impact to the company and the impact to the environment and society across different topics.
- **[Send a Materiality Assessment Survey Invitation to Stakeholders](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_send_survey_invitations_to_gather_stakeholder_responses.htm&release=264.0.0&type=5)**  
    Survey stakeholders to gather their responses regarding materiality topics.