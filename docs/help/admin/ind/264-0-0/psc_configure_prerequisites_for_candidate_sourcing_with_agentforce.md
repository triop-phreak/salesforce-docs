---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e4962035312b55ef78ccc87c5cd46e586db9a2f55cd436ac719586037d854ba
title: Configure Prerequisites for Candidate Sourcing with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_prerequisites_for_candidate_sourcing_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_candidate_sourcing_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c20b8c157d644863308e0a65fa412f08423397f9844e96792641a4b1d34e77f1
description: Before you set up the agent to assist recruiters, complete these prerequisites.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for Candidate Sourcing with Agentforce

Before you set up the agent to assist recruiters, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Assign Admin and Recruiter Permissions

1. Assign the Talent Recruitment Management Specialist Access permission set to admins who set up Candidate Sourcing with Agentforce.
2. Assign Talent Recruitment Management Specialist Access permission set to recruiters who interact with the agent.

See [Assign Permission Set to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US)

## Enable Features for Candidate Sourcing with Agentforce

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81336e116">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81336e116 ">To enable features:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81336e116 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. Enable Einstein generative AI.
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
    2. Turn on Einstein.
2. Enable Agentforce.
    1. In Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Agents**.
    2. Turn on Agentforce.
3. Enable Talent Recruitment Management and Recruitment Skills.
    1. In Setup, in the Quick Find box, enter Talent, and then select **Talent Recruitment Management**.
    2. Turn on Manage talent recruitment and hiring.
    3. In Setup, select **Talent Recruitment Management Agentforce Settings**.
    4. Turn on Recruiter Skills.

## Set Up Talent Recruitment Management

1. Based on the subagent, make sure that the required source objects have valid data to provide context for the agent actions. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th style="vertical-align:bottom;text-align:left;" id="d81336e251-option">

              </th><th style="vertical-align:bottom;text-align:left;" id="d81336e251-desc">
            </th></tr></thead>
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d81336e251-option" id="d81336e262">For the Candidate Sourcing subagent</th>

              <td style="vertical-align:top;" headers="d81336e251-desc d81336e262">
                <div>
                  <ul>
                    <li>Account</li>

                    <li>Application Form Relation</li>

                    <li>Application Form</li>

                    <li>Party Profile</li>

                    <li>Recruitment Posting </li>

                    <li>Recruitment Requisition</li>

                  </ul>
                </div>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d81336e251-option" id="d81336e296">For the Skill-Based Candidate Sourcing subagent</th>

              <td style="vertical-align:top;" headers="d81336e251-desc d81336e296">
                <div>
                  <ul>
                    <li>Account</li>

                    <li>Competency</li>

                    <li>Examination</li>

                    <li>Job Position</li>

                    <li>Job Position Recruitment Requisition</li>

                    <li>Party Profile</li>

                    <li>Person Competency</li>

                    <li>Person Examination</li>

                    <li>Position</li>

                    <li>Position Qualification</li>

                    <li>Recruitment Posting</li>

                    <li>Recruitment Requisition</li>

                  </ul>
                </div>
              </td>

            </tr>
          </tbody></table>
2. Create the candidate site so that you can include a link to recruitment postings on the site in the outreach email sent to candidates.
    
    See [Talent Recruitment Management](https://help.salesforce.com/s/articleView?id=ind.psc_talent_recruitment_management.htm&language=en_US).

## Update the Outreach Email Content with the Link to Your Candidate Site

1. From Setup, in the Quick Find Box, enter Flows, and then select **Flows**.
2. Select **Email Candidate Leads**.
3. In Flow Builder, in the Toolbox, select **EmailDraftTemplate** text template.
4. In the Body, find and double-click the hyperlinked word ‘here’.
5. In the link URL, replace <site-url> with the URL of your career site, and save your changes. You can find the URL of the site on the All Sites Setup page.
6. (Optional) Customize the subject and message content to match your agency’s voice and style.
7. Save your changes.