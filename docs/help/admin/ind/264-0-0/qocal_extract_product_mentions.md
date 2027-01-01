---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d73ca9de7be3fabe2f658c0267d2c02c07715e4a3865997a0e0fda87a914fe5
title: Configure Extract Product Mentions Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_extract_product_mentions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_extract_product_mentions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a119ae504384afb97fa7999088feaee1a0e7437517bd627e3db80fdd9738a04
description: Use the Extract Product Mentions template to identify products and quantities from emails, Slack messages, or call summaries. This automation eliminates manual data entry by extracting product names, quantities, and attributes directly into quotes or transactions.
products:
  - Revenue Cloud
release: "264"
---
# Configure Extract Product Mentions Template

Use the Extract Product Mentions template to identify products and quantities from emails, Slack messages, or call summaries. This automation eliminates manual data entry by extracting product names, quantities, and attributes directly into quotes or transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span> with the Einstein or Agentforce for Sales or Einstein 1 Sales add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26749e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26749e74 ">To manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26749e74 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26749e74 ">To access and run the Extract Product Mentions prompt template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26749e74 ">Prompt Template User permission set</td>

          </tr>
        </tbody>
      </table>

[Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US) and [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US). When you use agents, turn on Agentforce and set up the Revenue Quote Management agent template.

Review or customize the standard Extract Product Mentions template to suit your business requirements.

1. From Setup, find and select **Prompt Builder**.
2. Under All Prompt Templates, select **Extract Product Mentions** to open the Prompt Template Workspace .
3. Review the template ingredients, including the participant, goal, instructions, and output examples.
4. Save as a new template to override the standard version. You only modify template instructions when overriding a standard template. To ground the template with more data sources like specific object fields, create a Flex prompt template.
5. Enter the template details
6. [Test your custom prompt template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_review_revise.htm&type=5&language=en_US).
7. Activate the template when you’re satisfied with the outputs.

After you configure the prompt template, integrate it into your sales processes using an invocable action, an agent action, the Connect REST API, or Connect in Apex.

- **[Example: Extract Products from Opportunity Descriptions](https://help.salesforce.com/s/articleView?id=ind.qocal_example_extract_product_mentions.htm&release=264.0.0&type=5)**  
    The sales team at QuantumBit wants to streamline quote creation because critical product and pricing discussions often remain buried within the unstructured text of opportunity description fields. To resolve this issue, the Transaction Management Salesforce admin uses the Extract Product Mentions prompt template to automate the identification of these key details. By creating a custom Flex prompt template and deploying it as an agent action, the Salesforce admin enables sales reps to extract product names, quantities, and attributes directly from the opportunity description to expedite the quoting process.