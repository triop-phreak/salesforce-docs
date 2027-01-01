---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bac237d0175e4a676d3bde11a9d6a851aa1c33eec0ad07b1ded0d2abb454a0b
title: Configure the Account Growth Readiness Score Composite Metric
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_account_growth_composite_metric.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_account_growth_composite_metric.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df4d28db2690cbbe3a40d0137da7f1d4707343ba58edae9f4bd5f5632724e7be
description: The Tableau Next Account Growth Readiness Score composite metric template integrates sales conversion, service risk, and marketing email engagement data to assess full-funnel readiness of your accounts. This template installs the pre-configured metric and 3 calculated fields used to determine your account growth readiness scores. Designed to allow analysts to visualize their data instantly and provide stakeholders with actionable insights, bypassing the time-consuming process of manual chart configuration and complex data modeling.
products:
  - Tableau Next
release: "264"
---
# Configure the Account Growth Readiness Score Composite Metric

The Tableau Next Account Growth Readiness Score composite metric template integrates sales conversion, service risk, and marketing email engagement data to assess full-funnel readiness of your accounts. This template installs the pre-configured metric and 3 calculated fields used to determine your account growth readiness scores. Designed to allow analysts to visualize their data instantly and provide stakeholders with actionable insights, bypassing the time-consuming process of manual chart configuration and complex data modeling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45284e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45284e54 ">To view Marketplace templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45284e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45284e54 ">To install semantic models in Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45284e54 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

This template requires:

- C360 Semantic Data Model
- C360 DMOs: Account, Opportunity, Case, and Market Segment

This template is designed to work with the C360 data, mapping your data into a composite metric.

1. On the Tableau Next home page, select **Marketplace**.
2. In the Marketplace, select **Metrics**, and then then Account Growth Readiness Score tile.
    
    ![Select the Account Growth Readiness Score template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_acctgrowth_metric_mrktplc_template.png)
3. View the template details and click **Next**.
4. Configure the metric.
    
    ![The metric configuration page with a data space and semantic model selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_acctgrowth_metric_mrktplc_config.png)
    
    1. Select the data space for the model and metric.
    2. Select an existing semantic model to use. To extend the existing C360 semantic into a new model for customization, leave this blank.
5. Click **Create with Selected Model** to start the installation process with your selected model. Or click **Create with New Model** to install with a new semantic model.

The template checks your org to make sure that all prerequisites and permissions are set up correctly to install the metric. If the template validation is successful, the installation process begins. If it fails, you’re provided with a list of errors to resolve.

If you create a model, a successful install opens a new model extended from the C360 semantic model.

Primary Metric Calculation:

```
(0.50×WinRate) + (0.30×(1−EscalationRate))+MIN((0.20×EmailEngagementNorm),1.5)
EmailEngagementNorm = (Email Click Rate) ÷ Benchmark Click Rate 
Benchmark Click Rate = 2%
```