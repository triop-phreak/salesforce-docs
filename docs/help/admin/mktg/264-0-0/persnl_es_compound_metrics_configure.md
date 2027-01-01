---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6a526937163cde57f6f3ba3d116d18c093e5f49335ea1e73644a9a3e6c47f9d
title: Configure an Engagement Signal Compound Metric
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_es_compound_metrics_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_es_compound_metrics_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62602c8bc0f7d5e1b3cceb5bc8334fb0d357ec28bf59b8c1e6a580843d09c48f
description: Engagement signal compound metrics are rate metrics. You create them by combining two single metrics, a numerator and a denominator, using a Divide By function to create a ratio.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure an Engagement Signal Compound Metric

Engagement signal compound metrics are rate metrics. You create them by combining two single metrics, a numerator and a denominator, using a Divide By function to create a ratio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32350e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32350e38 ">To configure engagement signal compound metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32350e38 ">Engagement Signals</td>

          </tr>
        </tbody>
      </table>

When creating engagement signal compound metrics, keep these considerations in mind.

- Before creating a compound metric, make sure to have at least two single metrics configured for the engagement signal that you’re creating the compound metric on.
- The single metric fields that you select to build a compound metric must logically function as a ratio for a rate-focused compound metric. For example, recommender clicks/recommender views to build a recommendations click-through rate compound metric.

1. From the App Launcher, search for and select **Engagement Signals**.
2. Open an engagement signal that you want to add an engagement signal compound metric to.
3. In the engagement signal object Related tab, from the Engagement Signal Compound Metrics list, click **New**.
4. Name the engagement signal compound metric and provide an optional description.
    
    The Engagement Signal Compound Metric API Name is auto-generated.
5. From the first Engagement Signal Metric menu, select a metric that you want to use as the numerator for the compound metric.
6. Select the **Divide By** operator from the Operator menu.
7. From the last Engagement Signal Metric menu, select a metric that you want to use as the denominator for the compound metric.
8. Save your work.

#### See Also

- [Example Engagement Signal Compound Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_compound_metrics_examples.htm&release=264.0.0&type=5 "Engagement signal compound metrics are more complex metrics that are composed of two single engagement signal metrics.")
- [Configure an Engagement Signal Metric](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_configure.htm&release=264.0.0&type=5 "Engagement signal metrics enable you to track and view user engagement with your personalized content. Use these metrics when creating custom objectives for objective-based recommenders and when creating attribution configurations.")