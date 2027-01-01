---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d6a46123d99a50b5c714caf14af72829754b0d7158bb592f6839c9a896166cf
title: Manually Create Rubric Assessment Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_manually_create_rubric_assessment_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_manually_create_rubric_assessment_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c75add421bff50e646936d4b762ff34586367e4ae35a13e8c6f8203ff1d74fb6
description: Create or import your own assessment questions to use as rubric criteria.
products:
  - Education
release: "264"
---
# Manually Create Rubric Assessment Questions

Create or import your own assessment questions to use as rubric criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97207e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97207e74 ">To manually create questions for a rubric:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97207e74 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note If you change the criteria, scale, or weighting of the included assessment questions, you must modify the included EDUAdmissions/CalculateAndSaveAssessmentScore Omnistudio Integration Procedure . Repeat these steps for each rubric variation.

1. Create or import your own assessment questions. See [Discovery Framework Assessment Questions](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_discovery_framework.htm&language=en_US).
    
    We recommend that you select Admissions as the question category.
2. From the App Launcher, find and select **Omnistudio Integration Procedures**.
3. Click **EDUAdmissions/CalculateAndSaveAssessmentScore**, and then click **CalculateAndSaveAssessmentScore (Version 1)**.
    
    The integration procedure opens in the Integration Procedure Designer.
4. Click **Create Version**.
5. In Type, delete EDUAdmissions and enter CalculateAndSaveAssessmentScore.
6. In SubType, enter a value that corresponds to the purpose of the rubric.
    
    For example, enter UndergraduateApplicationReview.
7. Save your changes.
8. Click **QuestionPrefs**.
9. Click **Edit as JSON**.
10. In the Weights section, confirm or update the values to reflect each new or modified assessment question.
    1. For MaxScore, enter an integer that reflects the highest possible numerical rating.
    2. For DeveloperName, enter the value of the Developer Name field on the Assessment Question record.
    3. For Weight, enter a decimal that reflects the proportion of points allowed for the assessment question.
        
        The total weight of all qustions must be 1.0.
11. In the Scores section, confirm or update these values to reflect each new or modified assessment question.
    1. For RawScore, enter an integer that reflects the value of the ResponseValue. This value is used for calculations and isn't visible to end users.
    2. For ResponseValue, enter a response value from the related assessment question. This value is used for calculations and isn't visible to end users.
    3. For DeveloperName, enter the value of the Devloper Name field on the Assessment Question record.

Make sure that your entries in the Weights and Scores section align with your new assessment questions. For example, in the Weight section, if you have seven assessment questions, make sure you have seven MaxScore, DeveloperName, and Weight entries. In the Score section, if you have seven assessment questions, each with a maximum score of three, make sure you have 21 RawScore, ResponseValue, and DeveloperName entries.