---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e0dcb07b2324940803ad57ec4aa70e67f191f213b263747030678396685c10a
title: Agentforce Sales Management Billing and Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68c854456b91a0838526b82d1734075b68b3ba520cc7fcf63cab1061a97c438b
description: Agentforce Sales Management uses generative AI and Data 360 to ingest, store, and process data. Agentforce Sales Management includes multiple features and consumption billing can vary by feature.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Agentforce Sales Management Billing and Usage

Agentforce Sales Management uses generative AI and Data 360 to ingest, store, and process data. Agentforce Sales Management includes multiple features and consumption billing can vary by feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or included in Agentforce 1 Sales or an Industry Edition. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access the actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d27061e56">Feature</th>
        <th class="slds-cell-wrap" scope="col" id="d27061e59">Consumption Billing Type</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d27061e56">Agentforce Pipeline Management</td>
        <td class="slds-cell-wrap" data-label="Consumption Billing Type" headers="d27061e59">
          <p>Orgs with an Agentforce for Sales, Service, or Industry add-on license, or Agentforce 1
            Edition for Sales, Service, or Industry, receive a daily allowance of 100 free LLM gateway
            calls per licensed user before drawing down credits.</p>
          <p> The 100 LLM gateway call limit is pooled across your entire org and not tracked per
            individual user. For example, 100 LLM gateway calls per day * 10 users = 1000 cumulative LLM
            call limit per day. </p>
          <p>If your org exceeds this daily limit, Salesforce reserves the right to apply Flex Credits to
            cover the excess at standard multipliers. For more information on generative AI credit
            consumption, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&amp;language=en_US&amp;type=5" target="_blank">Metering for Agentforce and Generative AI Usage</a>. </p>
          <p>Credits can be consumed by data services in Data 360 and other related usage.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d27061e56">Agentforce Account Management</td>
        <td class="slds-cell-wrap" data-label="Consumption Billing Type" headers="d27061e59">
          <p>Usage of this feature is either metered or unmetered, depending on the permissions assigned
            to the interacting user. Unmetered usage applies if a user has the Unmetered User-Based AI
            permission.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Feature" headers="d27061e56">Agentforce Sales Management in Slack</td>
        <td class="slds-cell-wrap" data-label="Consumption Billing Type" headers="d27061e59">
          <p>Usage of this feature is either metered or unmetered, depending on the permissions assigned
            to the interacting user. Unmetered usage applies if a user has the Unmetered User-Based AI
            permission.</p>
        </td>
      </tr>
    </tbody></table>

These usage types can be billed when usage is metered.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d27061e123">DiGitaL Wallet Card</th>
        <th class="slds-cell-wrap" scope="col" id="d27061e126">Usage Type</th>
        <th class="slds-cell-wrap" scope="col" id="d27061e129">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d27061e123">Flex Credits</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d27061e126">Standard Action</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d27061e129">
          <p>Usage is determined by the number of standard actions called by the agent in a text
            conversation. Currently, every standard action called by the agent is metered as one standard
            action, irrespective of the number of tokens processed.</p>
          <p>Standard agent actions are actions that are available out-of-the-box. To check the list of
            Standard actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;language=en_US&amp;type=5" target="_blank">Standard Action Reference</a>.</p>
          <div>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Use of some standard agent actions require that a subscription is purchased for each
                  user that accesses these actions, such as a subscription to Agentforce for Sales add-on or
                  Agentforce for Service add-on. To determine which subscription is required for such standard
                  actions, see Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;language=en_US&amp;type=5" target="_blank">Standard Action Reference</a>. While this requirement
                  isn’t technically enforced yet, users who don’t have the required add-on license loses access
                  to such actions for which they don’t have a license when the requirement is enforced.</div>
              </div>
            </div>
          </div>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d27061e123">Flex Credits</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d27061e126">Custom Action </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d27061e129">
          <p>Usage is determined by the number of custom actions called by the agent in a text
            conversation. Currently, every custom action called by the agent is metered as one custom
            action, irrespective of the number of tokens processed.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d27061e123">Flex Credits</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d27061e126">Starter Prompts</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d27061e129">
          <p>Usage is calculated based on two factors: the number of direct requests to the LLM through
            the LLM gateway, and whether the gateway uses a Bring Your Own Large Language Model
            (BYOLLM).</p>
          <p>Each starter prompt includes the processing of up to 2,000 tokens. Prompt usage is counted
            in chunks of 2,000 tokens, rounded up. Prompts that exceed this limit are metered as multiple
            prompts, with each additional 2,000-token chunk counting as a new prompt. For example, a
            prompt with a total of 6,500 input and output tokens is metered as 4 prompts.</p>
          <p>Tokens are units of data processed by the AI models.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d27061e123">Flex Credits</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d27061e126">
          <p>Standard Prompts</p>
          <p>Basic Prompts</p>
          <p>Advanced Prompts</p>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d27061e129">
          <p>Usage is calculated based on two factors: the number of direct requests to the LLM through
            the LLM gateway, and whether the gateway uses a Salesforce managed large language model. The
            specific category depends on the model that is used. See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&amp;language=en_US&amp;type=5" target="_blank">Large Language Model Support</a> to find out which usage
            types apply.</p>
          <p>All Standard, Basic, and Advanced prompts process up to 2,000 tokens per prompt. Token usage
            is rounded up in 2,000-token increments. All Standard, Basic, and Advanced prompts that exceed
            this limit are metered as multiple prompts, with each additional 2,000-token chunk counting as
            a new prompt. For example, a prompt with a total of 6,500 input and output tokens is metered
            as 4 prompts.</p>
          <p>Tokens are units of data processed by the AI models.</p>
        </td>
      </tr>
    </tbody></table>