---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de3a31955839d241259c0b16b006b0e42a483769c65919594e0c2c227a024ea3
title: Agent Action Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/aif_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.aif_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 735cbfea4ad6c7c991c2d4bd23eec3878bf888d58ee230af52d6ebd205c13bd5
description: Review example scenarios that show how metering rules apply to everyday agent tasks. Predict whether a workflow is unmetered, counts as one or more Standard Agent Actions, or triggers an Advanced Agent Action.
products:
  - Platform
release: "264"
---
# Agent Action Scenarios

Review example scenarios that show how metering rules apply to everyday agent tasks. Predict whether a workflow is unmetered, counts as one or more Standard Agent Actions, or triggers an Advanced Agent Action.

## Unmetered Scenarios

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e41">Rule</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e44">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e47">What the Agent Does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e41 ">Errors</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e44 ">Load records with Bulk API</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e47 ">One Bulk API call, which is blocked</td>

          </tr>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e41 ">Pre-Production orgs</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e44 ">Try out a new agent while building it</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e47 ">Any work in a sandbox, scratch, or Developer Edition org</td>

          </tr>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e41 ">Requests Routed to Salesforce Agents (<strong>*</strong>Agentforce meters apply)</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e44 ">Provide a service question to the company's own agent</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e47 ">Routes the request to Agentforce</td>

          </tr>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d8653e41 ">Special Built-in Functions</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e44 ">Figure out what it can do in an org</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e47 ">Uses the <strong>Discover</strong> and <strong>Describe</strong> tools on the Salesforce Model
              Context Protocol (MCP) Server</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e44 ">Wait for a deployment to finish</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e47 ">Polls the deploy status every few seconds</td>

          </tr>
        </tbody>
      </table>

## One Standard Agent Action

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e143">Rule</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e146">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e149">What the Agent Does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e143 ">Capabilities Charged Through Their Own Meter</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">Build and activate a marketing segment</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">Runs the segment and activation in Data 360</td>

          </tr>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e143 ">Errors</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">Update a field that the agent's user can't edit</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One write refused by field-level security</td>

          </tr>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d8653e143 ">Reading or Changing Org Configuration</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">Learn the fields on an Opportunity before writing to it</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One REST object <strong>Describe</strong></td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">Check for a metadata change before an admin deploys it</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One validate-only <strong>Deploy</strong>, then status checks</td>

          </tr>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d8653e143 ">Reading Data in a Single Request</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">List my contacts at energy companies with each account's owner</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One Salesforce Object Query Language (SOQL) query with parent fields</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">“Brief me on Acme before my call”</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One SOQL query with Contacts and open Opportunities as subqueries</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">"Which accounts have high-priority cases open?"</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One SOQL query filtered on related Cases</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">"What's my pipeline by stage?"</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One aggregate SOQL query</td>

          </tr>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d8653e143 ">Writing Data in a Single Request</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">Close out 200 stale tasks</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One sObject Collections update; no trigger or Flow on Task</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e146 ">The same cleanup, but one record fails and the batch rolls back</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e149 ">One sObject Collections update with allOrNone</td>

          </tr>
        </tbody>
      </table>

## Multiple Standard Agent Actions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e292">Rule</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e295">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e298">What the Agent Does</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e301">Number of Agent Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d8653e292 ">Reading Data in a Single Request</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e295 ">"Find everything about Acme"</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e298 ">One Salesforce Object Search Language (SOSSL) search, then one SOQL query for
              related records</td>

            <td data-label="Number of Agent Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e301 ">2 Standard</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e295 ">Pull 10,000 contacts for a territory review</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e298 ">One query plus four follow-up pages over REST (2,000 records each)</td>

            <td data-label="Number of Agent Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e301 ">5 Standard</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e295 ">"Which of my new leads are existing contacts?"</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e298 ">One query for Leads, then one for Contacts with matching email
              addresses</td>

            <td data-label="Number of Agent Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e301 ">2 Standard</td>

          </tr>
        </tbody>
      </table>

## Advanced Agent Actions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e371">Rule</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e374">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8653e377">What the Agent Does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d8653e371 ">Advanced Actions</td>

            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e374 ">Convert a lead</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e377 ">One call to the standard invocable action</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e374 ">Move an opportunity to Closed Won</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e377 ">One update that fires a record-triggered Flow</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e374 ">Run this quarter's forecast report</td>

            <td data-label="What the Agent Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8653e377 ">One report run</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Understand Third-Party Agents](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_third_party_agents.htm&language=en_US)
- [_Salesforce Help_: How Third-Party Agents Are Metered](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_meter_third_party_agents.htm&language=en_US)
- [_Salesforce Help_: Blocked API Endpoints for Agents](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_blocked_endpoints.htm&language=en_US)