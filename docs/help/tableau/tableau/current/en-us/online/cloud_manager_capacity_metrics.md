---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 148a2bff5dbd6392402a13038dbc6fda9ac31c9860ccbc486af9e623738f3c31
title: Capacity Metrics in Tableau Cloud Manager
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/en-us/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc8749532c010e4349747da76e4a314cd5be3de4a744dd640b68331d883ec08f
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[Skip to main content](#main-content)

# Capacity Metrics in Tableau Cloud Manager

Capacity metrics in Tableau Cloud Manager (TCM) provide cloud administrators with visibility into how site capacity resources are being consumed over time. They help you identify when a site is approaching its limits, understand whether high usage is a regular pattern or an isolated event, and decide whether capacity needs to be reallocated.

You can review and monitor capacity metrics in two locations in TCM:

- **Capacities page:** Shows consumption data from the past 24 hours for all sites on the tenant.
- **Capacities Metrics page:** Shows more detailed trend data for the past 24 and 48 hours for a specific site, including additional concurrency metrics.

## Capacity metrics on the Capacities page

The Capacities page shows a high-level view of resource allocation and consumption across all sites on the tenant. The data shown reflects the past 24 hours.

The capacity management dashboard on the Capacities page shows how much of the available capacity is allocated to each site and how much is currently being consumed. Each site row shows usage values alongside its configured limit per capacity type. Consumption is highlighted with yellow or orange indicators when consumption reaches Tableau-defined thresholds.

For more information about these indicators, see [Warning, critical, and error indicators](#indicators) section below.

## Capacity metrics on the Capacities Metrics page

The Capacities Metrics page shows more detailed consumption data for a specific site, covering the past 24 and 48 hours. This additional time period helps you distinguish between isolated peaks and a potential trend.

To access the Capacities Metrics page:

1. Sign in to [Tableau Cloud Manager](https://cloudmanager.tableau.com/) as a cloud administrator.
2. In the left-navigation pane, go to the Capacities page.
3. From the capacity management dashboard, click the site you want to review metrics for.
    
    ![Image of the Capacities Metrics page in TCM.](/tableau/current/en-us/online/en-us/Img/tcm_ccm_homepage_metrics.png)

**Note:** You can use various admin tools and activity logs along with capacity metrics data to correlate specific activities on your site with overall consumption of your site's capacity. This type of information is available for extract concurrency, subscription concurrency, and flow concurrency.

The following metrics are available depending on the capacity type.

### Concurrency capacity metrics

Concurrency capacity metrics apply to background jobs: extract refresh concurrency, subscription concurrency, and flow concurrency. They measure the duration of a site's concurrent job capacity that was fully utilized.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Capacity metrics</td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descriptions</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">What it indicates</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Maximum sustained concurrency </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The highest percentage of time within an hour period that concurrency capacity was fully used.

</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Highlights peak consumption or insufficient capacity.
                        <p><b>Important:</b> A maximum sustained concurrency  value greater than 0% indicates that maximum concurrency capacity was reached at some point. Higher percentages mean that maximum consumption occurred on a sustained basis, which can impact task completion time and serving up-to-date data to users.
</p><p><b>Example</b><br>Suppose your site has 500 subscription jobs set to run on Monday at 9 AM. Because all 500 subscriptions are sent to run at the same time, maximum concurrency is reached. As each subscription is sent, a new one replaces it, keeping the concurrency limit fully used for 30 consecutive minutes. After 30 minutes, maximum concurrency is no longer used, and the rest of the subscriptions are completed. When you check the capacities metrics for subscriptions, you see 50% for the capacity metric because for 30 out of 60 minutes within a given hourly window, subscription concurrency was fully utilized.
</p></td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Median sustained concurrency </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">The median value of the percentage of time within an hour period that concurrency capacity was fully used.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Omits outliers and reflects the typical load on the system. Use this metric to understand whether high concurrency is normal or an exception.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">Average sustained concurrency </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">The average value of the percentage of time within an hour period that concurrency capacity was fully used. </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Sensitive to outliers; reflects the general load trend on the system. Compare with the median to identify whether peaks are skewing the average.</td>
                        </tr>
                    </tbody>
                </table>

### Usage metrics

Usage capacity metrics apply to rate-limited capacity types: extract APIs, publish APIs, and VizQL Data Service (VDS) APIs. They measure how much of your hourly API call allowance has been used.

Under the capacity-based license model, usage capacity metrics includes visualizations (including VDS API calls) and Pulse digests. Visualizations capacity metrics measure how much of your hourly call allowance has been used. Pulse digests capacity metrics measure how much of your daily call allowance has been used.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Capacity metrics</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descriptions</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">What it indicates</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Maximum capacity usage</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">The highest percentage of capacity used within an hour period.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Highlights high call rates or insufficient capacity. High values can indicate that calls are at risk of failing.</td></tr></tbody></table>

## Warning, critical, and error indicators

The Capacities and Capacities Metrics pages use highlights to help you quickly identify which sites and capacities need attention. The threshold ranges that trigger an indicator differ between concurrency and usage capacity types.

**Note:** The warning, critical, and error indicators on the Capacities page cover the past 24 hours. The indicators on the Capacities Metrics page display only on the Past 24 hours capacity metrics card, not on the Past 48 hours capacity metrics card.

### Yellow indicator - warning

![Image of yellow (warning) indicator.](/tableau/current/en-us/online/en-us/Img/tcm_ccm_indicator_yellow.png)

- **Concurrency capacity type:** A yellow (warning) indicator displays when a site's usage for a capacity type reaches 50%-75% of sustained saturation. This is an early sign that the site is under meaningful load.
- **Usage capacity type:** A yellow (warning) indicator displays when a site's consumption for a capacity type reaches 85%-99% of its allocated limit. This is an early sign that the site is making a high volume of calls and approaching the rate limit.

When you see these indicators, consider reviewing the [When you see warning, critical, or error indicators](#indicators_next_steps) section below.

### Orange indicator - critical

![Image of orange (critical) indicator.](/tableau/current/en-us/online/en-us/Img/tcm_ccm_indicator_orange.png)

- **Concurrency capacity type:** An orange (critical) indicator displays when a site's usage for a capacity type reaches 76%-100% of sustained saturation. At this level, consequential delays in background jobs are likely to occur and users are at a high risk receiving stale data.
- **Usage capacity type:** An orange (critical) indicator displays when a site's consumption reaches 100% of its allocated limit. This means the site has fully exhausted its available capacity for that type. When this happens, calls might be delayed or fail, which can cause disruption to your users.

When you see these indicators, we strongly recommend reviewing the [When you see warning, critical, or error indicators](#indicators_next_steps) section below.

### Red indicator - error

![Image of red (error) indicator.](/tableau/current/en-us/online/en-us/Img/tcm_ccm_indicator_red.png)

- **All capacity types:** A red (error) indicator displays when the site limits in aggregate exceed the limits for the tenant. This can occur when there are changes to the Creator license quantity, which causes compliance issues. This issue should be resolved immediately by reallocating capacity. For more information, see [Reduce site limits message](https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#troubleshoot_reduce_limits).

### When you see warning, critical, or error indicators

When you see yellow, orange, or red highlights in the capacity management dashboard, check the Recommendations column.

Sites with Review site limits are candidates for capacity reallocation. When reallocating capacity, consider the following:

- Click the site name to open the Capacity Metrics page for a more detailed view.
- For the specific site, click the Actions menu and select Customize Site Limits. For more information, see [Capacity Managed in Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#allocate).

Sites with Reduce site limits should have the highlighted capacity limits reduced. For more information, see [Capacity Managed in Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#reduce_limits). To reduce capacity limits, see [Capacity Managed in Tableau Cloud Manager](https://help.tableau.com/current/online/en-us/cloud_manager_capacity.htm#allocate).