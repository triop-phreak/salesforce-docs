---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 160a54754cb274473b72347874485ed16ed7dcaf367a80c9d499a7744ba07393
title: Ad Proposal Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_agentforce_topic_proposal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_agentforce_topic_proposal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d195a98ef0661a6672b87b0557988ab66d4791c598741c3aa192375ea432b1ab
description: The Ad Proposal Management Agentforce sub-agent helps sales reps and media planners create demand-driven media proposals with consistency and precision. The sub-agent also supports updating proposals based on advertiser and agency interactions.
products:
  - Media
release: "264"
---
# Ad Proposal Management

The Ad Proposal Management Agentforce sub-agent helps sales reps and media planners create demand-driven media proposals with consistency and precision. The sub-agent also supports updating proposals based on advertiser and agency interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Agentforce for Media add-on license</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

## Sub-Agent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">AdProposalManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_get_products.htm&amp;language=en_US" target="_blank">Get Media Products</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_get_products_by_targeting.htm&amp;language=en_US" target="_blank">Get Media Products Based on
                    Targeting</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_find_opportunity.htm&amp;language=en_US" target="_blank">Find Media Opportunity</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_create_opportunity.htm&amp;language=en_US" target="_blank">Create Media Opportunity</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_create_proposal.htm&amp;language=en_US" target="_blank">Create Media Proposal</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US" target="_blank">Get Record Details</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_get_prod_recs_by_prod_ids.htm&amp;language=en_US" target="_blank">Get Product Records By Product IDs</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_media_generate_pitch_deck.htm&amp;language=en_US" target="_blank">Generate Pitch Deck For Media
                    Proposals</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Sub-Agent Usage Examples

Here's how sales reps and media planners can manage media proposals by using the Ad Proposal Management sub-agent:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8985e151">Instructions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8985e154">Example Utterance or User Input</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8985e157">Agent Response</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8985e160">Standard Action Engaged</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e151 ">Find media products using a search phrase.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e154 ">Give me a list of media products priced between $100 and $500.</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e157 ">
              <p>Gets a list of digital media products priced above $50.</p>
              <p style="margin-bottom:0;">The agent gives you
                the option to select one of the products and either create a new proposal with it
                or add it to an existing proposal.</p>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e160 ">Get Media Products</td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e151 ">Find media products using a targeting option.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e154 ">Give me a list of media products where the targeting segment is an age
              group.</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e157 ">
              <p>Gets a list of digital media products associated with the Age Group targeting
                segment.</p>
              <p style="margin-bottom:0;">The agent gives you the option to select one of the products and either
                create a new proposal with it or add it to an existing proposal.</p>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e160 ">Get Media Products Based on Targeting</td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e151 ">Create a media proposal.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e154 ">I want to create a proposal for the Stellar Media Thanksgiving
              opportunity.</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e157 ">
              <p>Asks for details such as budget, proposal start and end dates.</p>
              <p style="margin-bottom:0;">After you
                submit the required details, a media proposal is created.</p>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e160 ">Create Media Proposal</td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e151 ">Create a media opportunity.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e154 ">I want to create a media opportunity for Stellar Media.</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e157 ">
              <p>Asks for details such as agent name, opportunity name, opportunity close date,
                and opportunity stage.</p>
              <p style="margin-bottom:0;">After you submit the required details, a media opportunity
                is created.</p>
            </td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e160 ">Create Media Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e151 ">Find a media opportunity.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e154 ">Find media opportunities of Stellar Media.</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e157 ">Lists the opportunities sorted by latest close date.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e160 ">Find Media Opportunity</td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e151 ">Generate a summary for a proposal.</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e154 ">Summarize proposal with ID 006**********.</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e157 ">Generates a summary of the proposal based on the information available in the
              proposal's quote, ad quote, and other related records such as account, opportunity,
              price book, and contact.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e160 ">Get Record Details</td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e151 ">Get products for a product ID</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e154 ">Get the products for ID 01t6**************.</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e157 ">Lists the products that match the specified product ID.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e160 ">Get Product Records By Product IDs</td>

          </tr>
          <tr class="">
            <td data-label="Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e151 ">Generate a pitch deck</td>

            <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e154 ">Generate pitch deck for proposal with ID 006**********</td>

            <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e157 ">Generates a pitch deck for the proposal in Microsoft PowerPoint or Word
              format.</td>

            <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d8985e160 ">Generate Pitch Deck for Media Proposal</td>

          </tr>
        </tbody>
      </table>