---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf369de3b009c7b86c689384700f3e5ed37f99bfe059340553de6357d6074d2f
title: Iterate Your Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_recommendation_iterate.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_iterate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59f540b5a121335a26c12b893ed2b4951e009315a893de1d0389272aad192564
description: After creating a recommendation, you can iterate it to get optimal results.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Iterate Your Recommendation

After creating a recommendation, you can iterate it to get optimal results.

Building a good recommendation that meets your business needs is an iterative process. To improve your recommendations, see [Review Your Recommendation's Scorecard.](https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_review.htm&release=264.0.0&type=5 "After building your recommendation, you can review your recommendation's results in the Einstein Recommendation Builder scorecard. Check out big-picture metrics and get details on the Overview Page.") To build the next iteration, either clone or edit your recommendation.

Editing overwrites the original settings, and the original scorecard is no longer available. You can’t edit a deployed recommendation.

1. To edit a recommendation, choose the recommendation and click **Edit**. Go to the Summary page and modify your segments, fields, and interactions examples.
2. After you’re done, click **Save**.
3. To clone your recommendation, select a recommendation and click **Clone**. Cloning retains the original scorecard and allows side-by-side comparison across multiple recommendations.
4. Define a new name and hit the tab button to populate the API.
5. After you’re done, click **Save**.
    
    ![Clone a Recommendation from List](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_recommendation_List_Clone.png)