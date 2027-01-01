---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3dd714a75bc8afc8a3b67c458a419729d600df25bd9d0e7e03b3dd87f631d46
title: Create a Prompt Template for Einstein Mentoring Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_a_prompt_template_for_einstein_mentoring_summaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_prompt_template_for_einstein_mentoring_summaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cea6968e1e774c73c875ef8bfe04e069b7d429f11b0a2ad2a07277e4bc1b6d7
description: Use Prompt Builder to set up a prompt that generates mentoring summaries.
products:
  - Education
release: "264"
---
# Create a Prompt Template for Einstein Mentoring Summaries

Use Prompt Builder to set up a prompt that generates mentoring summaries.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions">
        <caption>Required Editions</caption>
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
                with Education Cloud and the Agentforce for Education add-on license. Einstein
                generative AI is available in Lightning Experience.</p>
              <p style="margin-bottom:0;">To purchase the Agentforce for
                Education add-on, contact your Salesforce account executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43532e64">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43532e66">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43532e64 ">To create prompts:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d43532e66 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Manage
                Prompt Templates</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Compare Using Einstein</p>
            </td>
          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Prompt Builder**.
2. Click **New Prompt Template**.
3. Select **Industries Records Comparison** as the prompt template type.
4. Enter a name and an API name for the prompt template.
5. Enter a description.
6. Click **Next**.
7. In the Prompt Template Workspace, add the details of your prompt template.
    
    See [Create a Prompt Template](https://help.salesforce.com/s/articleview?id=ai.prompt_builder_build_template.htm&type=5).
8. Save your changes.