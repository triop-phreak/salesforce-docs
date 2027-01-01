---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2809bf1fae3de6090ce5394765f25acda1f5ede6ae53b1b0b46fe474bef2d8f9
title: "Subagent: Dealer Search Generic"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_dealer_search_agent_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_dealer_search_agent_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 977c57a3d7befa32ba55e3fa003b2ddc9f1d805fc168bb2f13021e30826c68d0
description: Sales or service representatives in an automotive company can use the Dealer Search subagent to search for location-based dealerships on behalf of customers and summarize dealers.
products:
  - Automotive
release: "264"
---
# Subagent: Dealer Search Generic

Sales or service representatives in an automotive company can use the Dealer Search subagent to search for location-based dealerships on behalf of customers and summarize dealers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">DealerSearchGeneric</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;type=5&amp;language=en_US" target="_blank">Get Record Details</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize Record</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_auto_get_dealer_for_srch_criteria.htm&amp;type=5&amp;language=en_US" target="_blank">Get Dealers for Search Criteria</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- “Fetch me dealers for Neogen XZ at Los Angeles 90899”
- “Summarize the dealer Fremont Neogen Dealers”

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example Here’s how sales and service representatives at automotive companies can generate summaries of dealerships based on location for vehicle related purchases and increase work efficiency by using Agentforce.

   
| Instructions | Example Utterance or User Input | Agent response | Standard Action Engaged |
| --- | --- | --- | --- |
| Get a list of dealers for a particular location, entering the city name and postal code. | "Fetch me dealers for Neogen XZ at California 96162" | The agent shows a list of all the dealers available at the specified location for user review and selection. | [Get Dealers for Search Criteria](https://help.salesforce.com/s/articleView?id=ai.agent_ref_auto_get_dealer_for_srch_criteria.htm&type=5&language=en_US) |
| Choose to get the summarized details of a particular dealer by selecting one of the recommended actions. | "Summarize the dealer California Neogen Dealers" | The agent shows the detailed summary of the selected dealer, including information such as vehicle services offered, dealer rating, service territory, and contact details. | [Summarize Record](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_summarize_record.htm&type=5&language=en_US) |
| Get the operating hours for a dealer. | "Show me the operating hours for the selected dealer" | The agent summarizes the operating hours for the selected dealer. | [Get Record Details](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&type=5&language=en_US) |