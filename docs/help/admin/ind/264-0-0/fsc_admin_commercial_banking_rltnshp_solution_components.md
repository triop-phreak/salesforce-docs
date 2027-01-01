---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c4122ade1ad99b61e6d943679d0de1a349d950efbc2447b2ce5a723c5118032
title: Features, Predefined Components, and Sample Data of Commercial Banking Relationship Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_commercial_banking_rltnshp_solution_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_commercial_banking_rltnshp_solution_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22210f47194d759f86c283586819106095c39fbf15c5bdb7e00825a389305348
description: Commercial Banking Relationship Solution is a comprehensive toolkit designed to accelerate your feature deployment. It combines standard Financial Services features with prebuilt configurations and sample data to get your solution up and running in minutes.
products:
  - Financial Services
release: "264"
---
# Features, Predefined Components, and Sample Data of Commercial Banking Relationship Solution

Commercial Banking Relationship Solution is a comprehensive toolkit designed to accelerate your feature deployment. It combines standard Financial Services features with prebuilt configurations and sample data to get your solution up and running in minutes.

## Features and Predefined Components of Commercial Banking Relationship Solution

Commercial Banking Relationship Solution includes these features for comprehensive financial relationship management.

- Business Relationship Plan
- Interaction Summaries
- Interest tags
- Business Milestones
- Timelines

These feature prefs are turned on automatically when you install Commercial Banking Relationship Solution.

- Business Relationship Plan
- Interaction Summaries
- Interest Tags

Commercial Banking Relationship Solution includes prebuilt automated flows to deploy the sample data seamlessly.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d355079e75">Component and Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d355079e78">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d355079e81">Admin Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component and Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e75 ">Flow - Commercial Banking Bundle: Deploy Action Plan Data Flow</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e78 ">Use the flow to deploy sample data for action plans in your org. Generates action plan
              records using the action plan template included in the bundle and associates it with the
              account plan objective records.</td>

            <td data-label="Admin Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e81 ">
              <p>To deploy sample data, activate and run this flow.</p>
              <p>From Setup, in the Quick Find box, search, and select
                <strong class="uicontrol">Flows</strong>.
              </p>
              <p>Click <strong class="uicontrol">Commercial Banking Bundle: Deploy Action Plan Data</strong>
                flow.</p>
              <p style="margin-bottom:0;">Click <strong class="uicontrol">Activate</strong>, and then click
                <strong class="uicontrol">Run</strong>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component and Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e75 ">Flow - Commercial Banking Bundle: Deploy Interest Tag Data Flow</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e78 ">Use the flow to deploy sample data for interest tags in your org. Generates interest
              tag records for a specified category and associates it with the existing interaction
              summary records.</td>

            <td data-label="Admin Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e81 ">
              <p>To run the predefined record rollup definitions, activate and run this flow.</p>
              <p>From Setup, in the Quick Find box, search, and select
                <strong class="uicontrol">Flows</strong>.
              </p>
              <p>Click <strong class="uicontrol">Commercial Banking Bundle: Deploy Interest Tag Data</strong>
                flow.</p>
              <p style="margin-bottom:0;">Click <strong class="uicontrol">Activate</strong>, and then click
                <strong class="uicontrol">Run</strong>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Sample Data of Commercial Banking Relationship Solution

Commercial Banking Relationship Solution also includes the sample data for you to explore the features and quickly get started.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d355079e177">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d355079e180">Record Count</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d355079e183">Key Sample Data Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Accounts</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">1</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Apex Logistics (Legal Entity): Used as the primary corporate client for testing
                strategic banking scenarios. To view this data:</p>
              <p style="margin-bottom:0;">From the App Launcher, find, and select <strong class="uicontrol">Accounts</strong>. Click a record
                to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Account Plans</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">1</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Apex Logistics Relationship and Strategic Growth Plan: A strategic roadmap linked to
                the primary account to drive relationship growth. To view this data:</p>
              <p style="margin-bottom:0;">From the App Launcher, find, and select <strong class="uicontrol">Account Plans</strong>. Click a
                record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Account Plan Objectives</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">1</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Transition from local lending to international trade finance: Specific goals tied to
                the Apex Logistics account plan. To view this data:</p>
              <p style="margin-bottom:0;">From the App Launcher, find, and select <strong class="uicontrol">Account Plan Objectives</strong>.
                Click a record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Account Plan Objective Measures</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">3</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Trade Finance Revenue Share, Active Trade Products, and Cross-Border Transaction
                Volume: Quantitative metrics used to track the objective's success. To view this data:</p>
              <p style="margin-bottom:0;">From the App Launcher, find, and select <strong class="uicontrol">Account Plan Objective
                  Measures</strong>. Click a record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Interactions</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">1</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Lunch with CFO meeting: Linked to interaction summaries and attendees. To view this
                data:</p>
              <p style="margin-bottom:0;">From the App Launcher, search, and select <strong class="uicontrol">Interactions</strong>. Click a
                record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Interaction Summaries</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">3</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Apex Expansion Plans, Apex Logistics Acquisition, and Joint Session with Treasury
                &amp; Risk: Strategic engagement notes associated with objectives &amp; interactions. To
                view this data:</p>
              <p style="margin-bottom:0;">From the App Launcher, search, and select <strong class="uicontrol">Interaction Summaries</strong>.
                Click a record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Contacts</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">1</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Jack Reynold: Represents the external stakeholder (client-side) involved in strategic
                interactions.</p>
              <p style="margin-bottom:0;">From the App Launcher, search, and select <strong class="uicontrol">Contacts</strong>. Click a record
                to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Interaction Attendees</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">2</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Internal Banker (User) &amp; External Contact (Jack Reynold): Participants associated
                with Lunch with CFO interaction. To view this data:</p>
              <p style="margin-bottom:0;">From the App Launcher, search, and select <strong class="uicontrol">Interaction Attendees</strong>.
                Click a record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Business Milestones</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">1</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>International Acquisition-Vietnam: A Merger &amp; Acquisition milestone tracking a
                strategic business event tied to the account's growth plan. To view this data:</p>
              <p style="margin-bottom:0;">From the App Launcher, search, and select <strong class="uicontrol">Business Milestones</strong>.
                Click a record to view its details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e177 ">Tag Categories</td>

            <td data-label="Record Count" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e180 ">2</td>

            <td data-label="Key Sample Data Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d355079e183 ">
              <p>Finance &amp; Financial Interactions: Topics used for categorization and interaction
                intelligence. To view this data:</p>
              <p style="margin-bottom:0;">From the App Launcher, search, and select <strong class="uicontrol">Tag Categories</strong>. Click a
                record to view its details.</p>
            </td>

          </tr>
        </tbody>
      </table>