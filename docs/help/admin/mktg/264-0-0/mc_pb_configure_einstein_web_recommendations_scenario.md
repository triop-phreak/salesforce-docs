---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5514e515ceeb6974f172b418a890433fdc94459394744b8be5556d4b4f9e094b
title: Configure an Einstein Web Recommendations Scenario
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_configure_einstein_web_recommendations_scenario.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_configure_einstein_web_recommendations_scenario.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccf79b79afa6838851b1c0ac29d68da6b49d16ac9d952cd44d5c266a95e50ff9
description: Determine which recommendation scenarios to use in Einstein Web Recommendations.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Configure an Einstein Web Recommendations Scenario

Determine which recommendation scenarios to use in Einstein Web Recommendations.

1. Click the recommendation to configure.
2. On the Scenarios tab, select a scenario and click **Add**.
    
    For details about what each scenario does, see [Einstein Recommendation Scenarios](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_recommendation_scenarios.htm&release=264.0.0&type=5 "These scenarios help you produce Einstein Recommendations for email or the web in Marketing Cloud Engagement.").
3. Click **all areas** and select a recommendation area.
4. Add more scenarios if you want.
    
    Personalization Builder returns predictions from the top-ranked scenario. To remove a scenario from the canvas, click ![Delete Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_delete_button.jpg).
5. To reorder the priority of scenarios, drag them into the order from top to bottom.
6. To use waterfall predictions, select **Enable Waterfall Prediction**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip Learn more about [Waterfall Predictions](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_waterfall_predictions.htm&release=264.0.0&type=5 "Prioritize your recommended scenarios from highest to lowest using waterfall predictions in Einstein Recommendations. In a waterfall prediction, Einstein goes down the list of scenarios and returns all available matching items until it reaches the total number of recommendations that you set. Set up a default site data scenario last in your hierarchy to ensure that Einstein fills the total number of recommendations.").
7. To suppress system-generated scenarios, select **Disable System Scenarios**.
8. Save your configuration.
    
    To restore the default scenario configuration, click **Restore to Default Best Practices** and click **Save**.