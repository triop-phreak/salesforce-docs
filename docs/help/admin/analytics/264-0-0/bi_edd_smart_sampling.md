---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 948bbd7edde9fd0c43e3d2ab2ff3b1e1e86e01b5b519bdbd4fe22ad007675813
title: Smart Sampling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_smart_sampling.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_smart_sampling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95dc0422a9307219b8ee1a023358476f28fe28355c64cf6bf86c7f9d7656aeff
description: Model training is faster with smart sampling. Smart sampling downsizes large datasets to representative samples. Einstein evaluates the data and then selectively reduces the number of rows used to train the model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Smart Sampling

Model training is faster with smart sampling. Smart sampling downsizes large datasets to representative samples. Einstein evaluates the data and then selectively reduces the number of rows used to train the model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

Smart sampling impacts only the training data for the model. The data insights for the model are based on the entire dataset.

Smart sampling is automatically applied when smart sampling eligibility criteria are met.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Smart Sampling Eligibility">
      <caption>Smart Sampling Eligibility</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24060e48">Dataset Size</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d24060e51">Model Algorithm</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Dataset Size" class="slds-cell-wrap" style="vertical-align:top;" headers="d24060e48 ">More than 5 million rows</td>

          <td data-label="Model Algorithm" class="slds-cell-wrap" style="vertical-align:top;" headers="d24060e51 ">
            <ul>
              <li>XGBoost</li>

              <li>Model Tournament</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## During Model Creation

Smart sampling eligibility is evaluated before the model is created. In General Settings, a notification indicates that smart sampling is applied.

![General Settings panel with smart sampling notification](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_smart_sampling1.png)

## After Model Is Created

In General Settings, a notification shows the reduced row count due to smart sampling.

![General Settings panel with smart sampling information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_smart_sampling2.png)