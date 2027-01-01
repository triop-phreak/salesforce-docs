---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48a6cdc32ec5db84ea6352515ae806a61ad86ed861d10fcb02116bff7540307b
title: Supported Dashboards for B2B Analytics for Marketers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_reporting_b2b_analytics_marketers_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting_b2b_analytics_marketers_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7777d2f42e4cfcb6b0a2b2e5a6af862648d7654fc8618a6165e49239b9979d
description: B2B Analytics for Marketers includes a set of ready-to-use dashboards, such as account-based marketing and pipeline analysis. After you complete B2B Analytics setup, you can view the dashboards from the Marketing Analytics tab. Use the dashboard filters to narrow widget data by date range, account, and other available values.
products:
  - Marketing
release: "264"
---
# Supported Dashboards for B2B Analytics for Marketers

B2B Analytics for Marketers includes a set of ready-to-use dashboards, such as account-based marketing and pipeline analysis. After you complete B2B Analytics setup, you can view the dashboards from the Marketing Analytics tab. Use the dashboard filters to narrow widget data by date range, account, and other available values.

## Account-Based Marketing Dashboard

Use the Account-Based Marketing dashboard to review pipeline and sales activity for key accounts. Open Pipeline Value by Account and Open Opportunities include every opportunity for the accounts in the filter, and they filter only on opportunity status. Sales Events, Sales Effort (Time), and Opportunity Activity show sales events and activity for those accounts. The dashboard helps marketing and sales teams coordinate their account-based marketing approach, track pipeline health by account, and prioritize follow-up for key accounts. Use the account and date filters to focus the dashboard on specific accounts or time periods.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.384615384615385%">
          <col style="width:30.76923076923077%">
          <col style="width:23.076923076923077%">
          <col style="width:30.76923076923077%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e51">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e54">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e57">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e60">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Stage Value by Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Pipeline amount grouped by opportunity stage and account.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e60 ">Sum of Amount grouped by StageName.</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Opportunity Activity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Open and closed opportunity details, including account, opportunity owner,
              amount, industry, and close date.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e60 ">Select Name, Stage, Amount, and CloseDate from Opportunity.</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Revenue Win Percentage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Percentage of revenue from won opportunities compared to total won and lost
              opportunity revenue.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e60 ">SUM(Won) / (SUM(Won) + SUM(Lost))</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Sales Effort (Time)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Total time spent on sales activities, such as calls and meetings.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e60 ">SUM(Duration) WHERE Type IN ('Call', 'Meeting')</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Open Pipeline Value by Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Open pipeline amount grouped by account.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e60 ">SUM(Amount) WHERE IsClosed = False</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Sales Events</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Number of sales activities grouped by account.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e60 ">COUNT(Id) WHERE Type IN ('Call', 'Meeting')</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Open Opportunities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Number of distinct open opportunities.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e60 ">DISTINCT COUNT(Id) WHERE isClosed=false</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Buying Group Size</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Number of unique people in each buying group.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e60 ">COUNT_DISTINCT(contact)</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d21550e51 d21550e54 d21550e57 d21550e60 "><strong>Filters</strong></td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Account Master List</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Narrows the dashboard data to selected accounts.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21550e60 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e51 ">Global Date Filter</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e54 ">Sets the date range used by dashboard widgets.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e57 ">Account-Based Marketing dashboard</td>

          </tr>
        </tbody>
      </table>

## Pipeline Dashboard

Use the Pipeline dashboard to review pipeline performance. Pipeline, revenue, win rate, and closed-won metrics include every opportunity and filter only on opportunity status, such as open, closed, or won. Lead Sources By Opportunity shows how much of that pipeline came from each lead source. Use the date filter to focus pipeline data on a specific time period.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.384615384615385%">
          <col style="width:30.76923076923077%">
          <col style="width:23.076923076923077%">
          <col style="width:30.76923076923077%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e251">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e254">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e257">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e260">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Opp Source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Number of opportunities grouped by lead source.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">Count opportunities grouped by LeadSource.</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Pipeline by Opportunity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Pipeline amount grouped by lead source.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">Pipeline Amount grouped by LeadSource.</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Campaign ROI%</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Campaign return on investment, calculated as revenue minus cost divided by
              cost.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">(Revenue - Cost) / Cost</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Revenue by Stage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Opportunity amount grouped by stage.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">SUM(Amount) GROUP BY StageName</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Cost</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Total actual campaign cost.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">SUM(ActualCost)</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Won Deal Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Number of won opportunities.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">COUNT(Id) WHERE IsWon = True</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Won Revenue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Total revenue from won opportunities.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">SUM(Amount) WHERE IsWon = True</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Opportunity Win Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Percentage of won opportunities compared to total won and lost
              opportunities.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">Count(Won) / (Count(Won) + Count(Lost))</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d21550e251 d21550e254 d21550e257 d21550e260 "><strong>Filters</strong></td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e251 ">Global Date Filter</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e254 ">Narrows the pipeline dashboard data to the selected date range.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e257 ">Pipeline dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e260 ">N/A</td>

          </tr>
        </tbody>
      </table>

## Marketing Manager Dashboard

Use the Marketing Manager dashboard to review engagement activity, campaign performance, pipeline, and deal velocity in one place. Pipeline Count and Pipeline Value include every open opportunity and filter only on opportunity status. Revenue by Campaign splits revenue by campaign using Opportunity Influence, and the Engagement Health widgets show engagement activity. Marketing teams can use these insights to understand what's driving pipeline growth and guide campaign planning.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.384615384615385%">
          <col style="width:30.76923076923077%">
          <col style="width:23.076923076923077%">
          <col style="width:30.76923076923077%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e439">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e442">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e445">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e448">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Engagement Mix</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Engagement activity grouped by channel type, such as email, agent, or web.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e448 ">COUNT(Id) GROUP BY ChannelType (Email, Agent, Web)</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Campaign Performance</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Campaign performance metrics, such as clicks, cost, value, and ROI.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e448 ">Select Name, Cost, Value, and ROI grouped by CampaignId.</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Pipeline Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Number of open opportunities.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e448 ">COUNT(Id) WHERE IsClosed = False</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Pipeline Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Total pipeline amount for open opportunities.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e448 ">SUM(Amount) WHERE IsClosed = False</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Total Opp Count</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Total number of opportunities.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e448 ">COUNT(Id)</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Deal Velocity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Average time from opportunity creation to close for won deals.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e448 ">AVG(CloseDate - CreateDate) WHERE IsWon = True</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Visitor Volume</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Number of unique anonymous visitors from web events.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e448 ">COUNT_DISTINCT(AnonymousId) from Web Events</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d21550e439 d21550e442 d21550e445 d21550e448 "><strong>Filters</strong></td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Engagement Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Narrows dashboard data to marketing engagements that occurred during the selected
              date range.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d21550e448 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e439 ">Opportunity Data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e442 ">Shows opportunity-related data, such as opportunity stage, amount, close date, and
              associated campaign or engagement details.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e445 ">Marketing Manager dashboard</td>

          </tr>
        </tbody>
      </table>

## B2B Attribution Dashboard

Use the Attribution dashboard to understand how marketing touchpoints contribute to closed-won revenue. The dashboard credits closed-won opportunities to the campaigns that touched them, and helps marketing teams evaluate campaign performance across multiple attribution models, including first touch, last touch, linear, time decay, and U-shape.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.384615384615385%">
          <col style="width:30.76923076923077%">
          <col style="width:23.076923076923077%">
          <col style="width:30.76923076923077%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e624">Component</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e627">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e630">Location</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21550e633">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Closed Won</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Number of distinct closed-won conversions in the selected scope.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e633 ">COUNTD([MI B2B Attribution].[Conversion Signal Event Id])</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Spend</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Total campaign spend, based on actual campaign cost.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e633 ">INT([Campaign].[Campaign Actual Cost])</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Spend Per Closed Won</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Average campaign spend per closed-won deal.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e633 ">SUM([Campaign].[Campaign Actual Cost])/[B2B Attribution Closed Won]</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Avg. Time to Closed Won (Days)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Average number of days from the first-touch event to the closed-won
              conversion.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e633 ">DATEDIFF('day', [B2B Attribution Email Web Conversion].[B2B Attribution Email Web
              Object.MI_B2B_Attribution_Conversion_Anchor_Event_Timestamp], [B2B Attribution Email
              Web Conversion].[B2B Attribution Email Web
              Object.MI_B2B_Attribution_Conversion_Conversion_Signal_Timestamp])</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Metric by Attribution Model</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Attributed metric value broken down by attribution model, such as First Touch,
              Last Touch, Linear, Time Decay, and U-Shape.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e633 ">SUM(IF [MI B2B Attribution].[Attribution Type] = "FIRST_TOUCH" THEN [MI B2B
              Attribution].[Attributed Metric Value] END), repeated for "LAST_TOUCH", "LINEAR",
              "TIME_DECAY", and "U_SHAPE"</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Conversion Breakdown by Campaign Types</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Distinct conversions grouped by campaign type.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e633 ">COUNTD([MI B2B Attribution].[Conversion Signal Event Id]), grouped by { FIXED
              [Campaign].[Campaign Id] : IF COUNT([MI B2B Attribution].[Campaign Id]) &gt; 0 THEN
              MIN([Campaign].[Campaign Type]) END }</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Conversion Over Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Distinct conversions trended over the selected time period.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e633 ">COUNTD([MI B2B Attribution].[Conversion Signal Event Id])</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Cost Efficiency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Closed-won revenue compared to campaign spend.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e633 ">SUM([B2B Attribution Closed Won Revenue])/SUM([B2B Attribution Spend])</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d21550e624 d21550e627 d21550e630 d21550e633 "><strong>Filters</strong></td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Time Period</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Limits dashboard data to the selected time period.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

            <td data-label="Formula" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d21550e633 ">N/A</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Campaign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Limits dashboard data to the selected campaigns.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Limits dashboard data to the selected accounts.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Opportunity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Limits dashboard data to the selected opportunities.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

          </tr>
          <tr class="">
            <td data-label="Component" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e624 ">Contact</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e627 ">Limits dashboard data to the selected contacts.</td>

            <td data-label="Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d21550e630 ">B2B Attribution dashboard</td>

          </tr>
        </tbody>
      </table>