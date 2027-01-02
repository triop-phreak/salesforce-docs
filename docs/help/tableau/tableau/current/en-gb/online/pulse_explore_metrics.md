---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84a9ea85860ad409e259451ee0358ac4e764615f2137fc10c9229bf34789986c
title: Explore Metrics with Tableau Pulse
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/en-gb/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8861292bacc4670cb9aaeb6148269c16789637771c1ab1c69b95798dae94958d
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Explore Metrics with Tableau Pulse

Tableau Pulse allows you to make data-driven decisions right in your flow of work by sending you insights about metrics that you follow. For example, if you regularly report on a metric, Tableau Pulse can send you insights about important changes to your data. With Tableau Pulse, users who have Creator, Site Administrator Explorer or Explorer (can publish) site roles can create a metric definition that provides the metadata for all related metrics. All users can follow and interact with metrics, which use the core definition plus optional filters to scope the data for different audiences and purposes. When you follow a metric, insights about your data are delivered directly where you’re working – in email or Slack.

Each digest includes contextual insights about the metrics you follow, and you can explore individual metrics for further insights. To learn more about AI in Tableau, see [Einstein Generative AI for Tableau](https://help.tableau.com/current/tableau/en-gb/about_tableau_gai.htm).

## Get started with Tableau Pulse

1. From the Tableau Cloud home page, expand the left side pane, and choose Pulse.
2. From Tableau Pulse, [Create Metrics with Tableau Pulse](https://help.tableau.com/current/online/en-gb/pulse_create_metrics.htm) if metrics haven’t been created yet.
3. Use the Search bar or Browse Metrics tab to find existing metrics, and choose Follow to start receiving insights about specific metrics.
4. From the More Actions menu (...) of a metric card, you can manage followers, see details, or view related metrics (metrics that share a core metric definition but have different filters or time contexts).

For a detailed explanation and example of how metric definitions and metrics work, see [Metric definitions and metrics](https://help.tableau.com/current/online/en-gb/pulse_create_metrics.htm#Metric).

## Explore metrics in detail, adjust the time range or apply filters

From the Insights Exploration page, you can understand the metric at a glance, including:

- The current metric value.
- The percentage change from the prior period being compared.
- Filters applied to the metric definition.
- And insights about that metric.

From the metric page, choose Filter to change the time period being analysed. You can also adjust the filtered values applied to the metric.

All users can adjust filter values and follow different metrics based on the same definition. When a user follows a metric, the time period and filter selections are preserved in their home page and digests.

The Overview tab shows a line chart of your metric’s performance, including the direction the metric is trending. Hover over different points of the line chart to see the metric’s value at different points in time.

![The Insights Exploration page showing a line chart of Super Store sales.](/tableau/current/en-gb/online/en-gb/Img/pulse_explore_insights.png)

The Breakdown tab shows you how different values in your metric are contributing to the total value. And you can choose the dimension by which you see your metric broken down. For example, this metric displays Region by default, but you can also break down the metric by Regional Manager or Segment.

![The Breakdown tab showing a bar chart of Super Store sales by region. ](/tableau/current/en-gb/online/en-gb/Img/pulse_breakdown.png)

If there's a data source goal or threshold set on the definition for a metric, you can adjust the chart details to show goal or threshold data for each contributor. By default, the breakdown chart shows a comparison to data from the prior period. The chart details option doesn’t appear for metrics with manual goals or thresholds set.

![Chart details options](/tableau/current/en-gb/online/en-gb/Img/pulse_chart_detail.png)

Tableau Pulse provides a path for exploring your data by surfacing questions for each insight that it detects for a metric. As you click through the suggested questions about your data, answers are revealed in easy-to-read charts with insights about the underlying data.

![A guided question-and-answer experience with a bar chart that shows top sales by regional manager.](/tableau/current/en-gb/online/en-gb/Img/pulse_q_and_a.png)

If you don't see an insight you are looking for, click the Ask button to the left of the available questions, and then enter a new question about the metric. Based on your question, Tableau Pulse will look for and rank semantic matches for insights that it detects for the same metric you're investigating. It then lists a question for each detected insight. The filter settings and data available for the metric affect the insights that Tableau Pulse can detect.

When Tableau Agent in Pulse is turned on in Tableau Pulse, you can see suggested questions in the Tableau Pulse home page based on metrics grouped by data source, definition or time range. Selecting a question takes you to a page with key insights, relevant visualisations, source references and suggested follow-up questions to help you dig deeper. Tableau Agent in Pulse is powered by AI in Tableau, so you can ask questions in your own words to get natural language answers about your data. For more information, see [Ask Questions and Discover Insights in Tableau Pulse](https://help.tableau.com/current/online/en-gb/pulse_ask_discover_qa.htm).

## Follow metrics

Follow a metric to keep track of it on your Tableau Pulse home page and in digests. For information about following metrics, see [Follow Metrics and Manage Followers in Tableau Pulse](https://help.tableau.com/current/online/en-gb/pulse_manage_followers.htm).

## Share metrics in Slack

Paste the link for a metric into a Slack direct message, channel or canvas, and the metric unfurls to show a snapshot of the metric, the metric value and comparison, the top insights and any alerts. Click on the metric snapshot to view more details about the metric. In the same pane as the details, the Conversations tab lists every public thread where the metric has been shared in Slack. To get more insights about the metric, click the link to open the metric in Tableau. You can also select the More actions (⋮) menu for direct links to set a goal or threshold or manage followers for the metric.

**Note:** For a metric to unfurl, the Slack workspace that you are sharing the metric in must be connected to your Tableau site.

### How user filters affect shared metrics

The metric snapshot image shown in the message that you share reflects the metric as you see it. If there are any user filters on the data, other Slack users see your filtered view of the data. When another person opens the details pane for a metric, the metric snapshot is generated based on that person’s permissions. If there are user filters, and that person’s filters differ from your filters, the metric snapshot might be different.

## Customise your home page and digests

Customise your Tableau Pulse home page by sorting, grouping or filtering metrics. Sort metrics by time range or recently followed. Group metrics that share a metric definition or a data source. Filter metrics to show only your favourites.

1. On your Tableau Pulse home page, select Sort by or Filter by.
2. Select how you want your metrics to be filtered or sorted, for example, grouped by metric definition.
3. For the sort order, choose Set as Default Order to apply this to your Tableau Pulse home page, Tableau Mobile Pulse tab, Slack digest and email digest. To filter the metrics that you receive in digests, see [Manage your Tableau Pulse digest](#manage-digest).

You can also mute metrics from your insight summary without unfollowing the metric. Your insight summary appears at the top of your home page and in your digests. The cards for muted metrics still appear on your Tableau Pulse home page and in your digests.

1. Open your Tableau Pulse home page.
2. From the metric you want to mute, select the More actions option (three vertical dots).
3. Select Mute from Insights Summary.

To unmute a metric, find the metric on your Tableau Pulse home page, and select the More actions option (three vertical dots). Then select Include in Insights Summary.

**Note:** Your insight summary is generated when you follow two or more metrics. If your insight summary isn’t being generated, follow more metrics or unmute followed metrics.

## Manage your Tableau Pulse digest

You can choose the channels where you receive Tableau Pulse digests and how frequently you receive digests. By default, digests are sent weekly. Digests include insights into important changes in your data so you can stay up to date.

1. From Tableau Pulse, select your user icon in the upper-right corner, then select Preferences.
2. Choose how you want to receive digests (email, Slack and Microsoft Teams). If your administrator has turned off digests for a particular channel, you won’t be able to turn on that channel.
3. Choose how frequently you want to receive digests (daily, weekly or monthly).
4. Choose whether to receive all of the metrics that you follow or only favourites. This setting affects only the metric cards that appear in digests. You continue to receive alerts for all of the metrics that you follow.
5. Select Save.

Email and Slack digests are sent to the email address associated with your Tableau site. Teams digests are sent to the Teams account that has been mapped to your Tableau account. This mapping is done by your Teams admin when they set up the Tableau app for Microsoft 365.

To receive Tableau Pulse digests in Slack, your administrator must first [Integrate Tableau with a Slack Workspace](https://help.tableau.com/current/online/en-gb/slack_admin.htm). You receive Tableau Pulse digests in the Tableau App for Slack automatically. These digests appear in the Messages tab of the Tableau App for Slack. To experience all that the Tableau App for Slack has to offer – such as searching for vizzes, sharing vizzes and receiving notifications – you must connect the Tableau App for Slack to your Tableau site. For more information about the Tableau App for Slack, see [Receive Notifications, Search and Share Using the Tableau App for Slack](https://help.tableau.com/current/online/en-gb/slack_tableau.htm).

To receive Tableau Pulse digests in Microsoft Teams, your administrator must first set up the Tableau app for Microsoft 365. Additionally, you must open the Tableau app at least once and follow at least one metric to receive digests. These digests appear in the Activity tab of the Tableau app for Microsoft Teams. For information about accessing the Tableau app in Teams, see [Use the Teams app](https://help.tableau.com/current/online/en-gb/teams_explore.htm#explore). For information about setting up the app as an admin, see [Set Up the Tableau App for Microsoft 365](https://help.tableau.com/current/online/en-gb/teams_set_up.htm).

## Troubleshoot Tableau Pulse

Tableau Pulse is available on Tableau Cloud only. If you don’t have insights generated by AI in your Tableau Pulse summaries, your administrator might not have turned on these features for your site. For more information, see [Set Up Your Site for Tableau Pulse](https://help.tableau.com/current/online/en-gb/pulse_set_up.htm).

Confirm that your preferred channels (email, Slack and Microsoft Teams) are turned on to receive your Tableau Pulse digest. Email and Slack digests are sent to the email address associated with your Tableau account. If you’re not receiving your digest, check the email address associated with your account. Tableau Pulse email digests might not be formatted properly if you're using certain email clients, such as Thunderbird or older versions of Outlook.

You can also check your Tableau Pulse preferences to confirm that your digest is being sent at the desired frequency (daily, weekly or monthly) via email, Slack and Microsoft Teams. If your Tableau Pulse digest wasn’t ready in time, then you can view your metrics on the Tableau Pulse homepage.

If a metric you followed is no longer in your digest or on your Tableau Pulse home page, then the metric was deleted.