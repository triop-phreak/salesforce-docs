---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 613a369de53fb7fd975275a0e2b8dd5ab715452033d5662961287122baf0f5e9
title: Create a CRM Analytics Template Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_create_clustering_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_create_clustering_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 556fa49b149e42a7a7bc10cbd5540dae5c1faa1b9c06bbb21bcdca34d8622220
description: To cluster the accounts and product categories, create a CRM Analytics template configuration in Scoring Framework with Clustering template configuration type.
products:
  - Consumer Goods
release: "264"
---
# Create a CRM Analytics Template Configuration

To cluster the accounts and product categories, create a CRM Analytics template configuration in Scoring Framework with Clustering template configuration type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the TPM Revenue Prediction and Trade Promotion Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41922e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41922e66 ">To create a CRM Analytics template configuration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41922e66 ">AI Accelerator User</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Ensure that you have the TPM Revenue Prediction add-on license to configure and use the Forecast Baseline Sales Volume app.

1. From Setup, in the Quick Find box, enter Industries Cloud Einstein, and then select **Scoring Framework**.
2. In Scoring Framework, create a CRM Analytics template configuration that uses Clustering as the template configuration type.
3. Select **Train and Deploy**, and if necessary, enter a description.
4. To set up the clustering, select the required Trade Promotion Optimization (TPO) calendar and promotional dataset.
5. Select the number of clusters that you want to create to group the Account-Category combinations.
6. Select the number of years of data to include in the analysis.
7. To create a CRM Analytics app for clustering the accounts and products categories, click **Activate**

Users can create Clustering apps for multiple sales organizations by following the same steps, and using different datasets and calendars as necessary.