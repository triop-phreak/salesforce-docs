---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3ba2dd7a54ce0c93e868a978b77f61896290df2370bcdc0534a15f8c79df3b1
title: Integrated Care Management and the Discovery Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2852e8916c534e137aa5ea93a824c392693310335ca1e9d7ee1209cdc78fd9eb
description: You can author assessments in the discovery framework that your care managers can use to collect information from their patients. The Discovery Framework data model and Omnistudio enable your users to create digital forms and manage every aspect of questionnaire-driven data collection in compliance with your policies.
products:
  - Health
release: "264"
---
# Integrated Care Management and the Discovery Framework

You can author assessments in the discovery framework that your care managers can use to collect information from their patients. The Discovery Framework data model and Omnistudio enable your users to create digital forms and manage every aspect of questionnaire-driven data collection in compliance with your policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

When a care manager uses completed assessments to create a care plan, Integrated Care Management gives them recommendations for what components they can add to that care plan. These recommendations can be problems, goals, or interventions. The recommendations that users see are based on how you map each assessment question and their response options to items in your PGI (Problem Goal Intervention) library.

In addition to mapping responses, you must also set up a decision table to process how those recommendations are mapped to responses. Decision tables read business rules and decide the outcome for records in your Salesforce org or for the values that you specify.

Here’s the typical workflow for how Assessments and the Discovery Framework fit into Integrated Care Management.

- The admin creates an assessment with single-select or multi-select type questions.
- The admin maps the response options in those assessment questions to the corresponding recommendations they provide for care plans.
- The admin sets up a decision table to process assessment responses based on how those responses are mapped to recommendations.
- The care manager uses the assessment questionnaire to gather information from a patient.
- The care manager uses the assessment to create a care plan.
- Integrated Care Management gives the care manager problem, goal, and intervention recommendations based on the responses in that assessment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note

- For an assessment to be compatible with Integrated Care Management, its questions must be of the types single-select or multi-select. The response options for those questions must be under 255 characters as well.
- While it’s possible to map an assessment response to a follow-up assessment the patient should take, our default UI doesn’t display this recommendation anywhere.