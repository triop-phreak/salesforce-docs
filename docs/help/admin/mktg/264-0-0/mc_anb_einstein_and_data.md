---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3dbbd73fedca596d8ced5549b50533deb95829783027a241681909a67e26f00
title: Understand the Data That Einstein Uses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_and_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_and_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14001cd636dac9adde594d22129402a92cf78ed6f128b3b67c1289ea1183b901
description: Providing Einstein with good data makes it more likely to get good predictions. For Einstein predictive features, use data quality scores to understand the quality of the data that each Einstein app requires to generate predictions, insights, analytics, and more. Find data quality metrics on each Einstein app dashboard and Einstein Overview card.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Understand the Data That Einstein Uses

Providing Einstein with good data makes it more likely to get good predictions. For Einstein predictive features, use data quality scores to understand the quality of the data that each Einstein app requires to generate predictions, insights, analytics, and more. Find data quality metrics on each Einstein app dashboard and Einstein Overview card.

## Considerations

- Achieving a 100% data quality score isn’t the objective. Instead, use your current score as a benchmark for future results. When your data score is above the minimum threshold, you’re likely to see benefits from AI.
- The longer Einstein is enabled and learning, the better your results are likely to be. Each Einstein app is unique, but most apps can deliver results within 90 days.
- AI works best when it has lots of data to analyze. Using global data models for predictive apps boosts the amount of data used for making predictions. Global models safely harness the power of Salesforce to provide more accurate, actionable results.

Transactional sends and test sends are excluded when generating your data quality score.

## Related Content

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:7.462686567164178%">
          <col style="width:92.53731343283582%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12916e62">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12916e64">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d12916e62 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/help_60.png" alt="help icon"></div>
            </td>

            <td data-label="" class="slds-cell-wrap" style="text-align:left;vertical-align:middle;" headers="d12916e64 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&amp;language=en_US" target="_blank">Einstein Generative AI &amp; Trust</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d12916e62 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/help_60.png" alt="help icon"></div>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d12916e64 ">
              <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&amp;language=en_US" target="_blank">Einstein Trust Layer</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d12916e62 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/trail_60.png" alt="trailhead icon"></div>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d12916e64 ">
              <a href="https://trailhead.salesforce.com/content/learn/modules/generative-ai-basics" target="_blank">Generative AI
                Basics</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d12916e62 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/trail_60.png" alt="trailhead icon"></div>
            </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d12916e64 ">
              <a href="https://trailhead.salesforce.com/content/learn/modules/artificial-intelligence-fundamentals" target="_blank">Artificial Intelligence
                Fundamentals</a>
            </td>

          </tr>
        </tbody>
      </table>

- **[Einstein and Data Usage in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_features_data_usage_marketing_cloud.htm&release=264.0.0&type=5)**  
    Einstein is built on data. When using Marketing Cloud Engagement, review this table to understand the type of data used by Einstein features.
- **[Global Model Data Opt In and Opt Out in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_global_data_model.htm&release=264.0.0&type=5)**  
    Einstein intelligence is built on data. The more data Einstein has, the more powerful the resulting predictions. Most organizations don’t have enough data to build their own models. To give you more meaningful predictive AI, Salesforce builds global predictive models that scan for aggregate, anonymous trends across many Salesforce customers. To protect your customer data, your account is opted out of the global data model by default.
- **[Gauge Your Einstein Engagement Scoring Data Quality](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_ees_data_quality.htm&release=264.0.0&type=5)**  
    Check your mobile app’s data quality score for insight about the engagement data that Einstein uses to predict your customers’ likelihood to engage. Data quality scores for Einstein Engagement Scoring are generated at the mobile app level only.
- **[Data Residency](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_data_residency_hyperforce.htm&release=264.0.0&type=5)**  
    Hyperforce is the next-generation Salesforce infrastructure architecture that gives you more choice and control over data residency. If your organization in Australia, Canada, India, and Japan uses Hyperforce, Einstein can process data outside your geographical location. The United States and Europe maintain data residency in their local region.