---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9846ae97ba3f9d61e4adc0dd801b6e1e8e68b5392626ffb20b2e2365714c35b4
title: The Insights Platform and Insight Types in Tableau Pulse
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/en-us/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6dd699684bb6489cdc9ae9c9e3f2cff7e373bd232e94fcdfef7edf460b6bae6
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# The Insights Platform and Insight Types in Tableau Pulse

When you create a metric in Tableau Pulse, you automatically get the insights that Tableau Pulse detects for each metric. The Insights platform in Tableau Pulse detects drivers, trends, contributors, and outliers for metrics. It proactively flags and describes insights that matter using natural language and visual explanations. The top insight for each metric is displayed with the metric.

Tableau Pulse also surfaces questions for the insights that it detects for a metric. This guided question-and-answer experience progressively reveals insights in the context of the metric. As you click through suggested questions about the data, answers are revealed in charts with insights about the underlying data.

For more information, see [Tableau Pulse: Proactive Answers to Your Common Business Questions with Automated Insights](https://www.tableau.com/blog/tableau-pulse-automated-business-insights) and [How Tableau Pulse approaches NLP with Q&A to empower everyone](https://www.tableau.com/blog/how-tableau-pulse-approaches-nlp-with-qa).

## Types of insights detected by Tableau Pulse

The questions users typically ask about metrics can be grouped into well-known patterns of analysis: descriptive, diagnostic, predictive, and prescriptive.

- Descriptive questions: What happened to my Metric?
- Diagnostic questions: Why did it happen?
- Predictive questions: What is likely to happen next?
- Prescriptive questions: What actions should I take?

The Insights platform in Tableau Pulse focuses on helping users answer basic descriptive questions they have about their metrics, such as:

- How much has a metric value changed since the last period or the same period last year?
- How is a metric trending over time?
- Which members of a dimension contribute most to a metric value?
- What other dimensions are driving a metric value in a favorable direction?

Insights in Tableau Pulse can alert users to hidden changes or anomalies in Tableau Pulse metrics so they can better diagnose issues. For example:

- Is the metric value higher or lower than normal?
- Is the metric value unusually concentrated in a few entities of a dimension?
- Has the trend of the metric changed recently?
- Are there any unusually large records or outliers that are impacting the metric value?

## Insight types in Tableau Pulse

The following insight types are used in Tableau Pulse:

<table class="table--plain" style="width: 100%;">
                    <colgroup><col style="width: 20%;">
                    
                    <col style="width: 40%;">
                    
                    <col style="width: 40%;">
                    
                    </colgroup><tbody class="table--plain">
                        <tr>
                            <td><b>Insight Type</b>
                            </td>
                            <td><b>Description</b>
                            </td>
                            <td><b>Configurable?</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Period Over Period Change</p>
                            </td>
                            <td>
                                <p>Shows how a metric has changed between two periods.</p>
                                <p>This insight is displayed as part of every metric.</p>
                            </td>
                            <td>
                                <p>Always on by default</p>
                                <p>Tableau Pulse considers the Period over Period Change insight for insight summaries.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>Correlated Metrics (Tableau+ license edition required)</td>
                            <td>Shows a relationship between two metrics based on candidates that are considered for correlation.</td>
                            <td>Can be turned on or off in the Insights tab in metric definition settings. Requires selection of up to five possible correlation candidates to be compared with a single metric definition. For more information, see <a href="https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configure insights</a>.</td>
                        </tr>
                        <tr>
                            <td>
                                <p>Record-level Outliers</p>
                            </td>
                            <td>
                                <p>Shows extremely high or low values for a metric, in the context of row-level values of the metric across a period of time.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings. Requires selection of a record identifier field. For more information, see <a href="https://help.tableau.com/current/online/en-us/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configure insights</a>.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Forecast (Tableau+ license edition required)</p>
                            </td>
                            <td>
                                <p>Shows the expected values for a metric for the remainder of the period, along with a forecast confidence range. Forecasts are calculated based on historical metric data and appear on the overview chart for a metric only if Tableau Pulse is confident in the forecast. Forecast confidence is affected by data quality, variance, and recency and the number of date periods to be forecast. You can see a low-confidence forecast by using the Ask button on a metric’s insights exploration page.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Current Trend</p>
                            </td>
                            <td>
                                <p>Shows current trends to communicate the rate of change, direction, and fluctuations for the metric value.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Trend Change Alert</p>
                            </td>
                            <td>
                                <p>Shows new trends that vary significantly from the current trend. This insight communicates the rate of change, direction, and fluctuations for the metric value.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Unexpected Values</p>
                            </td>
                            <td>
                                <p>Shows when the value of a metric for a given time range is higher or lower than the expected range based on historic observations of the metric.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                                <p>Turn this insight off to hide the text description and the expected range (blue shaded band in chart) for the Unexpected Values insight.</p>
                                <p>Tableau Pulse considers the Unexpected Values insight for insight summaries.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Goal and Threshold Breakdown</p>
                            </td>
                            <td>
                                <p>Shows the progress to goal or threshold on the breakdown chart for a metric.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Pace to Goal (Tableau+ license edition required)</p>
                            </td>
                            <td>
                                <p>Shows whether a metric with a sum or count aggregation is on track to reach its goal by the end of the period. Requires the Forecast insight to be on.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings. If you turn off the Forecast insight, the Pace to Goal insight is also turned off.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Top Drivers</p>
                            </td>
                            <td>
                                <p>Shows values for dimension members that changed the most in the same direction as the observed change in the metric.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Top Detractors</p>
                            </td>
                            <td>
                                <p>Shows values for dimension members that changed the most in the opposite direction to the observed change in the metric.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Concentrated Contribution Alert (Risky Monopoly)</p>
                            </td>
                            <td>
                                <p>Shows when a small number of dimension members make up a majority (50% or more) of the contribution to a metric.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Top Contributors</p>
                            </td>
                            <td>
                                <p>Shows the highest values in a dimension for a metric within a given time range.</p>
                                <p>A top contributor is a dimension member that ranks in the top N in contribution to the scoped metric’s value, aggregated on a specified time range.</p>
                            </td>
                            <td>
                                <p>Always on by default</p>
                                <p>Tableau Pulse uses the Top Contributors insight in metrics for breakdowns.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>Bottom Contributors</p>
                            </td>
                            <td>
                                <p>Shows the lowest values in a dimension for a metric within a given time range.</p>
                                <p>A bottom contributor is a dimension member that ranks in the bottom N in contribution to the scoped metric’s value, aggregated on a specified time range.</p>
                            </td>
                            <td>
                                <p>Can be turned on or off in the Insights tab in metric definition settings.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## How Tableau Pulse generates and maintains trusted insights

Here are a few ways the Insights platform generates automated business insights users can trust:

- Tableau Pulse Insights Service starts by using standardized, deterministic statistical models to detect facts about metrics that are guaranteed to be accurate. These facts act as the ground truth when generating insights.
- Every insight that is generated is restricted to the data security context (such as RLS settings) of the user who made the request. This approach ensures users can only see the data they're authorized to see.
- Analysts can enable or disable different insights being detected for a metric so they can control what is delivered to their users.

Here’s how Tableau Pulse brings it all together: the Insights platform statistical service uses the analytical context of the metric being followed or viewed to run automatic statistical analysis that generates facts about the metric. These facts answer the different questions using the user's data security context.

Insight summaries are generated using natural language grounded in statistical truths. The most relevant facts are processed by AI in Tableau. These facts are used as ground truths to contextualize language generation. The resulting facts generated are bundled together and surfaced in several features throughout Tableau Pulse as insight summaries when AI in Tableau is turned on for a site.

## How the Insights platform determines relevance

To reduce noise, Tableau Pulse only surfaces the most relevant, useful insights—and avoids displaying noisy or spurious findings. The Insights platform considers the following factors to ensure the insights users see are relevant and useful:

- **The analytic context for insights is based on the Tableau Pulse metric definition**. Unlike other solutions that look for insights across all columns in the data, the Insights platform restricts its analysis to the measures and dimensions referenced by the metric definition, as curated by analysts. In addition, only the filtered context of the metric user is viewing or following is considered when generating insights.
- **Insights are ranked based on impact to the metric**. Each fact detected by the Insights platform is scored based on the impact it has on the metric value. Only the facts determined to be most statistically impactful to the metric value are returned first.
- **Feedback further personalizes insights**. Users can provide thumbs-up or thumbs-down feedback on the insights they see to indicate whether the insights are useful. The Insights platform learns from this to further personalize the types of insights it shows to a user.
    
    **Note**: When the Personalized Insight Ranking site setting is turned on for your Tableau site, users can provide thumbs-up or thumbs-down feedback on insights. This setting is on by default. For more information, see [Turn off Personalized Insight Ranking](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#PersonalizedInsightRankingSet).

When applied in combination, these factors ensure that of all insights detected for a metric, only those found to be most useful are surfaced to users in Tableau Pulse.

## How AI in Tableau highlights insights in Tableau Pulse

When the required AI in Tableau site settings are turned on, Tableau Pulse presents insights in natural language summaries and in a conversational data exploration experience.

### Insight summaries highlight metrics of interest

When insight summaries are turned on and you follow two or more metrics, Tableau Pulse provides an overview to help you see the latest insights across your metrics. This insight summary appears at the top of digests and in the Tableau Pulse home page. For information on turning on insight summaries, see [Turn on metric insight summaries](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#pulse-insight-summaries).

Tableau Pulse looks across the metrics that you follow and leverages AI in Tableau to summarize the most significant changes. Period Over Period Change and Unexpected Values are the insight types considered for insight summaries.

Insight summaries use a large language model to provide a personalized overview in plain language. AI in Tableau is built on the Einstein Trust Layer, which enables trusted, ethical, and open AI-powered experiences without compromising data security and privacy. For more information, see [AI in Tableau for Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#tableau-ai) and [Einstein Generative AI for Tableau](https://help.tableau.com/current/tableau/en-us/about_tableau_gai.htm).

### Tableau Agent in Pulse presents relevant insights for groups of metrics

When Tableau Agent in Pulse is turned on, it's surfaced on the Tableau Pulse home page for metrics grouped by data source, definition, or time range. Selecting a question takes you to a page with key insights, relevant visualizations, source references, and suggested follow-up questions. Because it's powered by AI in Tableau, you can ask questions in your own words to get natural language answers about your data.

Tableau Agent in Pulse is a Tableau+ feature that must be turned on in Tableau Cloud site settings. For more information, see [Ask Questions and Discover Insights in Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_ask_discover_qa.htm) and [Turn on Tableau Agent in Pulse](https://help.tableau.com/current/online/en-us/pulse_set_up.htm#tableau-enhancedQA-discover).