---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ad7cdcb8b7099ef6caf7faf588849a065af9bcb206de0f32e7a6723cacd98b0
title: Predict Prospects Conversion with Scoring Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_predict_prospects_conversion_with_scoring_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_predict_prospects_conversion_with_scoring_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9eaa5815808afd1513ff7d00b3b99381a67757e271ada9f3094453720e44dbb8
description: Use Scoring Framework to get predictions about the likelihood of a prospective learner enrolling into your educational institution. The predictions are based on a prospective learner's current level of engagement with your institution. By knowing which prospective learners are most likely to be interested, the admissions team can focus on those learners and improve your rate of admissions.
products:
  - Education
release: "264"
---
# Predict Prospects Conversion with Scoring Framework

Use Scoring Framework to get predictions about the likelihood of a prospective learner enrolling into your educational institution. The predictions are based on a prospective learner's current level of engagement with your institution. By knowing which prospective learners are most likely to be interested, the admissions team can focus on those learners and improve your rate of admissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20226e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20226e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20226e77 ">To create a CRM Analytics template configuration:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d20226e80 ">
            <p>Education Cloud Full Access</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Education Cloud Intelligence</p>
          </td>

        </tr>
      </tbody>
    </table>

To get predictions, create a CRM Analytics template configuration in Scoring Framework with Prospect Engagement Score (Education Cloud) as the template configuration type. To define a predefined target variable, select **Prospect Engagement Score (Education Cloud)**.

See Also:

- [Create and Set Up a CRM Analytics Template Configuration for Predictions](https://help.salesforce.com/s/articleview?id=ind.create_and_set_up_template_configurations.htm&type=5)