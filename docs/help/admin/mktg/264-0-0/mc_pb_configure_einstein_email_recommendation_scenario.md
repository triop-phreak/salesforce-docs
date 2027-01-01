---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d22931eb49915d3e480ee53b18a792b750bf7c877b0966ba81a3a28367291bc
title: Configure an Einstein Email Recommendations Scenario
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_configure_einstein_email_recommendation_scenario.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_configure_einstein_email_recommendation_scenario.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0d847007c7bc25cb213d32d5a7a3ed5ca5acc40939b98990e6a2ee2b1ef883d
description: Choose the recommendation scenarios to use in Einstein Email Recommendations.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Configure an Einstein Email Recommendations Scenario

Choose the recommendation scenarios to use in Einstein Email Recommendations.

1. On the **Scenarios** tab, select a scenario from the list.
2. Click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note For details about what each scenario does, see [Einstein Recommendation Scenarios](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_recommendation_scenarios.htm&release=264.0.0&type=5 "These scenarios help you produce Einstein Recommendations for email or the web in Marketing Cloud Engagement.").
3. Click **all areas** and select a recommendation area from the dropdown list.
4. To add more scenarios, repeat steps 1 through 3.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note When there are multiple scenarios, Einstein Recommendations returns predictions from the highest-ranked scenario.
5. To preview the recommendations, click **Preview**.
6. To reorder the priority of scenarios, drag them into the order from top to bottom on the canvas.
7. To use [waterfall predictions](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_waterfall_predictions.htm&release=264.0.0&type=5 "Prioritize your recommended scenarios from highest to lowest using waterfall predictions in Einstein Recommendations. In a waterfall prediction, Einstein goes down the list of scenarios and returns all available matching items until it reaches the total number of recommendations that you set. Set up a default site data scenario last in your hierarchy to ensure that Einstein fills the total number of recommendations."), select **Enable Waterfall Prediction**.
8. To suppress system-generated scenarios, select **Disable System Scenarios**.
9. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note To restore the default scenario configuration, click **Restore to Default Best Practices** and click **Save**.
10. Click **Exit**.