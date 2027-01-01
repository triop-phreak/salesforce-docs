---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15fa74ca0d51ad20cbc8e0ae247fa1b025ecacb1e7d3f9a6b90b73a4847a7fa4
title: Configure Generative AI Assessments for Sites and Investigators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_enable_ai_assessments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_enable_ai_assessments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6800416441ed6df8945c087483fd3035a7414f34a25117313fc9c3d5dfc7c803
description: Use the capabilities of generative AI to create assessment questions for identifying the sites and investigators for conducting clinical trials. Upload a PDF document that has the assessment questions and use generative AI to choose the relevant questions to be included in the assessment.
products:
  - Life Sciences
release: "264"
---
# Configure Generative AI Assessments for Sites and Investigators

Use the capabilities of generative AI to create assessment questions for identifying the sites and investigators for conducting clinical trials. Upload a PDF document that has the assessment questions and use generative AI to choose the relevant questions to be included in the assessment.

### Required Editions

Before you configure assessments, make sure that you assigned the Generative AI Assessment Questions permission set to the users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71833e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71833e57 ">To configure Generative AI Assessments for Sites and Investigators:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71833e57 ">
              <p>Generative AI Assessments for Sites and Investigators</p>
              <p>AND</p>
              <p>Study Manager for Site Management</p>
              <p>AND</p>
              <p>Natural Language Processing (NLP) Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework User</p>
            </td>
          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning Generative AI can produce inaccurate or harmful responses. Review the output for accuracy and safety. You assume responsibility for how the outcomes of Einstein are applied to your organization.

1. In the Site Management guided setup, under Enable Generative AI Assessment Generation, click **Mark Complete** next to Assign Assessment Generation Permission Set Licenses.
2. Click **Enable Industries AI** next to Enable Industries AI. Turn on Industries AI Setup.
3. In the Site Management guided setup, click **Enable Einstein** next to Enable Einstein. Turn on Einstein.
4. In the Site Management guided setup, click **Go to Setup** next to Enable Generative AI Assessment Questions. Turn on Generative AI Assessment Questions.
5. In the Site Management guided setup, click **Go to Setup** next to Configure Use Case for Gen AI Questionnaire. Create a use case configuration of the Assessment Questions Extraction type, and activate it.

#### See Also

- [_Salesforce Help_: Einstein Generative AI for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_einstein.htm&language=en_US)
- [_Salesforce Help_: Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US)