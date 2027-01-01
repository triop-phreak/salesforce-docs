---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce0131b968676b5659a248215a91c71256d49769f04907302ee2f797b0a56ade
title: Candidate Sourcing Subagents and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_candidate_sourcing_agent_topic_and_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_candidate_sourcing_agent_topic_and_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3600c824d69ba701ca689d45144024e2d015e6142f088790c287c782ea0e13fb
description: Public Sector includes a subagent for candidate sourcing and related agent actions and flows. Add the subagent to your agent to assist recruiters with candidate sourcing.
products:
  - Public Sector
release: "264"
---
# Candidate Sourcing Subagents and Actions

Public Sector includes a subagent for candidate sourcing and related agent actions and flows. Add the subagent to your agent to assist recruiters with candidate sourcing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Candidate Sourcing subagent includes these purpose-built actions to help recruiters find and engage potential candidates from the pool of past applicants.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Action</strong></p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Flow</strong></p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Description</strong></p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;"><strong class="uicontrol">Source Objects</strong></p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Get Relevant Application Forms</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Get Relevant Application Forms</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Finds the recruitment requisition related to a recruitment posting. Then, finds past recruitment requisitions with the same vacancy title. Next, for each past requisition, gets the related application forms from the application form relation records. Finally, filters the application forms by the stage specified by the recruiter, and returns a list of relevant application forms.</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Recruitment Posting</li>
              <li>Recruitment Requisition</li>
              <li>Application Form Relation</li>
              <li>Application Form</li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Create Candidate Leads</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Create Candidate Leads</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Gets the applicants’ account from the relevant application forms for a recruitment posting. Next, gets the party profile related to each account. Then, uses information from the party profile and the recruitment posting to create a lead. The lead identifies each applicant as a candidate and tracks outreach.</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Recruitment Posting</li>
              <li>Application Form</li>
              <li>Account</li>
              <li>Party Profile</li>
              <li>Lead</li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Email Candidate Leads</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Email Candidate Leads</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Gets the candidate leads for a recruitment posting. Then, finds leads who are yet to be contacted about the job position. Next, sends emails to these leads. Finally, updates the leads to record the outreach.</p>
          </td>
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Recruitment Posting</li>
              <li>Lead</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>

In addition, the subagent also includes these supporting standard actions.

- Get Record Details
- Identify Record by Name
- Query Records
- Summarize Record

Customize the subagent, actions, and flows available out of the box. Or use them as a reference to build your own components to give the agent the required capabilities to assist in your candidate sourcing process.

#### See Also

- [Agentforce Standard Asset Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_ref.htm&language=en_US)
- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US)