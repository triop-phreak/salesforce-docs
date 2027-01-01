---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4169d3780f3ea7503eb0286ccf1f5321a20455a1bfa4fec0861cbe24a5ed8e28
title: Skill-Based Candidate Sourcing Agent Actions and Subagents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_skillbased_candidate_sourcing_agent_topic_and_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_skillbased_candidate_sourcing_agent_topic_and_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f81d2a57aae6c84bdc873b9653d2bbab3adad014671031ba1fe7471efb96dfd
description: Public Sector includes a subagent for skill-based candidate sourcing and related agent actions and flows. Add the subagent to your agent to assist recruiters in finding suitable candidates by sourcing applications based on specific skills and job specializations as mentioned in the request or inferred from a referenced job posting.
products:
  - Public Sector
release: "264"
---
# Skill-Based Candidate Sourcing Agent Actions and Subagents

Public Sector includes a subagent for skill-based candidate sourcing and related agent actions and flows. Add the subagent to your agent to assist recruiters in finding suitable candidates by sourcing applications based on specific skills and job specializations as mentioned in the request or inferred from a referenced job posting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Skill-Based Candidate Sourcing subagent includes these purpose-built actions to help recruiters find and engage potential candidates based on specific skills and job specializations.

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Get Relevant Skill IDs</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Get Skills Using Recruitment Posting ID</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Gets a list of IDs for skills that are linked to the specified recruitment post record.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Competency</li>

              <li>Examination</li>

              <li>Job Position Recruitment</li>

              <li>Position Qualification</li>

              <li>Requisition Job Position</li>

              <li>Recruitment Posting</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Get Candidates with Matched Skills</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Get Candidate Accounts for Given Skills</p>
            <p style="margin-bottom:0;">This flow is triggered through
              an invocable action. </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Gets a list of candidates who match the requested skills and job post criteria.</p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Account</li>

              <li>Person Competency</li>

              <li>Person Examination</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Get Candidates and Create Leads</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Create Candidate Leads</li>

              <li>Get Candidate Accounts for Given Skills</li>

            </ul>
            <p style="margin-bottom:0;">These flows are triggered through an invocable action. </p>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Retrieves a list of candidates whose skills align with the job posting, and
            creates corresponding candidate leads for recruitment.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Account</li>

              <li>Lead</li>

              <li>Party Profile</li>

              <li>Person Examination</li>

              <li>Recruitment Posting</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Get Examination and Competency Details for Skills</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Get Exam and Competency Details for Skills</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Gets a list of IDs for examinations and competencies that match the input skill
            names. Then, sends those details to the associated prompt template. Outputs a JSON
            list of skill-to-record ID pairings.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Competency</li>

              <li>Examination</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Email Candidate Leads</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Email Candidate Leads</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Gets the candidate leads for a recruitment posting. Then, finds leads who are yet
            to be contacted about the job position. Next, sends emails to these leads. Finally,
            updates the leads to record the outreach.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Lead</li>

              <li>Recruitment Posting</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

In addition, the subagent also includes this supporting standard action: Get Record Details.

Customize the subagent, actions, and flows available out of the box. Or use them as reference to build your own components to give the agent the required capabilities to assist in your candidate sourcing process.

#### See Also

- [Agentforce Standard Asset Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_ref.htm&language=en_US)
- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US)