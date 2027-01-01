---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1457737400dd767ec43a3b3f5daab3284c969da13a44c48ea3bc727c3f3d582d
title: Agentforce Engagement Billing and Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agents_lead_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agents_lead_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a94fca3151cfb08894cdcefc462835e04b021c67f5fa909480a2f971420cfd3c
description: Agentforce Engagement use generative AI and Data Cloud to ingest, store, and process data. You’re billed in these categories for metered usage when you use Agentforce Engagement.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Agentforce Engagement Billing and Usage

Agentforce Engagement use generative AI and Data Cloud to ingest, store, and process data. You’re billed in these categories for metered usage when you use Agentforce Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Sales and Einstein for Sales.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d13616e53">DiGitaL Wallet Card</th>
        <th class="slds-cell-wrap" scope="col" id="d13616e56">Usage Type</th>
        <th class="slds-cell-wrap" scope="col" id="d13616e59">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d13616e53">Flex Credits</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d13616e56">Standard Action</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d13616e59">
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
                  isn’t technically enforced yet, users who don’t have the required add-on license loses
                  access to such actions for which they don’t have a license when the requirement is
                  enforced.</div>
              </div>
            </div>
          </div>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d13616e53">Flex Credits</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d13616e56">Custom Action </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d13616e59">
          <p>Usage is determined by the number of custom actions called by the agent in a text
            conversation. Currently, every custom action called by the agent is metered as one custom
            action, irrespective of the number of tokens processed.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="DiGitaL Wallet Card" headers="d13616e53">Leads Worked</td>
        <td class="slds-cell-wrap" data-label="Usage Type" headers="d13616e56">
          <p>The Leads Worked usage type measures unique people instead of the number of conversations,
            messages, or agent responses that other billing types measure. A person is a lead, contact,
            individual, or an unidentified website visitor associated with a device ID.</p>
        </td>
        <td class="slds-cell-wrap" data-label="Description" headers="d13616e59">
          <p>The first qualifying agent response starts a rolling 30-day period for that person.
            More qualifying responses to the same person don't create another lead worked during that
            period. After the 30-day period ends, a new qualifying response to the same person counts as
            another lead worked.</p>
          <p>For more information about Leads Worked usage, see <a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_leads_worked_billable_usage_types.htm&amp;language=en_US" target="_blank">Leads Worked Billable Usage Types</a>.</p>
        </td>
      </tr>
    </tbody></table>