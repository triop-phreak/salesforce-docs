---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e73a74fce4eb327a9f33d8ce395899142820971719c5d409ebfa390416a9b82e
title: Einstein Discovery Capacities and Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c45363f7ffd38281b8a2ba274868df7eb1dd3b3efb45a5bfbcf4672b0c60658
description: Einstein Discovery has limits for CRM Analytics datasets, models, and predictions.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Einstein Discovery Capacities and Requirements

Einstein Discovery has limits for CRM Analytics datasets, models, and predictions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## CRM Analytics Dataset Requirements

CRM Analytics datasets must meet these requirements.

  
| Requirement | Minimum | Maximum |
| --- | --- | --- |
| Number of rows | 400 | 20,000,000 |
| Number of columns | 3 (1 outcome variable plus 2 other columns) | 50 |

## Monitor Usage

From Setup, in the Quick Find box, enter Usage, and then select **Usage**.

## Model Limits

Einstein Discovery models have these limits.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:66.66666666666666%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48353e83">Item</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48353e85">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e83 ">Models created or trained per org per day</td>
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e85 ">100</td>
          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e83 ">
              <p>Models created or trained per org per month.</p>
              <p style="margin-bottom:0;">You
                can purchase more models in blocks of 1,000 with
                Einstein
                Analytics Plus - Additional Stories
                (1,000).</p>
            </td>
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e85 ">500</td>
          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e83 ">Concurrent model creation and training processes
              per org</td>
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e85 ">2</td>
          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e83 ">Models that can be queued to run at one
              time</td>
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e85 ">5</td>
          </tr>
        </tbody>
      </table>

## Prediction Definition Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:66.66666666666666%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48353e128">Item</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48353e131">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e128 ">Active prediction definitions</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e131 ">
              <ul>
                <li>CRM Analytics Plus license: Unlimited</li>

                <li>Einstein Prediction license: 10</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e128 ">Unique prediction definitions on a single
              entity</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e131 ">3</td>

          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e128 ">Active models deployed to a single prediction
              definition</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e131 ">10</td>

          </tr>
        </tbody>
      </table>

## Prediction Limits

Automated Prediction Writeback limits apply to scoring initiated through the Model Manager and scoring that is applied when records are created or updated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:66.66666666666666%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48353e199">Item</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48353e202">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e199 ">Predictions requested per org in a rolling 24-hour
              period using automated prediction fields.</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e202 ">
              <p>5,000,000</p>
              <p style="margin-bottom:0;">Without high-volume prediction
                writeback, this limit is 500,000. High-volume
                prediction writeback is automatically enabled in
                orgs created after the Winter ’23 release. For
                orgs created before the Winter ‘23 release, it can
                be enabled. For instructions, see <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_bi_edd_predict_highVolume.htm&amp;language=en_US" target="_blank">Save
                  Higher Volumes of Predictions More Quickly
                  (Generally Available)</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e199 ">Records that can be scored per org in a rolling
              24-hour period using Score Data on the Scoring
              tab</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e202 ">1,000,000</td>

          </tr>
        </tbody>
      </table>

On-demand limits apply to predictions initiated through Einstein Prediction Service, Lightning Components, Flow Builder, the PREDICT() function, Apex, Slack, or Einstein Discovery in Tableau.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:66.66666666666666%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48353e251">Item</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48353e254">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e251 ">On-demand prediction requests per org in a rolling
              24-hour period</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e254 ">50,000</td>

          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e251 ">On-demand prediction requests per user per
              hour</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e254 ">2,000</td>

          </tr>
          <tr class="">
            <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e251 ">Concurrent on-demand prediction requests within an
              org</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d48353e254 ">
              <p>Depends on how the model associated with the
                request is built.</p>
              <ul>
                <li>Einstein Discovery built models: 25</li>
                <li>Externally built models uploaded to
                  Salesforce: 1</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Prediction usage in recipes and dataflows isn’t limited, but Data Prep is subject to [CRM Analytics Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_limits.htm&release=264.0.0&type=5 "When using CRM Analytics, keep these limits in mind.").

## Other Limitations

- Multivalue fields aren’t supported in Einstein Discovery. To learn more, see [Limitations of Multivalue Fields in CRM Analytics](https://help.salesforce.com/apex/HTViewSolution?urlname=Limitations-of-Multi-Value-Fields-in-Wave-Analytics&language=en_US).

#### See Also

- [View Usage Statistics for Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_usage.htm&release=264.0.0&type=5 "Einstein Discovery monitors usage statistics in real time. You can view the usage statistics in your org.")