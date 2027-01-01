---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60f90f6572b546d07b1df0b10c53dbaf870ceeae0f55588bea8d7b14954c0e87
title: Get to Know the Assessment Questions Omnistudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_omnistudio_components_assessment_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_omnistudio_components_assessment_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2a58ea788fb36a2370d175ed994c0eb3c23439b6f3e1dafff42e6ba7aa4eacb
description: Assessment History uses several Omnistudio components to fetch and display assessment questions and their score trends.
products:
  - Health
release: "264"
---
# Get to Know the Assessment Questions Omnistudio Components

Assessment History uses several Omnistudio components to fetch and display assessment questions and their score trends.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are the Omnistudio components that Assessment Questions use.

  
| Omnistudio Component | Name | Use |
| --- | --- | --- |
| Flexcard | DiscoveryFrameworkAssessmentQuestionsList | Displays assessment question filters, score indicators, and a list of assessment questions with an icon indicating the changes in scores for each question. |
| Flexcard | DiscoveryFrameworkAssessmentQuestion | Displays an expandable assessment question with an icon indicating the changes in scores. |
| Data Mapper | DiscoveryFrameworkGetAssessmentQuestionHistoryDetails | Gets the assessment ID, user name and user ID, created date, created by ID, and response value score of the assessment question. |
| Data Mapper | DiscoveryFrameworkTransformAssessmentQuestionHistoryDetails | Merges the Assessment Question Response and User objects into a single, new object. |
| Integration Procedure | DiscoveryFrameworkGetAssessmentQuestionHistory | Gets the assessment question history based on the selected filters. |
| Data Mapper | DiscoveryFrameworkGetAssessmentIds | Gets the IDs of the two most recent assessments relative to the given context ID. |
| Data Mapper | DiscoveryFrameworkGetRadioAndRadioGroupAssessmentQuestions | Gets the Radio and Radio Group type assessment questions of a given context ID. |
| Data Mapper | DiscoveryFrameworkTransformAssessmentQuestionDetails | Truncates the assessment question text and merges the Assessment Question Response and Assessment Question Version objects into a single, new object. |
| Data Mapper | DiscoveryFrameworkTransformScore | Creates separate lists of the response value scores from two assessments and calculates the difference between the lists. |
| Integration Procedure | DiscoveryFrameworkGetAssessmentQuestionsForCalculatingScoreDifference | Gets Radio and Radio Group type assessment questions of a given context ID to calculate their score difference. |