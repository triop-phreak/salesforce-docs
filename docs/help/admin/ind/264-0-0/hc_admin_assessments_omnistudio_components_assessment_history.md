---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c075d555453b6abdd2adf0f941de4b83bb169a13f859f981b6c7ce735a19354d
title: Get to Know the Assessment History Omnistudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_omnistudio_components_assessment_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_omnistudio_components_assessment_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 513e2d7a2ec7654c1ce9aa78d46c51aaf52edaa1f4e4b2c90fb8b8775ea09a48
description: Assessment History uses several Omnistudio components to fetch and display assessment history data such as the user, submitted date, and score trends.
products:
  - Health
release: "264"
---
# Get to Know the Assessment History Omnistudio Components

Assessment History uses several Omnistudio components to fetch and display assessment history data such as the user, submitted date, and score trends.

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

Here are the Omnistudio components that Assessment History uses.

  
| OmniStudio Component | Name | Use |
| --- | --- | --- |
| Flexcard | DiscoveryFrameworkAssessmentHistory | Displays assessment history details such as the submitted date, user, and score in a graph and table. |
| Data Mapper | DiscoveryFrameworkGetAssessmentDetails | Gets the assessment created date and OmniProcessId, and calculates the start date and end date of the assessment history based on the created date. |
| Data Mapper | DiscoveryFrameworkGetAssessmentHistoryCreatedDateDescendingOrder | Gets the assessment question version, assessment question response, user, and other details related to a context ID within a given date range. Gives the responses in descending order of the assessment question response’s created date. |
| Data Mapper | DiscoveryFrameworkGetAssessmentHistoryCreatedDateAscendingOrder | Gets the assessment question version, assessment question response, user, and other details related to context ID within a given date range. Gives the responses in ascending order of the assessment question response’s created date. |
| Data Mapper | DiscoveryFrameworkTransformAssessmentQuestionVersion | Transforms the score types of the assessment question versions into a format supported by the FlexCard. |
| Data Mapper | DiscoveryFrameworkTransformAssessmentQuestionResponse | Merges the Assessment Question Response, Assessment Question Version, and User objects into a single, new object. |
| Data Mapper | DiscoveryFrameworkTransformAssessmentQuestionVersionList | Transforms the score types of the assessment question versions into a comma-separated list. |
| Integration Procedure | DiscoveryFrameworkGetAssessmentHistory | Gets the assessment history based on the selected filters. |