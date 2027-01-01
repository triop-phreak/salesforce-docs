---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d49058440365930840b8f3acdaa995193dca6a4f123326e218887e25a6ffbe5
title: Draft Data Object Descriptions with AI Semantic Description Generator (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_desc_gen_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_desc_gen_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81b8cd0734900ba6aa93ad849debbcc287971331658bb00bbadbb12f900c95b9
description: Quickly draft and apply accurate descriptions for semantic model entities by using AI Semantic Description Generator (Beta). Review and save the suggested descriptions to ensure your agents use precise metadata for optimal accuracy.
products:
  - Tableau Next
release: "264"
---
# Draft Data Object Descriptions with AI Semantic Description Generator (Beta)

Quickly draft and apply accurate descriptions for semantic model entities by using AI Semantic Description Generator (Beta). Review and save the suggested descriptions to ensure your agents use precise metadata for optimal accuracy.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note AI Semantic Description Generator is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, the Non-GA Gen AI and the Non-GA Open AI LLM Provider, and the Non-GA Credit Consumption terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion. By clicking Install, you agree to the aforementioned terms.

Use of this service might consume Flex Credits.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Automatically draft clear, consistent descriptions for your data objects and fields, saving time and improving accuracy.

1. From the assets list, select your semantic model.
2. On the Model tab, expand **Data Objects**.
3. Do one of the following:
    - To edit a data object, select **Edit Properties**.
    - To edit a data object field, select **Edit Properties** or click the field name.
4. In the editing window, click the sparkle **Generate** button that appears in the description field. An icon appears above the field to indicate that Einstein generated the text.
5. Review the generated description for accuracy and context, and make any necessary edits.
6. Click **Apply** to save the new description.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note For [standard data objects](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-datamodelobjects.html), if you don't explicitly set a custom description, the AI agents automatically use the existing standard description.

To learn about best practices for creating semantic models, we recommend completing the [Design Your Semantic Model for Analysis Trailhead](https://trailhead.salesforce.com/content/learn/modules/semantic-models-in-tableau-next-quick-look/design-your-semantic-model-for-analysis).