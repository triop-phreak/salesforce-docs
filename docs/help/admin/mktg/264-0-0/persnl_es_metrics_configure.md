---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dd6c82557c099fbcc0500b42873779244ca231e3222837af25888f977e5fa14
title: Configure an Engagement Signal Metric
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_es_metrics_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6e88d68d197780ac38342707423ed3973439313a1017a0b046a9cc6d46799a8
description: Engagement signal metrics enable you to track and view user engagement with your personalized content. Use these metrics when creating custom objectives for objective-based recommenders and when creating attribution configurations.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure an Engagement Signal Metric

Engagement signal metrics enable you to track and view user engagement with your personalized content. Use these metrics when creating custom objectives for objective-based recommenders and when creating attribution configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16292e37">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e37 ">To configure engagement signal metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e37 ">Engagement Signals</td>

          </tr>
        </tbody>
      </table>

When creating engagement signal metrics, keep these considerations in mind.

- For each engagement signal that you configure, a count-based engagement signal metric is created by default. You can use this metric like any other engagement signal metric that you add to the engagement signal.
- For count metric aggregation, note that ingesting the same event from multiple data streams can result in duplicate events being counted in the DMO. If you expect duplication to occur in your engagement DMOs, we recommend using DISTINCT to avoid duplicate counting.
- You can select how to quantify, or aggregate, metrics using various operators. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16292e85">Metric Aggregation</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16292e88">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16292e91">Example</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16292e94">Supported In</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Metric Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e85 ">COUNT</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e88 ">Counts all entries for a metric.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e91 ">
                  <p>The total number of times an email link is clicked. </p>
                  <p style="margin-bottom:0;">In practice, this
                    value is determined by counting the total number of engagement events (rows)
                    that appear in the email engagement DMO.</p>
                </td>

                <td data-label="Supported In" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e94 ">
                  <ul>
                    <li>Custom Objectives</li>

                    <li>Custom Attribution Configurations</li>

                    <li>Experimentation</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Metric Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e85 ">SUM</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e88 ">Adds data values across all event occurrences.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e91 ">Purchases greater than a specified value.</td>

                <td data-label="Supported In" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e94 ">
                  <ul>
                    <li>Custom Attribution Configurations</li>

                    <li>Experimentation</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Metric Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e85 ">AVG</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e88 ">Averages data values across all event occurrences.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e91 ">Average sales less than a specified value.</td>

                <td data-label="Supported In" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e94 ">
                  <ul>
                    <li>Custom Attribution Configurations</li>

                    <li>Experimentation</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Metric Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e85 ">DISTINCT</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e88 ">Counts the number of unique values after eliminating duplicate
                  entries.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e91 ">
                  <p>The number of unique products added to a cart. </p>
                  <p style="margin-bottom:0;">In practice, this value
                    is determined by counting distinct products added to a cart using the
                    engagement asset ID from the shopping cart engagement DMO.</p>
                </td>

                <td data-label="Supported In" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e94 ">
                  <ul>
                    <li>Custom Attribution Configurations</li>

                    <li>Experimentation</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Metric Aggregation" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e85 ">SELECT</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e88 ">Enables models to aggregate and consider the value of an attribute for
                  training, not just it’s count.</td>

                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e91 ">Using the Net Order Amount field from the Shopping Cart Engagement DMO to
                  maximize its value in a custom objective recommender.</td>

                <td data-label="Supported In" class="slds-cell-wrap" style="vertical-align:top;" headers="d16292e94 "><a name="persnl_es_metrics_configure__ul_my1_1v4_pfc"><!-- --></a>
                  <ul id="persnl_es_metrics_configure__ul_my1_1v4_pfc">
                    <li>Custom Objectives</li>

                    <li>Custom Attribution Configurations (API only)</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, search for and select **Engagement Signals**.
2. Open an engagement signal that you want to add an engagement signal metric to.
3. In the engagement signal object Related tab, from the Engagement Signal Metrics list, click **New**.
4. Name the engagement signal metric and provide an optional description.
5. Select a metric aggregation from the Aggregate menu.
6. Select a DMO field that you want to track and view.
7. Save your work.

#### See Also

- [Example Engagement Signal Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_metrics_examples.htm&release=264.0.0&type=5 "Use these examples to create engagement signal metrics. You can use count metrics to define compound engagement signal rate metrics.")
- [Configure an Engagement Signal Compound Metric](https://help.salesforce.com/s/articleView?id=mktg.persnl_es_compound_metrics_configure.htm&release=264.0.0&type=5 "Engagement signal compound metrics are rate metrics. You create them by combining two single metrics, a numerator and a denominator, using a Divide By function to create a ratio.")