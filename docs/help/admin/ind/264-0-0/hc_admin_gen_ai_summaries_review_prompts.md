---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b1a694b2c48452f586841c882e2fe9cb8c74ede402e75b6aa61ff0a7da45efe
title: Review Summary Prompts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_review_prompts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_review_prompts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10149c6a50bcbf8324abeae1024277cbc10484d36b06220aa807a966d8d0094f
description: To confirm that each persona summary uses the right instructions, review the prompt templates for the member, patient, provider, and facility provider summaries.
products:
  - Health
release: "264"
---
# Review Summary Prompts

To confirm that each persona summary uses the right instructions, review the prompt templates for the member, patient, provider, and facility provider summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236513e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236513e64 ">To review prompt templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236513e64 ">Prompt Template Manager permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Prompt Builder, and then select **Prompt Builder**.
2. Review each prompt template.
    1. Open **Generative AI Member Summary** and verify it's active and that the instructions match your org's configuration.
    2. Open **Generative AI Patient Summary** and verify it's active and that the instructions match your org's configuration.
    3. Open **Generative AI Provider Summary** and verify it's active and that the instructions match your org's configuration.
    4. Open **Generative AI Facility Provider Summary** and verify it's active and that the instructions match your org's configuration.