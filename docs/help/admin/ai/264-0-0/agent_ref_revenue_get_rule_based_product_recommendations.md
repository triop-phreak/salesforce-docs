---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37104308b754e69aba9d397f0f36e261740020724260694d3ffc23bc115419a7
title: Revenue | Get Rule-Based Product Recommendations (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_revenue_get_rule_based_product_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_get_rule_based_product_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc1afc915e2b003112bee6c1ab1b33d6efe26642dcd36083c77fe2f87c941133
description: The Get Rule-Based Product Recommendations agent action returns recommended products for a quote based on configuration rules in Product Catalog Management (PCM). The action evaluates the products already added to a quote, applies relevant recommendation rules, and returns a list of recommended product IDs and names that can be used in Product Selection workflows in Agentforce.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Revenue | Get Rule-Based Product Recommendations (Beta)

The Get Rule-Based Product Recommendations agent action returns recommended products for a quote based on configuration rules in Product Catalog Management (PCM). The action evaluates the products already added to a quote, applies relevant recommendation rules, and returns a list of recommended product IDs and names that can be used in Product Selection workflows in Agentforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud Advanced or Revenue Cloud Billing and Agentforce Employee Agent add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d227620e67">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d227620e70">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d227620e67 d227620e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

 
| User Permissions Needed |   |
| --- | --- |
| To execute actions in Employee agents: | See [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&release=264.0.0&type=5 "Control user access to specific Agentforce Employee agents with permission sets or profiles. In Agentforce Builder, use the Agent Access page. In the legacy Agentforce Builder, use the Agent Access tab.") |
| To run flows: | Run Flows |

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">GetProductDetails</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Flow</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Get Rule-Based Product Recommendations</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">No</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ind.qocal_agentforce_quote_mgmt.htm&amp;language=en_US" target="_blank">Quote Management with Agentforce</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ind.product_configurator_setup.htm&amp;type=5&amp;language=en_US" target="_blank">Set Up Product Configurator</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&amp;type=5&amp;language=en_US" target="_blank">Manage Qualification Rules for Products in Agentforce
                  Revenue Management</a></p>
            </td>

          </tr>
        </tbody>
      </table>

The Get Rule-Based Product Recommendations agent action can return recommendations for the entire quote or for a specific quote line item, depending on the input provided.

The action returns product IDs, product names, and a success flag that allows the agent to present recommendations and support follow-up actions, such as adding recommended products to a quote.

Input

- Quote ID – The ID of the quote that the action evaluates. This value is required.
- Quote Line Item ID – The ID of a specific product on the quote. If you provide this value, recommendations are filtered based on that line item. This value is optional.

Output

- Product IDs – A list of Product2 IDs that are recommended for the quote.
- Product Names – The names of the recommended products.
- Product Details – A structured representation of the recommended products that includes qualification results.
- Is Successful – A Boolean flag indicating whether the action ran successfully.
- Error Message – A string describing the error if the action fails.

## Guidelines and Considerations

- When the action is run, the agent shows up to five recommended products.
- Products that don't meet qualification rules are excluded from the results.
- Recommendations are returned based on configuration rules only. If a quote has configuration errors, the agent doesn’t show rule-based recommendations or an error message.
- Partner users can’t use this action. Only admin users can access it.
- If admin users don’t see the Get Rule-Based Product Recommendations action in Agent Builder, [add](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_add.htm&type=5&language=en_US) the action or [remove](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_remove.htm&type=5&language=en_US) and [add](https://help.salesforce.com/s/articleView?id=ai.copilot_topics_add.htm&type=5&language=en_US) the Product Selection subagent.