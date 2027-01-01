---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad269c41d90ac5c3a9de84e30cb5694d83f800a5036fff10240b663691e4cbea
title: Features, Predefined Components, and Sample Data of Household Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_household_jumpstart_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_household_jumpstart_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb4fb010e837d72acd2f4a9222c2ab17dbf3e791501cb7296ba46221c549b6de
description: Household Solution is a comprehensive toolkit designed to accelerate your feature deployment. It combines standard Financial Services features with prebuilt configurations and sample data to get your solution up and running in minutes.
products:
  - Financial Services
release: "264"
---
# Features, Predefined Components, and Sample Data of Household Solution

Household Solution is a comprehensive toolkit designed to accelerate your feature deployment. It combines standard Financial Services features with prebuilt configurations and sample data to get your solution up and running in minutes.

## Features and Predefined Components of Household Solution

Household Solution includes these features for comprehensive financial relationship management.

- Group Membership and Households
- Actionable Relationship Center (ARC)
- Life Events and Milestones
- Interaction Summaries
- Financial Accounts
- Record Rollups
- On-Demand Record Rollups
- Summary Rollups

These feature prefs are turned on automatically when you install Household Solution.

- Financial Account Management Standard Objects
- Financial Summary Rollup
- Group Membership
- Interaction Summary
- On-Demand Record Rollup
- SharedContactsEnabled

Household Solution includes predefined record rollup definitions, summary rollup definitions, and Actionable Relationship Graphs. Prebuilt automated flows deploy sample data and run these definitions seamlessly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d312495e95">Component and Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d312495e98">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d312495e101">Admin Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component and Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e95 ">Flow - Household Solution Data Deployment</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e98 ">Use the flow to deploy sample data in your org.</td>

            <td data-label="Admin Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e101 ">To deploy sample data, activate and run this flow. From Setup, in the Quick Find box,
              search, and select <strong class="uicontrol">Flows</strong>. Click <strong class="uicontrol">Household Solution Data
                Deployment</strong>, click <strong class="uicontrol">Activate</strong>, and then click
              <strong class="uicontrol">Run</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Component and Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e95 ">Flow - Record Rollups Flow</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e98 ">
              <p>Use the flow to run these predefined record rollup definitions.</p>
              <ul>
                <li>Cases</li>

                <li>FA_to_PRG</li>

                <li>Interaction_Summaries</li>

                <li>Liabilities</li>

                <li>Opportunities</li>

                <li>Person_Events_to_PRG</li>

              </ul>
            </td>

            <td data-label="Admin Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e101 ">To run the predefined record rollup definitions, activate and run this flow. From
              Setup, in the Quick Find box, search, and select <strong class="uicontrol">Flows</strong>. Click
              <strong class="uicontrol">Record Rollups Flow</strong>, click <strong class="uicontrol">Activate</strong>, and then
              click <strong class="uicontrol">Run</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Component and Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e95 ">Flow - Summary Rollup Flow</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e98 ">
              <p>Use the flow to run these predefined Data Processing Engine definitions for summary rollups.</p>
              <ul>
                <li>Household Financial Account Summary</li>

                <li>Household Financial Account Additional Summary</li>

              </ul>
            </td>

            <td data-label="Admin Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e101 ">To run the predefined Data Processing Engine definitions for summary rollups, activate
              and run this flow. From Setup, in the Quick Find box, search, and select
              <strong class="uicontrol">Flows</strong>. Click <strong class="uicontrol">Summary Rollup Flow</strong>, click
              <strong class="uicontrol">Activate</strong>, and then click <strong class="uicontrol">Run</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Component and Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e95 ">Actionable Relationship Graphs </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e98 ">
              <p>Use these Actionable Relationship graphs to view Parker Household data on a record page.</p>
              <ul>
                <li>Household Account Graph</li>

                <li>PRG Graph</li>

              </ul>
            </td>

            <td data-label="Admin Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e101 ">No action required. These Actionable Relationship Graphs are already configured in a
              record page to view household data.</td>

          </tr>
        </tbody>
      </table>

## Sample Data of Household Solution

Household Solution also includes the sample data for you to explore the features and quickly get started.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d312495e250">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d312495e253">Record Count</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d312495e256">Key Sample Data Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e250 ">Accounts</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e253 ">9</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e256 ">
              <p>John Parker, Mary Parker, Lily Parker, David Green, Anita Rao, Charlie Johnston,
                Parker Household, Adams Household, and Parker Consulting Ltd. (Business). </p>
              <p style="margin-bottom:0;">To view this
                data, from the App Launcher, find, and select <strong class="uicontrol">Accounts</strong>. Click a
                record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e250 ">Party Relationship Group Accounts</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e253 ">2</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e256 ">
              <p>Parker Household and Parker Consulting Ltd. </p>
              <p style="margin-bottom:0;">To view this data, from the App
                Launcher, find, and select <strong class="uicontrol">Party Relationship Groups</strong>. Click a record
                to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e250 ">Financial Accounts</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e253 ">6</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e256 ">
              <p>Savings, Checking, Investment, and Credit Card accounts for the Parker household.
              </p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, find, and select <strong class="uicontrol">Financial
                  Accounts</strong>. Click a record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e250 ">Interactions</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e253 ">10</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e256 ">
              <p>Client Meetings: Annual Reviews, Mortgage Refinance discussions, and Estate Planning
                calls. </p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, search, and select
                <strong class="uicontrol">Interactions</strong>. Click a record to view its details.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e250 ">Meeting Notes</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e253 ">10</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e256 ">
              <p>Interaction Summaries: Detailed logs of what was discussed, meeting notes, and
                assigned Next Steps. </p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, search, and select
                <strong class="uicontrol">Interaction Summaries</strong>. Click a record to view its
                details.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e250 ">Assets &amp; Liabilities</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e253 ">5</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e256 ">
              <p>Financial Totals: Tracks the assets, and liabilities (Mortgage and Credit Card debt).
              </p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, search, and select <strong class="uicontrol">Party Financial
                  Assets</strong> or <strong class="uicontrol">Party Financial Liabilities</strong>. Click a record
                to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e250 ">Life Events</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e253 ">15</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d312495e256 ">
              <p>Milestones: Births, marriage, career changes, home purchases, and future retirement
                targets. </p>
              <p style="margin-bottom:0;">To view this data, from the App Launcher, search, and select <strong class="uicontrol">Person
                  Life Events</strong>. Click a record to view its details.</p>
            </td>

          </tr>
        </tbody>
      </table>