---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2d95aa78f0ce6f98c3affa963e613dba1eff0ad2d644222428b076a840e80a2
title: Supported Questions and Surfaces for Tableau Agent with Data Analysis
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_metric_analytics_qa_surfaces_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_surfaces_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d818e61417bf7d3d7cc861380b723dde47d07ceec36d8836c9b41f49594eed4e
description: You can use Tableau Agent to ask questions about your data across Tableau Next, Salesforce, and Slack. This topic lists the types of questions, surfaces, and contexts where Tableau Agent with Data Analysis is currently supported.
products:
  - Tableau Next
release: "264"
---
# Supported Questions and Surfaces for Tableau Agent with Data Analysis

You can use Tableau Agent to ask questions about your data across Tableau Next, Salesforce, and Slack. This topic lists the types of questions, surfaces, and contexts where Tableau Agent with Data Analysis is currently supported.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next</td></tr></tbody></table>

Tableau Agent with Data Analysis can be used in these surfaces.

- Tableau Next: Lightning experience pages, dashboard pages, metric details pages, Q&A Calibration, Semantic Model Builder
- Salesforce: Home page, Record page, Mobile app, Agentforce Coworker
- Slack: Metric cards, channel, thread, direct message, Agentforce for Slack (including agent scoping for semantic models), Tableau Next MCP integration for Slack
- Third Party: MCP, Embedding SDK

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Conversational analytics aren't supported in Visualization pages (when creating and editing vizzes).

Tableau Agent with Data Analysis is supported in these contexts.

- Tableau Next Dashboards: Single dashboards with multiple semantic models. Context: Global filters including initial filters and embedded filters.
- Tableau Next Metrics: Single metrics, record pages in Lightning experience.
    
    Context: Metric name, description, measure, aggregation, time dimensions, active filters.

Tableau Agent with Data Analysis supports these visualization types. Users can ask the agent to change the visualization type provided.

- Bar chart, line chart, table chart, donut chart, scatter plots, and heatmaps.

## Supported Questions Types in Tableau Agent

Tableau Agent with Data Analysis can answer the following types of questions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47633e106">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47633e109">Context</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47633e112">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d47633e106 ">Descriptive Questions</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Top N list </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"Show the top 10 opportunities by amount"</td>

          </tr>
          <tr class="">
            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">On the fly measure aggregations (Sum, Count, Avg, Min, Max)</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"What's the average number of open tickets across accounts?"</td>

          </tr>
          <tr class="">
            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Breakdown of measure by dimensions</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"Breakdown total sales by region, account type and opportunity stage "</td>

          </tr>
          <tr class="">
            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Trends</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"Show our sales trend over the last 3 quarters"</td>

          </tr>
          <tr class="">
            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Period over period change</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"What's the MoM change in closed opps in the last 6 months?"</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Measures</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Drivers and contributors</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"What are the key drivers for the open pipeline?"</td>

          </tr>

          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Comparison Questions</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Compare a measure over time</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"Compare the number of open opportunities this year and last year"</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Diagnostic Questions</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Top and Bottom Contributors</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">
              <p>"Which regions contribute most to the sales growth in the current quarter?"
              </p>
              <p>"What contributes to the sales growth in the current quarter?"</p>
              <p style="margin-bottom:0;">"What's
                driving sales?"</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Statistical Analysis</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Distribution Analysis</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">“What's the distribution of deal sizes for closed opportunities?”</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Values Filtering (All Questions) </td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">
              <p>Filtering: Dimension Values</p>
              <p style="margin-bottom:0;">Exact value matching is supported when value is
                wrapped in quotes</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">
              <p>"Show all open opportunities in Canada And Brazil"</p>
              <p style="margin-bottom:0;">Exact matching: “Show ACV
                for “ACME” account” </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Dates Filtering (All Questions) </td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">
              <p>Filtering: Dates (Year, Quarter, Month, Week, Day) </p>
              <p style="margin-bottom:0;">Last N and To-Date</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"How many opportunities were created in the last 2 quarters? "</td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Calendars</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">
              <p>Fiscal Calendar </p>
              <p style="margin-bottom:0;">Standard Calendar</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">"How many opportunities were created in the last 2 fiscal quarters?" </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">"My" Questions</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Assets associated with current user (depends on the semantic model
              configuration)</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">
              <p>"What are my sales?"</p>
              <p style="margin-bottom:0;">"What are my open tickets?"</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Organizational Hierarchy</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">When a role or manager hierarchy is defined in a semantic model, the agent can
              recognize questions based on that organization.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">
              <p>"What's my team's revenue?" </p>
              <p style="margin-bottom:0;">"How is my region performing?"</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Multi-Turn Conversation Memory</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Session Memory</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">
              <p>Question1: "Breakdown number of opportunities by stage"</p>
              <p style="margin-bottom:0;">Question2: "Also show
                them by region"</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Metadata Questions</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">
              <p>How measures or dimensions are defined</p>
              <p style="margin-bottom:0;">What questions can be answered with
                the semantic model</p>
            </td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">
              <p>"How is the open pipe metric defined?"</p>
              <p style="margin-bottom:0;">"What questions can you
                answer?"</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e106 ">Change of Visualization</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e109 ">Override the default visualization</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e112 ">
              <p>"Now show it as a bar chart and break it down also by state"</p>
              <p>"Breakdown
                number of opportunities by stage as donut chart"</p>
              <p style="margin-bottom:0;">"Change to Line
                Chart"</p>
            </td>

          </tr>

        </tbody>
      </table>

## Exact Matching Syntax for Questions

Use exact matching syntax to control how the agent searches for values in your data. By using quotes around values, you can specify an exact match or a broader _Value is contained_ search.

- Use quotes for exact matches when you know the precise value.
- Omit quotes for broader searches when you want to find variations.
- Be aware of business preferences, as the preferences may adjust matching behavior for known abbreviations.

When an exact match query returns no results, the agent notifies the user that no match was found and suggests performing a search with contained values.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47633e383">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47633e386">Context</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47633e389">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e383 ">Exact Match (Quoted Values)</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e386 ">When a question includes a value in quotes, the agent will only return records
              that match exactly (case-insensitive).</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e389 ">
              <p>Question: Show me accounts for "Bank of America"</p>
              <p style="margin-bottom:0;">Returns records with the exact name only "Bank of America" (not "Bank of America
                Corp", "Bank of America NA")</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e383 ">Contained Match (No Quotes)</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e386 ">When no quotes are used for a value in a question, the agent finds all records
              that contain the value anywhere in the field.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e389 ">
              <p>Question: Show me accounts for Santander</p>
              <p style="margin-bottom:0;">Returns: "Santander", "Santander
                UK", "Banco Santander", "Santander Consumer"</p>
            </td>

          </tr>

          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e383 ">Override Phrases</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e386 ">Uses fuzzy matching when the phrase "similar to" is used.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e389 ">
              <p>Question: Show accounts similar to "Bank of America"</p>
              <p>Override Keywords:</p>
              <ul>
                <li>"similar to"</li>

                <li>"like"</li>

                <li>"such as"</li>

                <li>"include"</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e383 ">Mix of Quoted and Unquoted Values</td>

            <td data-label="Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e386 ">Provides results with exact and contained matches</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d47633e389 ">
              <p>Show closed opportunities for "PayPal Holdings"</p>
              <p style="margin-bottom:0;">Response: "PayPal Holdings"
                (exact only), and "SAP", "SAP America", "SAP SE" (contained match for closed
                opportunity)</p>
            </td>

          </tr>

        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note

Business Preferences (data model rules that define how certain values should be interpreted) may override the standard exact matching behavior.

For example, given a business preference rule:

US = United States, US should be treated as equivalent to UNITED STATES

The question "Show accounts in the US", may trigger an exact match even though "US" is not quoted.