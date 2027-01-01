---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da610653adbe0c54ac8d91b390b4aa8a84ecdb663fe9e394e72c914a702724e1
title: Einstein Recommendations Customer Profile Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0932a5d7503b1d04c545c010c03c5df43adb9f1fa15f0ccf43ae79f3c75fef4
description: Review a customer profile from this dashboard. Expand the view for greater detail or make changes to the customer privacy setting.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Recommendations Customer Profile Dashboard

Review a customer profile from this dashboard. Expand the view for greater detail or make changes to the customer privacy setting.

The top section of the dashboard shows recent items purchased, viewed, and added to a cart by the customer. This section includes a picture and name of the item and its SKU.

![Personalization Builder Customer Profile purchases, views, and cart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_profiletop.png)

The next section shows the top attributes of products the customer purchased, viewed, or added to a cart. This section includes a graphic representation of the top customer affinities. Larger rectangles indicate a stronger affinity.

![Personalization Builder Customer Profile attributes and affinities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_profile_mid1.png)

The next section shows a picture and the name of each product recommended to the customer according to the rules you configured.

![Recommended items based on rule manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_profile_rec_preview.png)

Use the buttons to expand the profile to view the code version of information in the dashboard or to manage privacy settings. See [Manage Einstein Recommendations Customer Profile Data Privacy](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_delete_a_personalization_builder_customer_profile.htm&release=264.0.0&type=5 "To honor subscriber privacy and data protection preferences, manage consent, data deletion, and restriction of processing for a customer profile in Einstein Recommendations. To export Einstein Recommendations data, contact your account executive for assistance.") for more details about privacy settings for Einstein Recommendations.

![Buttons to click for expanded view or to manage privacy settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_profile_manage.png)

The expanded view displays the code version of the customer profile. If a privacy setting is enabled for the customer profile, a number code appears on the last line of the code.

- 1 - Do Not Track
- 2 - Do Not Profile
- 3 - Do Not Track and Do Not Profile
- 4 - Do Not Process
- 5 - Do Not Track and Do Not Process
- 6 - Do Not Profile and Do Not Process
- 7 - Do Not Track, Do Not Profile, and Do Not Process

![Code view of customer profile.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_expanded_profile.png)

- **[Einstein Recommendations Privacy Status Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_privacy_status_dashboard.htm&release=264.0.0&type=5)**  
    View the Personalization Builder privacy status dashboard to track the processing of customer privacy option requests.
- **[View an Einstein Recommendations Customer Profile](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_view_a_personalization_builder_customer_profile.htm&release=264.0.0&type=5)**  
    View a customer profile in Einstein Recommendations.
- **[Configure the Data Suppression Period for Einstein Recommendations](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_configure_suppression.htm&release=264.0.0&type=5)**  
    The default suppression period before deleting a customer profile is 14 days. During the suppression period, the system holds existing data but doesn’t collect more. At the end of the suppression period, all profile data is deleted. You can change the default suppression period.
- **[Manage Einstein Recommendations Customer Profile Data Privacy](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_delete_a_personalization_builder_customer_profile.htm&release=264.0.0&type=5)**  
    To honor subscriber privacy and data protection preferences, manage consent, data deletion, and restriction of processing for a customer profile in Einstein Recommendations. To export Einstein Recommendations data, contact your account executive for assistance.