---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3526ba6bc6b48ffa6e5053f3d3c4860c5776c6640eb9302af4ffce3aa2c97ce
title: Agentforce Prospecting Billing and Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_prospecting.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_prospecting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7cccc4a284decf873acc7115c45a82c908b1480202da000e1d7b76948440439
description: Agentforce Prospecting uses generative AI to ingest, store, and process data. You’re billed in these categories for metered usage when you use Agentforce Prospecting.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Agentforce Prospecting Billing and Usage

Agentforce Prospecting uses generative AI to ingest, store, and process data. You’re billed in these categories for metered usage when you use Agentforce Prospecting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d19282e62">DiGitaL Wallet Card</th>
        <th class="slds-cell-wrap" scope="col" id="d19282e65">Usage Type</th>
        <th class="slds-cell-wrap" scope="col" id="d19282e68">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d19282e62">Flex Credits</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d19282e65">Standard Action</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d19282e68">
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
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d19282e62">Flex Credits</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d19282e65">Custom Action </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d19282e68">
          <p>Usage is determined by the number of custom actions called by the agent in a text
            conversation. Currently, every custom action called by the agent is metered as one custom
            action, irrespective of the number of tokens processed.</p>
        </td>
      </tr>
    </tbody></table>