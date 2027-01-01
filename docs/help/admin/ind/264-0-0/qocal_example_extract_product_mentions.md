---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ba9ea1bb6216c579c94d6be2519693a8afecd25e395b7df8618681bf6685316
title: "Example: Extract Products from Opportunity Descriptions"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_example_extract_product_mentions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_example_extract_product_mentions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ac85ba757b3b12214d8f548b632aad2d5f83dec5422df0ef78abc0a3b73c655
description: The sales team at QuantumBit wants to streamline quote creation because critical product and pricing discussions often remain buried within the unstructured text of opportunity description fields. To resolve this issue, the Transaction Management Salesforce admin uses the Extract Product Mentions prompt template to automate the identification of these key details. By creating a custom Flex prompt template and deploying it as an agent action, the Salesforce admin enables sales reps to extract product names, quantities, and attributes directly from the opportunity description to expedite the quoting process.
products:
  - Revenue Cloud
release: "264"
---
# Example: Extract Products from Opportunity Descriptions

The sales team at QuantumBit wants to streamline quote creation because critical product and pricing discussions often remain buried within the unstructured text of opportunity description fields. To resolve this issue, the Transaction Management Salesforce admin uses the Extract Product Mentions prompt template to automate the identification of these key details. By creating a custom Flex prompt template and deploying it as an agent action, the Salesforce admin enables sales reps to extract product names, quantities, and attributes directly from the opportunity description to expedite the quoting process.

Follow this example to create a Flex template that extracts details from an Opportunity's Description field.

## Create a Flex Prompt Template

1. Open the Extract Product Mentions template in Prompt Builder and copy its instructions.
2. Return to the Prompt Builder page and click **New Prompt Template**.
3. Select **Flex** in the Prompt Template Type dropdown.
4. Specify a name and description.
5. Under Inputs, click **Add** to define the resource.
    - Name: Opportunity Data
    - API Name: Opportunity\_Data
    - Source Type: Object
    - Object: Opportunity
6. Paste the copied instructions into the Prompt section.
7. In Template Settings, click **Resources**.
8. Under Inputs, select **Opportunity**, then select **Description**.
9. [Test](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_review_revise.htm&language=en_US) and click **Activate**.

## Deploy the Template as an Agent Action

1. [Create a custom agent action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&type=5&language=en_US) with a Prompt Template reference action type.
2. In Setup, select **Agentforce Agents** and click **Revenue Quote Management**.
3. Click **Open in Builder**.
4. On the Topics panel, click **Quote Management** and [add your custom action](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_add.htm&language=en_US).
5. Open an opportunity containing product details in its description.
6. Enter Extract product details for this opportunity in the agent chat window.
    
    The agent retrieves product names, quantities, and attributes.
7. Add the extracted products to a new or existing quote.