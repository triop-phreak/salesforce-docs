---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02a0ce3a62d30ea440017ab7e28af79a7d474a7abd1c5ecb5cdaf629a3bf83f4
title: Configure Prerequisites for the Job Recommendation Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_prerequisites_for_job_recommendation_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_job_recommendation_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e98b3508ee21addbaeb3f9b8c21f01a766b0de1ad0c1bb9bb550f473665b434
description: Before you set up the Job Recommendation Agent, ensure your Salesforce org meets the requirements, assign permissions, and enable necessary features.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for the Job Recommendation Agent

Before you set up the Job Recommendation Agent, ensure your Salesforce org meets the requirements, assign permissions, and enable necessary features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Assign Permissions

### Required Editions

Assign the following permission sets to the appropriate users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20519e84">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20519e84 ">
                <p style="margin-bottom:0;">Admin User (The user configuring the agent requires):</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20519e84 ">
                <ul>
                  <li>Advanced Einstein Generative AI for Public Sector</li>

                  <li>Agentforce for Public Sector</li>

                  <li>Public Sector Access</li>

                  <li>Public Sector Field Access</li>

                  <li>Talent Recruitment Management Specialist Access</li>

                  <li>Prompt Template Manager</li>

                  <li>Manage AI Agents and Manage Agentforce Employee Agents, Or Customize Application</li>

                  <li>Data Cloud Activation Manager</li>

                  <li>Data Cloud Architect</li>

                  <li>Data Cloud User</li>

                  <li>Agentforce Service Agent Configuration</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20519e84 ">
                <p style="margin-bottom:0;">Applicant User (End User - The applicant interacting with the agent on the portal requires):</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20519e84 ">
                <ul>
                  <li>Criteria-Based Search and Filter for Experience Cloud</li>

                  <li>Talent Recruitment Management Applicant Access</li>

                  <li>Run Flow</li>

                  <li>Agentforce for Public Sector for Community</li>

                  <li>Permission Set granting access to the configured Agent (see 'Assign Agent Access to Applicants')</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## Enable Features

Enable features via Setup.

1. In Setup, in the Quick Find box, enter Einstein Bots, and then select **Einstein Bots**.
2. Turn on **Einstein Bots**.
3. In Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
4. Turn on **Einstein**.
5. In Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Agents**.
6. Turn on **Agentforce**.