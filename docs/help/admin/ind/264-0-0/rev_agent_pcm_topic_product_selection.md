---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01362b56e6fec12a9984e3bd243049201b522768159434ba62e460f87679976c
title: "Subagent: Product Selection"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_pcm_topic_product_selection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_pcm_topic_product_selection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be83536a43658ccc6e0ca60b4d1a00dfe20caa25ad7985b1ddda287bf3db63b5
description: Use Agentforce to power product discovery and filtering with AI-driven assistance. Sales users can use the Product Selection topic to search the product catalog, ask clarifying questions, and refine results based on customer criteria. The topic helps users explore available products, review key details, and receive recommendations that support accurate and complete quote building. You can customize the Product Selection topic to match your catalog, sales workflows, and conversational experience.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Product Selection

Use Agentforce to power product discovery and filtering with AI-driven assistance. Sales users can use the Product Selection topic to search the product catalog, ask clarifying questions, and refine results based on customer criteria. The topic helps users explore available products, review key details, and receive recommendations that support accurate and complete quote building. You can customize the Product Selection topic to match your catalog, sales workflows, and conversational experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

## Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ProductSelection</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_find_products.htm&amp;type=5&amp;language=en_US" target="_blank">Find Products</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_product_details.htm&amp;type=5&amp;language=en_US" target="_blank">Get Product Details</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_rule_based_product_recommendations.htm&amp;type=5&amp;language=en_US" target="_blank">Get Rule-Based Product Recommendations</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances Classified to This Subagent

  
| user Sample input | Actions Engaged | agent response |
| --- | --- | --- |
| “Find running shoes.” | FindProducts | The agent lists available running shoes from the catalog. |
| “Do you have wireless headphones?” | FindProducts | The agent returns wireless headphones that match the query. |
| “Give me details for Galaxy S24.” | GetProductDetails | The agent shows product details for Galaxy S24, such as description and attributes. |
| “What are the specs for Laptop Pro?” | GetProductDetails | The agent shows detailed information for Laptop Pro. |
| “What else should I add to this quote?” | GetRuleBasedProductRecommendations | The agent returns products that are recommended by configuration rules for the quote. |
| “Are there any recommended add-ons?” | GetRuleBasedProductRecommendations | The agent lists recommended products based on configuration rules. |

- **[Use Case: Search and Filter Products with Agentforce](https://help.salesforce.com/s/articleView?id=ind.rev_agent_pcm_use_case_search_and_filter_products_with_ai_in_the_quoting_agent.htm&release=264.0.0&type=5)**  
    Use AI-powered Product Selection in the Revenue Quote Management agent to search your catalog with natural language, filter results by customer criteria, ask clarifying questions about product attributes, and generate a shortlist of products to add to a quote.