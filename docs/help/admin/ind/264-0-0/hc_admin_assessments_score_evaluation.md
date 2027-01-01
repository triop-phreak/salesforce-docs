---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b44492cefb3d2d8d6a7150d9c3d99a5b3d1bec7bd28c374cf9dbb74ff183a2ad
title: Set Up Score Evaluation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_assessments_score_evaluation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_score_evaluation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d40c2bac45946830a6f146003ff1513fb4228bb327afc7e7de79dffac722f52
description: Configure score evaluation for assessments so that users have quantifiable data to support their understanding of a person’s responses. Add the Response Value Score field to the Assessment Question Response page. Then, set up a score evaluation tool and configure the Get Assessment Response Score flow to meet your unique business requirements.
products:
  - Health
release: "264"
---
# Set Up Score Evaluation

Configure score evaluation for assessments so that users have quantifiable data to support their understanding of a person’s responses. Add the Response Value Score field to the Assessment Question Response page. Then, set up a score evaluation tool and configure the Get Assessment Response Score flow to meet your unique business requirements.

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

- **[Enable Users to Assign Scores to Assessment Question Responses](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_enable_response_value_score.htm&release=264.0.0&type=5)**  
    Add the Response Value Score field to the Assessment Question Response page layout so that users can assign scores to assessment question responses. The assessment score is then calculated using those scores.
- **[Configure Field-Level Security for Response Value Score](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_configure_field_level_security.htm&release=264.0.0&type=5)**  
    Give your users access to the Response Value Score field so they can evaluate and track assessment scores.
- **[Set Up a Decision Matrix to Evaluate Scores](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_set_up_decision_matrix_score_evaluate.htm&release=264.0.0&type=5)**  
    To evaluate assessment scores, create a decision matrix in Business Rules Engine using a CSV file that contains the assessment questions and assessment question responses with their corresponding response value scores.
- **[Configure and Clone the Flows to Evaluate Assessment Scores](https://help.salesforce.com/s/articleView?id=ind.hc_admin_assessments_configure_assessment_score_flow.htm&release=264.0.0&type=5)**  
    Configure the Update Assessment Response Score subflow with your own score evaluation tool and save it as a new subflow. Then, in the Get Assessment Response Score flow, replace the default referenced subflow with your newly cloned subflow and save as a new flow.