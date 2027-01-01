---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0923c0fa7a9441f063f1ca1bfd576b971dfbeba3aeac6ad44e955580cc173011
title: Create Assessment Questions with Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_create_assessment_questions_with_generative_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_create_assessment_questions_with_generative_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8244ebca79d9dea9ab1681f83e88d3c3c2f354ad222cf8e03d7420e59d0f9ab1
description: Accelerate form creation by using Agentforce to generate relevant assessment questions based on specific objectives like loan intake or customer onboarding. Draft, refine, and convert AI-generated suggestions into Discovery Framework assessment forms with this AI-powered workflow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Assessment Questions with Generative AI

Accelerate form creation by using Agentforce to generate relevant assessment questions based on specific objectives like loan intake or customer onboarding. Draft, refine, and convert AI-generated suggestions into Discovery Framework assessment forms with this AI-powered workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d847e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d847e62 ">To create assessment questions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d847e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d847e62 ">To edit and manage Generate Assessment Questions prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d847e62 ">Prompt Template Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d847e62 ">To access and run prompt templates outside Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d847e62 ">Prompt Template User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Assessment Questions**.
2. Click **Draft Questions with Agentforce**.
3. To provide context, enter an assessment objective. For example, enter generate questions for home loan application to generate questions related to home loan application intake.
4. Click **Generate**.
5. Modify the questions, update the category, data types, and add the response values as necessary, and then click **Create Assessment Questions**.
6. Select the usage type and save your changes.
7. On the Create Form page, enter the Omniscript details and build the assessment. See [Customize a Discovery Framework Omniscript](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_build_the_layout_of_a_form.htm&language=en_US).

View the assessment questions created in the Assessment Questions record page.