---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f502f32557b2d23bfd4ed1e23c440d3b447cb8596455d00806b70c829a07d11
title: Billing Considerations for Contract Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_billing_considerations_for_contract_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_billing_considerations_for_contract_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4628d6b3e7f7845471b3a0bd58f06dc799110d53b9efa42d1aa0ee85829d7c1c
description: Use of the Summarize Contract Document and Query Contract Document actions impacts credit consumption. These actions rely on Data Cloud for document indexing and querying, and invoke generative AI through Agentforce to deliver summaries and answers.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Billing Considerations for Contract Search

Use of the Summarize Contract Document and Query Contract Document actions impacts credit consumption. These actions rely on Data Cloud for document indexing and querying, and invoke generative AI through Agentforce to deliver summaries and answers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Revenue Cloud Advanced, Agentforce for Sales, Agentforce for Platform, Agentforce for Service, or an Agentforce for Industry add-on license..</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32657e84">DIGITAL WALLET CARD</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32657e87">USAGE TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32657e90">DESCRIPTION</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32657e93">NOTES</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DIGITAL WALLET CARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e84 "><span>Data Services</span></td>

            <td data-label="USAGE TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e87 ">Data Queries</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e90 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e93 ">See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_billing_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud Billable Usage Types</a>. </td>

          </tr>
          <tr class="">
            <td data-label="DIGITAL WALLET CARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e84 "><span>Data Services</span></td>

            <td data-label="USAGE TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e87 ">Data Spaces</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e90 ">Usage is calculated based on the number of data spaces
              beyond the default data space.</td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e93 ">See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_unstructured_data_billing_considerations.htm&amp;type=5&amp;language=en_US" target="_blank">Data Cloud Billable Usage Types</a>. </td>

          </tr>
          <tr class="">
            <td data-label="DIGITAL WALLET CARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e84 "><span>Einstein
                Requests</span></td>

            <td data-label="USAGE TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e87 ">
              <p>Standard Prompts</p>
              <p>Basic Prompts</p>
              <p style="margin-bottom:0;">Advanced Prompts</p>
            </td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e90 ">
              <p>Usage is calculated based on two factors: the number of direct requests to the LLM via
                the LLM gateway, and whether the gateway uses a Salesforce managed large language model.
                The specific category depends on the model that is used. See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&amp;type=5&amp;language=en_US" target="_blank">Large Language Model Support</a> to find out which usage
                types apply.</p>
              <p>All Standard, Basic, and Advanced prompts process up to 2,000 tokens per prompt. Token
                usage is rounded up in 2,000-token increments. All Standard, Basic, and Advanced prompts
                that exceed this limit will be metered as multiple prompts, with each additional
                2,000-token chunk counting as a new prompt. For example, a prompt with a total of 6,500
                input and output tokens will be metered as 4 prompts.</p>
              <p>Tokens are units of data processed by the AI models. </p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Advanced Prompts were launched with a designated multiplier listed in the Agentforce
                      <a href="https://www.salesforce.com/agentforce/rates/" target="_blank">Flex Credits Rate Card</a>. Salesforce will start metering the use of Advanced
                      Prompts on July 21, 2026.
                    </div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e93 "><span>This usage type isn’t billed when it's associated with a generative AI action that
                qualifies as unmetered human context usage. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&amp;type=5&amp;language=en_US" target="_blank">Metering for Agentforce and Generative AI Usage</a>.</span></td>

          </tr>
          <tr class="">
            <td data-label="DIGITAL WALLET CARD" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e84 "><span>Flex Credits</span></td>

            <td data-label="USAGE TYPE" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e87 ">Standard Action</td>

            <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e90 ">
              <p>Usage is determined by the number of standard actions called by the agent in a text
                conversation. Currently, every standard action called by the agent is metered as one
                standard action, irrespective of the number of tokens processed. </p>
              <p>Standard agent actions are actions that are available out-of-the-box. To check the list
                of Standard actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Use of some standard agent actions require that a subscription has been purchased for
                      each user that accesses these actions, such as a subscription to Agentforce for Sales
                      Add-on or Agentforce for Service Add-on. To determine which subscription is required for
                      such standard actions, see Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>. While this
                      requirement is not technically enforced yet, users who don’t have the required add-on
                      license will lose access to such actions for which they don’t have a license when the
                      requirement is enforced.</div>
                  </div>
                </div>
              </div>
            </td>

            <td data-label="NOTES" class="slds-cell-wrap" style="vertical-align:top;" headers="d32657e93 ">This usage type applies only when Agentforce is configured. <span>This usage type isn’t billed when it's associated with a generative AI action that
                qualifies as unmetered human context usage. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&amp;type=5&amp;language=en_US" target="_blank">Metering for Agentforce and Generative AI Usage</a>.</span></td>

          </tr>
        </tbody>
      </table>

For more information on how usage is billed, refer to your contract or contact your account executive.

When you use the contract search, credits can be consumed in usage types on other consumption cards by related features such as or [Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5&language=en_US).