---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f89daae0d8f7577e3fa8b34bbab8fa9018dd5cc5c1a6ccd7eef4eb301dbde3d
title: Set Up Assessment Score Tracking and Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_score_tracking_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_score_tracking_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71e1f57e4bbc04d9c0c40aad0c594a2bf9925ae4f38df6e7641acbf6928f9f66
description: Evaluating and monitoring assessment scores with the Assessment History and Assessment Questions components helps users analyze important changes over time. With data to support their understanding of a person’s performance and progress, users can confidently make decisions, plan timely interventions, and eventually improve outcomes.
products:
  - Health
release: "264"
---
# Set Up Assessment Score Tracking and Analysis

Evaluating and monitoring assessment scores with the Assessment History and Assessment Questions components helps users analyze important changes over time. With data to support their understanding of a person’s performance and progress, users can confidently make decisions, plan timely interventions, and eventually improve outcomes.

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

The Assessment History component provides a graphical and tabular representation of changes in a person’s assessment scores over time so that users can see trends. The Assessment Questions component provides the opportunity for more in-depth analysis, as it shows score changes for each assessment question over a selected time period. For each question, the component uses intuitive icons to visually represent changes in scores, and a graph and table showing the score for each assessment attempt. Both components are powered by Omnistudio.

- **[Get to Know the Assessment History Omnistudio Components](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_omnistudio_components_assessment_history.htm&release=264.0.0&type=5)**  
    Assessment History uses several Omnistudio components to fetch and display assessment history data such as the user, submitted date, and score trends.
- **[Get to Know the Assessment Questions Omnistudio Components](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_omnistudio_components_assessment_questions.htm&release=264.0.0&type=5)**  
    Assessment History uses several Omnistudio components to fetch and display assessment questions and their score trends.
- **[Enable Users to Track Assessment Scores](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_enable_score_components.htm&release=264.0.0&type=5)**  
    To enable the Assessment History and Assessment Questions components, place the DiscoveryFrameworkAssessmentHistory, DiscoveryFrameworkAssessmentQuestionsList, and the DiscoveryFrameworkAssessmentQuestion FlexCards on the assessment record page.