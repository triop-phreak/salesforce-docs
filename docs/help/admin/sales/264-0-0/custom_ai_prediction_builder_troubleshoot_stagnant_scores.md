---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe313e0a879a2a305d30e2d56a202a7da3a78e090b8809a4d6f361ddf4d1e5da
title: Troubleshoot Stagnant Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_troubleshoot_stagnant_scores.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_troubleshoot_stagnant_scores.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b8fecbf60cd7e55b574c90826bf356ac723dfa4ce888ce23b7351fa8bdd0fcc
description: Does it seem like your prediction scores haven’t changed in a week or more, or your scorecard results haven’t been updated as often as you’d expect? It’s possible that a managed package or other change to your predicted object is the culprit. Luckily, this problem has an easy fix.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Troubleshoot Stagnant Scores

Does it seem like your prediction scores haven’t changed in a week or more, or your scorecard results haven’t been updated as often as you’d expect? It’s possible that a managed package or other change to your predicted object is the culprit. Luckily, this problem has an easy fix.

When a managed package is installed, it can change the security settings of the object it customizes. Similarly, other changes to a Salesforce object can affect its security settings. Such changes affect the ability to pull data from and push data to the object. If you have an enabled prediction based on this object, it can quietly stop scoring your records. If you notice that scores aren’t updating as they should, disable, edit, and enable the prediction again.

1. From the Predictions list view in Setup, disable your prediction.
    
    ![Disable prediction](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-custom_ai-264-0-0-production-enus/d1a5ffa9-d56a-41ba-abd6-bfea012e1196/custom_ai/images/einstein_prediction_builder_troubleshoot_disable.png)
2. Click **Disable** to confirm.
3. To change your settings, edit the prediction.
4. Click **Next** until you can review all your settings. When you're ready to build the prediction, click **Build**.
5. After the prediction finishes building, it appears in the Predictions list view with a status of “Ready For Review”.
6. Enable your prediction so scoring can begin. You can start seeing updated scores on records and results in the scorecard within 24 hours.